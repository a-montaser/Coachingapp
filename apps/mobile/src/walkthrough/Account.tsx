import { component } from '@cfa/tokens';
import {
  authErrorKey,
  firstNameOf,
  saveFirstName,
  formatEgMobile,
  isValidEgMobile,
  isValidEmail,
  sendCode,
  sendEmailLink,
  verifyCode,
  signOut,
  useProfile,
  useSession,
} from '@/data/auth';

import { useState, useRef, useEffect, type ReactNode } from 'react';
import { ActivityIndicator, Platform, Share, View } from 'react-native';
import Constants from 'expo-constants';
import { deleteMyAccount, exportMyData } from '@/data/privacy';
import { setTracking, track, tracking } from '@/data/analytics';
import { help } from './help';
import { useBack } from './back';
import en from '@/i18n/en.json';
import { queryClient } from '@/data/queryClient';
import { useCredit, useCreditHistory } from '@/data/checkout';
import { money, stamp } from './model';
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
  Check,
  Icon,
  blue,
  circle,
} from './ui';
/** A sign-in provider button: outlined pill, logo pinned left, label centred. */
function Social({ icon, label, on }: { icon: 'apple' | 'google' | 'mail'; label: string; on: () => void }) {
  return (
    <Tap
      label={label}
      on={on}
      style={{
        ...center,
        minHeight: Math.max(48, 14.4 * w),
        borderRadius: 99,
        borderWidth: 1,
        borderColor: navy + '33',
        backgroundColor: white,
        marginTop: 3 * w,
      }}
    >
      <View style={{ position: 'absolute', left: 5 * w }}>
        <Icon name={icon} size={5.5 * w} color={icon === 'google' ? null : navy} />
      </View>
      <Copy bold size={4.2}>
        {label}
      </Copy>
    </Tap>
  );
}
export function SignIn({
  login,
  back,
  note,
  linked,
}: {
  login: (id: string) => void;
  back: () => void;
  /** Why sign-in is showing, when the app sent the learner here (an expired session, a first setup). */
  note?: string;
  /** What the emailed sign-in link did once it opened the app: signed in as `id`, or why not (D100). */
  linked?: { id?: string; error?: string };
}) {
  const [phase, go] = useState<'phone' | 'code' | 'email' | 'sent' | 'verified' | 'name'>('phone');
  // Signed in but no first name yet: who to finish signing in once the name is given (or skipped).
  const [pending, hold] = useState<string>();
  const [busy, setBusy] = useState(false),
    [error, report] = useState('');
  const lock = useRef(false);
  const previous = () => {
    if (busy) return;
    report('');
    if (phase === 'name') login(pending!);
    else if (phase === 'verified') void finish(linked!.id!);
    else if (phase === 'code' || phase === 'email') go('phone');
    else if (phase === 'sent') go('email');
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
  const [name, call] = useState('');
  function named() {
    return perform(async () => {
      await saveFirstName(pending!, name);
      void queryClient.invalidateQueries({ queryKey: ['profile', pending] });
      login(pending!);
    });
  }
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
      await finish(data.session.user.id);
    });
  }
  /** Signed in: instructors see the name on bookings and in chat, so ask for it once, the first time. */
  async function finish(id: string) {
    if (!(await firstNameOf(id).catch(() => 'unknown'))) {
      hold(id);
      return go('name');
    }
    login(id);
  }
  const [email, mail] = useState('');
  function sendLink() {
    return perform(async () => {
      if (!isValidEmail(email)) return report('Enter an email address like name@example.com.');
      const { error } = await sendEmailLink(email);
      if (error) return report(authMessage(error));
      count(component.otp.resendSeconds);
      go('sent');
    });
  }
  // The link opened the app: show that it worked (or why not) on this screen, once per result.
  const [shownLink, showLink] = useState(linked);
  if (linked !== shownLink) {
    showLink(linked);
    if (linked?.id) {
      report('');
      go('verified');
    } else if (linked?.error) {
      report(linked.error);
      go(email ? 'sent' : 'email');
    }
  }
  // shortcut: Apple and Google are look-only until the Supabase providers are switched on before launch;
  // then call signInWithApple / signInWithGoogle from data/auth.ts here (D94).
  const [later, tell] = useState('');
  const soon = (name: string) => tell(`${name} sign-in is coming soon. Use your phone number for now.`);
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
          <View style={{ ...row, gap: 3 * w, marginTop: 5 * w, marginBottom: 1 * w }}>
            <View style={{ flex: 1, height: 1, backgroundColor: navy + '1f' }} />
            <Copy size={3.6}>or</Copy>
            <View style={{ flex: 1, height: 1, backgroundColor: navy + '1f' }} />
          </View>
          <Social
            icon="mail"
            label="Continue with email"
            on={() => {
              report('');
              go('email');
            }}
          />
          {Platform.OS === 'ios' && (
            <Social icon="apple" label="Continue with Apple" on={() => soon('Apple')} />
          )}
          <Social icon="google" label="Continue with Google" on={() => soon('Google')} />
          {!!later && <Notice>{later}</Notice>}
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

  if (phase === 'email')
    return (
      <>
        {bar(en.auth.signIn)}
        <Body>
          {!!note && <Notice>{note}</Notice>}
          <Title>What’s your email?</Title>
          <Sub>
            We email you a sign-in link. Open it on this phone. New to Khatwa? The same link creates your
            account.
          </Sub>
          <Field
            autoFocus
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            textContentType="emailAddress"
            placeholder="name@example.com"
            placeholderTextColor={muted}
            accessibilityLabel="Email"
            value={email}
            onChangeText={mail}
            returnKeyType="send"
            onSubmitEditing={() => void sendLink()}
          >
            <Icon name="mail" />
          </Field>
          <Sub>{en.auth.legal}</Sub>
          <Link label="Use my phone number instead" on={previous} />
        </Body>
        <Foot>
          {!!error && <Sub>{error}</Sub>}
          <Primary
            label={
              busy ? en.review.processing : isValidEmail(email) ? 'Send sign-in link' : 'Enter your email'
            }
            on={() => void sendLink()}
            disabled={busy || !isValidEmail(email)}
          />
        </Foot>
      </>
    );

  if (phase === 'sent')
    return (
      <>
        {bar(en.auth.signIn)}
        <Body>
          {!!error && <Notice>{error}</Notice>}
          <Title>Check your email</Title>
          <Sub>We sent a sign-in link to {email.trim()}. Open it on this phone to carry on.</Sub>
          {wait ? (
            <Copy>Send again in {wait}s</Copy>
          ) : (
            <Link label="Send the link again" on={() => void sendLink()} />
          )}
          <Link label="Use a different email" on={previous} />
          <Link
            label="Didn’t get the email? Contact support"
            on={() => help('a sign-in email that didn’t arrive')}
          />
        </Body>
      </>
    );

  if (phase === 'verified')
    return (
      <>
        <Bar label="Email verified" />
        <Body>
          <View style={{ ...center, marginTop: 14 * w, marginBottom: 8 * w }}>
            <View accessibilityLabel="Verified" style={{ ...circle(30), backgroundColor: blue }}>
              <Icon name="tick" size={15 * w} color={white} />
            </View>
          </View>
          <Title>Your email is verified</Title>
          <Sub>You’re signed in to Khatwa. Next, your learning profile.</Sub>
        </Body>
        <Foot>
          {!!error && <Sub>{error}</Sub>}
          <Primary
            label={busy ? en.review.processing : 'Continue'}
            on={() => void perform(() => finish(linked!.id!))}
            disabled={busy}
          />
        </Foot>
      </>
    );

  if (phase === 'name')
    return (
      <>
        <Bar label="Your name" />
        <Body>
          <Title>What should we call you?</Title>
          <Sub>Your instructor sees your first name on the booking and in messages.</Sub>
          <Field
            autoFocus
            autoComplete="given-name"
            textContentType="givenName"
            autoCapitalize="words"
            maxLength={40}
            placeholder="First name"
            placeholderTextColor={muted}
            accessibilityLabel="First name"
            value={name}
            onChangeText={call}
            returnKeyType="done"
            onSubmitEditing={() => void named()}
          />
        </Body>
        <Foot>
          {!!error && <Sub>{error}</Sub>}
          <Primary
            label={busy ? en.review.processing : name.trim() ? 'Continue' : 'Add your first name'}
            on={() => void named()}
            disabled={busy || !name.trim()}
          />
          <View style={{ alignItems: 'center' }}>
            <Link label="Skip for now" on={() => login(pending!)} />
          </View>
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

type CreditLine = NonNullable<ReturnType<typeof useCreditHistory>['data']>[number];
/** "Refund for CFA-12345", "Used on CFA-67890" (the archived credit history's wording). */
function creditTitle(l: CreditLine) {
  if (l.kind === 'spend') return en.credit.usedOn.replace('{{ref}}', l.ref ?? '');
  if (l.source === 'refund' && l.ref) return en.credit.refundFor.replace('{{ref}}', l.ref);
  return en.credit.source[(l.source ?? 'goodwill') as keyof typeof en.credit.source];
}
/** One settings row: a label, an optional value and a chevron when it opens something. */
function Row({
  label,
  value,
  on,
  children,
}: {
  label: string;
  value?: string;
  on?: () => void;
  children?: ReactNode;
}) {
  const body = (
    <>
      {children}
      <Copy bold={!!on} style={{ flex: 1 }}>
        {label}
      </Copy>
      {!!value && <Copy>{value}</Copy>}
      {on && <Icon name="next" />}
    </>
  );
  const style = { ...row, minHeight: 56, borderBottomWidth: 1, borderColor: navy + '1f' };
  return on ? (
    <Tap label={value ? label + ', ' + value : label} on={on} style={style}>
      {body}
    </Tap>
  ) : (
    <View style={style}>{body}</View>
  );
}
/**
 * Settings, from the cog on the learning profile (the archived Profile → Settings journey in the
 * walkthrough look): account, app credit and its history, usage data, help, data download, sign out and
 * account deletion. Guests see the parts that need no account and a way to sign in.
 */
export function Settings({
  back,
  logout,
  bookings,
  signIn,
}: {
  back: () => void;
  logout: () => void;
  bookings: () => void;
  signIn: () => void;
}) {
  const { session } = useSession(),
    id = session?.user.id,
    q = useProfile(id),
    credit = useCredit(id),
    history = useCreditHistory(id);
  const [page, show] = useState<'main' | 'credit' | 'out' | 'delete'>('main'),
    [busy, wait] = useState(false),
    [problem, fail] = useState(''),
    [sharing, share] = useState(true);
  useEffect(() => {
    void tracking().then(share);
  }, []);
  function previous() {
    if (busy) return;
    fail('');
    if (page !== 'main') show('main');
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
  if (page === 'credit') {
    const lines = history.data ?? [],
      now = new Date();
    return (
      <>
        <Bar label={en.credit.title} back={previous} />
        <Body>
          <Sub>{en.credit.balance}</Sub>
          <Title>{money(credit.data ?? 0)}</Title>
          {history.isLoading && <ActivityIndicator color={blue} />}
          {history.isError && <Link label="Try again" on={() => void history.refetch()} />}
          {history.isSuccess && !lines.length && (
            <>
              <Heading>{en.credit.emptyTitle}</Heading>
              <Sub>{en.credit.emptyBody}</Sub>
            </>
          )}
          <View style={{ marginTop: 4 * w }}>
            {lines.map((l, i) => (
              <Row
                key={l.kind + (l.ref ?? '') + i}
                label={creditTitle(l)}
                value={(l.kind === 'spend' ? '−' : '+') + money(l.amount_egp)}
              >
                <Copy size={3.4} style={{ width: 20 * w }}>
                  {l.kind === 'spend'
                    ? stamp(l.at).split(' at ')[0]
                    : !l.expires_at
                      ? en.credit.neverExpires
                      : new Date(l.expires_at) < now
                        ? en.credit.expired
                        : 'Until ' + stamp(l.expires_at).split(' at ')[0]}
                </Copy>
              </Row>
            ))}
          </View>
        </Body>
      </>
    );
  }
  if (page === 'out' || page === 'delete')
    return (
      <>
        <Bar label="Settings" back={previous} />
        <Body>
          {page === 'out' ? (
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
            label={page === 'out' ? en.auth.keepSignedIn : 'Keep my account'}
            on={previous}
            disabled={busy}
          />
          <Link
            label={busy ? en.review.processing : page === 'out' ? en.auth.signOut : 'Delete my account'}
            on={() => {
              if (!busy) void (page === 'out' ? leave() : remove());
            }}
          />
        </Foot>
      </>
    );
  return (
    <>
      <Bar label="Settings" back={previous} />
      <Body>
        <View style={{ ...row, backgroundColor: navy, padding: 6 * w, borderRadius: 6 * w }}>
          <View style={{ flex: 1 }}>
            <Title color={white}>{id ? q.data?.first_name || 'My account' : 'Guest'}</Title>
            <Copy color={white}>
              {phone
                ? '+20 ' + formatEgMobile(phone.replace(/^\+?20/, ''))
                : id
                  ? (session?.user.email ?? 'Signed in')
                  : 'Sign in to book and keep your sessions.'}
            </Copy>
          </View>
          <Logo mark invert size={12} />
        </View>
        {q.isError && <Link label="Try again" on={() => void q.refetch()} />}
        {!!problem && <Notice>{problem}</Notice>}
        {!!id && (
          <>
            <Heading>Account</Heading>
            <Row label={en.credit.title} value={money(credit.data ?? 0)} on={() => show('credit')} />
            <Row label="My bookings" on={bookings} />
          </>
        )}
        <Heading>Privacy</Heading>
        <Tap
          selected={sharing}
          label="Share anonymous usage data"
          on={() => {
            share(!sharing);
            void setTracking(!sharing);
          }}
          style={{ ...row, alignItems: 'flex-start', paddingVertical: 3 * w }}
        >
          <Check active={sharing} />
          <View style={{ flex: 1 }}>
            <Copy bold>Share anonymous usage data</Copy>
            <Copy size={3.6}>
              Which screens you open and where booking gets stuck. Never your name or number.
            </Copy>
          </View>
        </Tap>
        {!!id && <Row label={busy ? en.review.processing : 'Download my data'} on={() => void download()} />}
        <Heading>Help</Heading>
        <Row label="Contact support" on={() => help('the app')} />
        <Row label="Version" value={Constants.expoConfig?.version ?? '1.0.0'} />
      </Body>
      <Foot>
        {id ? (
          <>
            <Link label={en.auth.signOut} on={() => show('out')} />
            {/* Destructive and rare: last, and behind its own confirmation page. */}
            <Link label="Delete account" on={() => show('delete')} />
          </>
        ) : (
          <Primary label="Sign in" on={signIn} />
        )}
      </Foot>
    </>
  );
}
