import { component } from '@cfa/tokens';
import {
  authErrorKey,
  formatEgMobile,
  isValidEgMobile,
  sendCode,
  signInWithApple,
  signInWithGoogle,
  verifyCode,
  signOut,
  useProfile,
  useSession,
} from '@/data/auth';

import { useState, useRef, useEffect } from 'react';
import { Platform, Share, View } from 'react-native';
import * as AppleAuthentication from 'expo-apple-authentication';
import { deleteMyAccount, exportMyData } from '@/data/privacy';
import { track } from '@/data/analytics';
import { help } from './help';
import { useBack } from './back';
import en from '@/i18n/en.json';
import { queryClient } from '@/data/queryClient';
import { useCredit } from '@/data/checkout';
import { money } from './model';
import {
  Bar,
  Body,
  Title,
  Sub,
  Field,
  Foot,
  Primary,
  Link,
  Copy,
  Heading,
  Logo,
  navy,
  white,
  row,
  w,
  muted,
  Notice,
  Tap,
  center,
} from './ui';
export function SignIn({
  login,
  back,
  note,
}: {
  login: (id: string) => void;
  back: () => void;
  /** Why sign-in is showing, when the app sent the learner here (an expired session). */
  note?: string;
}) {
  const [phase, go] = useState<'phone' | 'code'>('phone');
  const [busy, setBusy] = useState(false),
    [error, report] = useState('');
  const lock = useRef(false);
  const previous = () => {
    if (busy) return;
    report('');
    if (phase === 'code') go('phone');
    else back();
  };
  useBack(previous);
  async function perform(work: () => Promise<void>) {
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    report('');
    try {
      await work();
    } catch {
      report(en.auth.genericError);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  const bar = (label: string) => <Bar label={label} back={previous} />;
  const [phone, number] = useState(''),
    [code, token] = useState(''),
    [wait, count] = useState(0);
  useEffect(() => {
    if (!wait) return;
    const id = setTimeout(() => count(wait - 1), 1000);
    return () => clearTimeout(id);
  }, [wait]);
  function send() {
    return perform(async () => {
      if (!isValidEgMobile(phone)) return report(en.auth.phoneInvalid);
      const { error } = await sendCode(phone);
      if (error) return report(authMessage(error));
      token('');
      count(component.otp.resendSeconds);
      go('code');
    });
  }
  function verify(value: string) {
    return perform(async () => {
      const { data, error } = await verifyCode(phone, value);
      if (error || !data.session) {
        token('');
        return report(authMessage(error));
      }
      track('signed_in', { method: 'phone' });
      login(data.session.user.id);
    });
  }
  function provider(method: 'apple' | 'google', run: () => Promise<string | null>) {
    void perform(async () => {
      const id = await run();
      if (!id) return;
      track('signed_in', { method });
      login(id);
    });
  }
  if (phase === 'phone')
    return (
      <>
        {bar(en.auth.signIn)}
        <Body>
          {!!note && <Notice>{note}</Notice>}
          <Title>{en.auth.phoneTitle}</Title>
          <Sub>{en.auth.phoneSub}</Sub>
          <Field
            keyboardType="phone-pad"
            autoComplete="tel-national"
            placeholder="100 234 5678"
            placeholderTextColor={muted}
            accessibilityLabel={en.auth.phoneLabel}
            value={formatEgMobile(phone)}
            onChangeText={(v) =>
              number(
                v
                  .replace(/\D/g, '')
                  .replace(/^20(?=\d{10})/, '')
                  .replace(/^0/, '')
                  .slice(0, 10),
              )
            }
          >
            <Copy bold>EG +20</Copy>
          </Field>
          <Sub>{en.auth.legal}</Sub>
          <Copy style={{ textAlign: 'center', marginVertical: 3 * w }}>or</Copy>
          {Platform.OS === 'ios' && (
            <AppleAuthentication.AppleAuthenticationButton
              buttonType={AppleAuthentication.AppleAuthenticationButtonType.CONTINUE}
              buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.WHITE_OUTLINE}
              cornerRadius={8 * w}
              style={{ height: 52, marginBottom: 3 * w }}
              onPress={() => provider('apple', signInWithApple)}
            />
          )}
          <Tap
            label="Continue with Google"
            disabled={busy}
            on={() => provider('google', signInWithGoogle)}
            style={{ ...center, minHeight: 52, borderWidth: 1, borderColor: navy, borderRadius: 8 * w }}
          >
            <Copy bold>Continue with Google</Copy>
          </Tap>
          <View style={{ alignItems: 'center', marginTop: 4 * w }}>
            <Link underline label="Need help signing in?" on={() => help('signing in')} />
          </View>
        </Body>
        <Foot>
          {!!error && <Sub>{error}</Sub>}
          <Primary
            label={busy ? en.review.processing : en.auth.sendCode}
            on={send}
            disabled={busy || !isValidEgMobile(phone)}
          />
        </Foot>
      </>
    );

  return (
    <>
      {bar(en.auth.signIn)}
      <Body>
        <Title>{en.auth.codeTitle}</Title>
        <Sub>Sent to +20 {formatEgMobile(phone)}</Sub>
        <Field
          autoFocus
          keyboardType="number-pad"
          autoComplete="one-time-code"
          maxLength={6}
          placeholder={en.auth.codeLabel}
          placeholderTextColor={muted}
          value={code}
          onChangeText={(v) => {
            const digits = v.replace(/\D/g, '');
            token(digits);
            if (digits.length === 6) void verify(digits);
          }}
        />
        <Link label={en.auth.changeNumber} on={previous} />
        {wait ? <Copy>Resend code in {wait}s</Copy> : <Link label={en.auth.resend} on={send} />}
        <Link
          label="Didn’t get a code? Contact support"
          on={() => help('a sign-in code that didn’t arrive')}
        />
      </Body>
      <Foot>
        {!!error && <Sub>{error}</Sub>}
        <Primary
          label={busy ? en.review.processing : 'Continue'}
          on={() => verify(code)}
          disabled={busy || code.length !== 6}
        />
      </Foot>
    </>
  );
}
function authMessage(error: Parameters<typeof authErrorKey>[0]) {
  const key = authErrorKey(error);
  return key === 'auth.wrongCode'
    ? en.auth.wrongCode
    : key === 'auth.tooMany'
      ? en.auth.tooMany
      : key === 'auth.smsFailed'
        ? en.auth.smsFailed
        : en.auth.genericError;
}

export function Account({
  back,
  logout,
  bookings,
}: {
  back: () => void;
  logout: () => void;
  bookings: () => void;
}) {
  const { session } = useSession(),
    q = useProfile(session?.user.id),
    credit = useCredit(session?.user.id);
  const [confirm, ask] = useState<'out' | 'delete' | null>(null),
    [busy, wait] = useState(false),
    [problem, fail] = useState('');
  function previous() {
    if (busy) return;
    fail('');
    if (confirm) ask(null);
    else back();
  }
  useBack(previous);
  async function leave() {
    wait(true);
    try {
      const { error } = await signOut();
      if (error) throw error;
      queryClient.clear();
      logout();
    } catch {
      fail(en.auth.genericError);
      wait(false);
    }
  }
  async function remove() {
    wait(true);
    fail('');
    try {
      await deleteMyAccount();
      track('account_deleted');
      await signOut().catch(() => {});
      queryClient.clear();
      logout();
    } catch (e) {
      fail(
        /has_upcoming/.test((e as Error).message ?? '')
          ? 'You still have a session coming up. Cancel it in My bookings first, then delete your account.'
          : en.auth.genericError,
      );
      wait(false);
    }
  }
  async function download() {
    wait(true);
    fail('');
    try {
      const data = await exportMyData();
      await Share.share({ title: 'My Khatwa data', message: JSON.stringify(data, null, 2) });
    } catch {
      fail('Couldn’t prepare your data. Try again.');
    } finally {
      wait(false);
    }
  }
  const phone = session?.user.phone;
  if (confirm)
    return (
      <>
        <Bar label="Account" back={previous} />
        <Body>
          {confirm === 'out' ? (
            <>
              <Title>{en.auth.signOutTitle}</Title>
              <Sub>{en.auth.signOutBody}</Sub>
            </>
          ) : (
            <>
              <Title>Delete your account?</Title>
              <Sub>
                This permanently removes your profile, bookings history, ratings, messages and saved sessions.
                It can’t be undone.
              </Sub>
              {!!credit.data && <Sub>Your {money(credit.data)} of app credit will be lost.</Sub>}
              <Sub>Want a copy first? Go back and choose “Download my data”.</Sub>
            </>
          )}
          {!!problem && <Notice>{problem}</Notice>}
        </Body>
        <Foot>
          <Primary
            label={confirm === 'out' ? en.auth.keepSignedIn : 'Keep my account'}
            on={previous}
            disabled={busy}
          />
          <Link
            label={busy ? en.review.processing : confirm === 'out' ? en.auth.signOut : 'Delete my account'}
            on={() => {
              if (!busy) void (confirm === 'out' ? leave() : remove());
            }}
          />
        </Foot>
      </>
    );
  return (
    <>
      <Bar label="Account" back={previous} />
      <Body>
        <View style={{ ...row, backgroundColor: navy, padding: 6 * w, borderRadius: 6 * w }}>
          <View style={{ flex: 1 }}>
            <Title color={white}>{q.data?.first_name || 'My account'}</Title>
            {!!phone && <Copy color={white}>+20 {formatEgMobile(phone.replace(/^\+?20/, ''))}</Copy>}
          </View>
          <Logo mark invert size={12} />
        </View>
        {q.isError && <Link label="Try again" on={() => void q.refetch()} />}
        <Heading>App credit</Heading>
        <Sub>
          {credit.data
            ? money(credit.data) + ' to spend on your next card booking. Refund credit never expires.'
            : 'No credit yet. Refunds from cancelled sessions land here.'}
        </Sub>
        <Heading>Sessions</Heading>
        <View style={{ alignItems: 'flex-start' }}>
          <Link underline label="My bookings" icon="calendar" on={bookings} />
        </View>
        <Heading>Help and privacy</Heading>
        {!!problem && <Notice>{problem}</Notice>}
        <View style={{ alignItems: 'flex-start' }}>
          <Link underline label="Contact support" on={() => help('my account')} />
          <Link
            underline
            label={busy ? en.review.processing : 'Download my data'}
            on={() => void download()}
          />
        </View>
      </Body>
      <Foot>
        <Link label={en.auth.signOut} on={() => ask('out')} />
        {/* Destructive and rare: last, and behind its own confirmation page. */}
        <Link label="Delete account" on={() => ask('delete')} />
      </Foot>
    </>
  );
}
