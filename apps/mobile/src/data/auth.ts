import type { Session } from '@supabase/supabase-js';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import * as AppleAuthentication from 'expo-apple-authentication';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import { supabase } from './supabase';

/** §7.2: 10 digits after the fixed +20 (e.g. 100 234 5678). */
export const isValidEgMobile = (digits: string) => /^\d{10}$/.test(digits);

/** "1002345678" → "100 234 5678" while typing. */
export function formatEgMobile(digits: string) {
  const d = digits.replace(/\D/g, '').slice(0, 10);
  return [d.slice(0, 3), d.slice(3, 6), d.slice(6)].filter(Boolean).join(' ');
}

const e164 = (digits: string) => `+20${digits}`;

export const sendCode = (digits: string) => supabase.auth.signInWithOtp({ phone: e164(digits) });
export const verifyCode = (digits: string, token: string) =>
  supabase.auth.verifyOtp({ phone: e164(digits), token, type: 'sms' });
export const signOut = () => supabase.auth.signOut();

/** The current session; `loading` until the stored one has been read. */
export function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const { data } = supabase.auth.onAuthStateChange((_event, next) => setSession(next));
    return () => data.subscription.unsubscribe();
  }, []);
  return { session, loading };
}

export type Profile = {
  id: string;
  first_name: string | null;
  area_id: string | null;
  who_for: 'me' | 'child' | 'both' | null;
  instructor_pref: 'none' | 'female' | 'male';
  onboarded_at: string | null;
  created_at: string;
};

export function useProfile(userId: string | undefined) {
  return useQuery({
    queryKey: ['profile', userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase.from('profiles').select('*').eq('id', userId!).single();
      if (error) throw error;
      return data as Profile;
    },
  });
}

/** The first name instructors see on bookings and in chat; null until the learner gives one. */
export async function firstNameOf(userId: string) {
  const { data, error } = await supabase.from('profiles').select('first_name').eq('id', userId).maybeSingle();
  if (error) throw error;
  return (data?.first_name as string | null | undefined) ?? null;
}
export async function saveFirstName(userId: string, name: string) {
  const { error } = await supabase.from('profiles').update({ first_name: name.trim() }).eq('id', userId);
  if (error) throw error;
}

/**
 * The signed-in person's instructor row id, or null for a learner (SQL `my_instructor_id()`). Instructors
 * sign in for chat only until Phase 3's instructor mode (D67), so the tabs show Messages and Profile.
 */
export function useMyInstructorId(userId: string | undefined) {
  return useQuery({
    queryKey: ['my-instructor', userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase.rpc('my_instructor_id');
      if (error) throw error;
      return (data as string | null) ?? null;
    },
  });
}

/** Supabase auth errors → our copy keys. */
export function authErrorKey(error: { message?: string; code?: string; status?: number } | null) {
  if (!error) return null;
  const m = `${error.code ?? ''} ${error.message ?? ''}`.toLowerCase();
  // Checked first: the SMS provider's failure ("Error sending … OTP to provider") also says "otp".
  if (m.includes('sms_send_failed') || m.includes('error sending')) return 'auth.smsFailed';
  if (m.includes('expired') || m.includes('invalid') || m.includes('otp')) return 'auth.wrongCode';
  if (error.status === 429 || m.includes('rate')) return 'auth.tooMany';
  return 'auth.genericError';
}

/** "a=1&b=2" → { a: '1', b: '2' } (React Native's URLSearchParams can't read). */
const params = (s: string) =>
  Object.fromEntries(
    s
      .split('&')
      .filter(Boolean)
      .map(
        (pair) => pair.split('=').map((x) => decodeURIComponent(x.replace(/\+/g, ' '))) as [string, string],
      ),
  );

/**
 * Google through Supabase OAuth in the system browser; works in Expo Go. Resolves to the user id, or null
 * when the learner closes the browser. Needs the Google provider and the redirect URL allowed in Supabase.
 */
export async function signInWithGoogle(): Promise<string | null> {
  const redirectTo = Linking.createURL('auth');
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo, skipBrowserRedirect: true },
  });
  if (error) throw error;
  const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
  if (result.type !== 'success') return null;
  return (await sessionFromUrl(result.url)) ?? Promise.reject(new Error('google_failed'));
}

/** Where the email link sends the learner back to: this app's /verified (D100). */
export const emailLinkTarget = () => Linking.createURL('verified');
/** True for the link the email sign-in sends back, with or without the session in it. */
export const isEmailLink = (url: string) => /\/verified(?:[?#]|$)/.test(url);
export const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());

/** Emails a sign-in link; a new address gets a new account (D100). */
export function sendEmailLink(email: string) {
  return supabase.auth.signInWithOtp({
    email: email.trim().toLowerCase(),
    options: { emailRedirectTo: emailLinkTarget(), shouldCreateUser: true },
  });
}

/**
 * Signs in from a link Supabase sent back (Google, or the email link): the session arrives either as a
 * PKCE `code` or as tokens in the fragment. Resolves to the user id, or null when the link holds neither;
 * rejects with Supabase's error (an expired link says so in `error_description`).
 */
export async function sessionFromUrl(url: string): Promise<string | null> {
  const back = { ...params(url.split('?')[1]?.split('#')[0] ?? ''), ...params(url.split('#')[1] ?? '') };
  if (back.error_description || back.error) throw new Error(back.error_description ?? back.error);
  if (back.code) {
    const { data: s, error: e } = await supabase.auth.exchangeCodeForSession(back.code);
    if (e) throw e;
    return s.user.id;
  }
  if (!back.access_token || !back.refresh_token) return null;
  const { data: s, error: e } = await supabase.auth.setSession({
    access_token: back.access_token,
    refresh_token: back.refresh_token,
  });
  if (e || !s.user) throw e ?? new Error('link_failed');
  return s.user.id;
}

/**
 * Native Sign in with Apple (iOS only). Resolves to the user id, or null when cancelled. Apple shares the
 * name only the first time, so it is saved then. Needs the Apple provider in Supabase with the app's
 * bundle id (host.exp.Exponent in Expo Go) as a client id.
 */
export async function signInWithApple(): Promise<string | null> {
  let credential: AppleAuthentication.AppleAuthenticationCredential;
  try {
    credential = await AppleAuthentication.signInAsync({
      requestedScopes: [
        AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
        AppleAuthentication.AppleAuthenticationScope.EMAIL,
      ],
    });
  } catch (e) {
    if ((e as { code?: string }).code === 'ERR_REQUEST_CANCELED') return null;
    throw e;
  }
  if (!credential.identityToken) throw new Error('apple_failed');
  const { data, error } = await supabase.auth.signInWithIdToken({
    provider: 'apple',
    token: credential.identityToken,
  });
  if (error) throw error;
  const first = credential.fullName?.givenName;
  if (first) await supabase.from('profiles').update({ first_name: first }).eq('id', data.user.id);
  return data.user.id;
}
