import { askReminderPermission } from '@/data/reminders';
import { useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import {
  applyPromo,
  bookingErrorKey,
  demoPay,
  placeBooking,
  runCheckout,
  useCredit,
  type Method,
} from '@/data/checkout';
import { SignIn } from './Account';
import { useBack } from './back';
import { help } from './help';
import { track } from '@/data/analytics';
import { useSession } from '@/data/auth';
import { policyFor } from '@/data/rules';
import { supabase } from '@/data/supabase';
import { queryClient } from '@/data/queryClient';
import en from '@/i18n/en.json';
import { catalog } from './catalog';
import {
  kind,
  lesson,
  level,
  tutors,
  money,
  useTimes,
  stamp,
  when,
  type Offer,
  type Profile,
  type Slot,
} from './model';
import {
  Bar,
  Body,
  Choice,
  Copy,
  Field,
  Foot,
  Heading,
  Icon,
  Link,
  Primary,
  Sub,
  Thumb,
  Title,
  blue,
  circle,
  navy,
  row,
  spread,
  w,
  white,
  type Skill,
  muted,
  Notice,
  Times,
} from './ui';

type Phase = 'schedule' | 'review' | 'phone' | 'pay' | 'demo' | 'success';
type Props = {
  k: Skill;
  p: Profile;
  offer?: Offer;
  tutorIndex: number;
  back: () => void;
  done: () => void;
  manage?: (ref: string) => void;
  login: (id: string) => void;
  loading: boolean;
  retry: () => void;
  failed: boolean;
};
export function Booking({
  k,
  p,
  offer,
  tutorIndex,
  back,
  done,
  manage,
  login,
  loading,
  retry,
  failed,
}: Props) {
  const [phase, show] = useState<Phase>('schedule');
  const [slot, pick] = useState<Slot>();
  const [error, report] = useState(''),
    [busy, setBusy] = useState(false),
    [lock] = useState(() => {
      let running = false;
      return {
        take() {
          if (running) return false;
          running = true;
          return true;
        },
        release() {
          running = false;
        },
      };
    });
  const [method, select] = useState<Method>('card'),
    [creditOn, toggle] = useState(true);
  const [input, enter] = useState(''),
    [promo, apply] = useState<{ code: string; discount_egp: number }>();
  const [held, hold] = useState<{ ref: string; due: number }>(),
    [outcome, finish] = useState('');
  const { session } = useSession(),
    balance = useCredit(session?.user.id);
  const times = useTimes(offer?.id);
  const available = times.data?.some((t) => t.id === slot?.id);
  const tutor = tutors(k, level(p, k), {})[tutorIndex];
  const price = offer?.price_egp ?? tutor?.price ?? catalog[k][2],
    discount = promo?.discount_egp ?? 0;
  const credit = method === 'card' && creditOn ? Math.min(balance.data ?? 0, price - discount) : 0;
  const due = held?.due ?? price - discount - credit;
  const one = kind(k) === 'private',
    place = offer?.venue.area.name_en ?? tutor?.place ?? catalog[k][1];
  const time = slot ? when(slot) : null;
  const policy = slot ? policyFor(new Date(slot.starts_at), new Date()) : null;
  const go = (next: Phase) => {
    report('');
    show(next);
  };
  const previous = () => {
    if (busy) return;
    if (phase === 'success') return done();
    if (phase === 'schedule') return back();
    if (phase === 'demo') return go('pay');
    if (held) return done();
    go(phase === 'review' ? 'schedule' : 'review');
  };
  // The code step registers its own back (SignIn); every other phase steps back here.
  useBack(previous, phase !== 'phone');
  async function perform(work: () => Promise<void>) {
    if (!lock.take()) return;
    setBusy(true);
    report('');
    try {
      await work();
    } catch (e) {
      const key = bookingErrorKey(e as Error);
      report(key === 'generic' ? en.auth.genericError : en.review.errors[key]);
      if (offer) void times.refetch();
    } finally {
      setBusy(false);
      lock.release();
    }
  }
  async function check(ref: string) {
    const { data, error } = await supabase
      .from('my_bookings')
      .select('display_status')
      .eq('ref', ref)
      .single();
    if (error) throw error;
    if (data.display_status === 'confirmed' || data.display_status === 'pending') {
      finish(
        (data.display_status === 'pending' ? 'Request sent.' : 'Booking confirmed.') + ' Booking ref ' + ref,
      );
      for (const key of ['credit', 'myBookings', 'walkthrough-slots'])
        void queryClient.invalidateQueries({ queryKey: [key] });
      track('booked', { skill: k, method, status: data.display_status });
      // Reminders (2 hours before, by default) need notifications: asked once, right after the first booking.
      void askReminderPermission().catch(() => {});
      go('success');
      return true;
    }
    if (data.display_status !== 'awaiting_payment') {
      hold(undefined);
      pick(undefined);
      go('schedule');
      report(en.review.notFound);
      if (offer) void times.refetch();
      return true;
    }
    return false;
  }
  function pay() {
    return perform(async () => {
      if (!session) return go('phone');
      if (!slot || !offer) return;
      let ref = held?.ref;
      if (ref) {
        if (await check(ref)) return;
      } else {
        const { data, error } = await supabase
          .from('offerings')
          .select('price_egp,published')
          .eq('id', offer.id)
          .single();
        if (error) throw error;
        if (!data.published || data.price_egp !== price || !available) {
          go('schedule');
          pick(undefined);
          void times.refetch();
          report(en.review.notFound);
          retry();
          return;
        }
        const b = await placeBooking({
          slotId: slot.id,
          seats: 1,
          promo: promo?.code ?? null,
          note: '',
          method,
          useCredit: credit > 0,
        });
        ref = b.ref;
        hold({ ref, due: b.total_egp - b.credit_egp });
        if (b.status !== 'awaiting_payment') {
          await check(ref);
          return;
        }
        if (b.total_egp - b.credit_egp !== due)
          return report('The total has changed. Review the amount before paying.');
      }
      if ((await runCheckout(ref)) === 'demo') go('demo');
      else if (!(await check(ref))) report('Payment has not been confirmed yet.');
    });
  }
  function demo(outcome: 'paid' | 'failed') {
    return perform(async () => {
      if (!held) return;
      await demoPay(held.ref, outcome);
      if (!(await check(held.ref))) {
        go('pay');
        report(en.review.paymentFailed);
      }
    });
  }
  const summary = (
    <View style={{ ...row, marginVertical: 7 * w }}>
      <Thumb skill={k} size={25} />
      <View style={{ flex: 1, gap: 1.3 * w }}>
        <Copy size={5.1} bold>
          {offer?.title ?? lesson(p, k)}
        </Copy>
        <Copy size={3.8}>
          {one
            ? 'With ' + (offer?.instructor.display_name ?? tutor?.name ?? catalog[k][0])
            : place + ', Cairo • 1 seat'}
        </Copy>
        <Copy size={3.8}>
          {one ? place : 'Group workshop'} • {offer?.duration_min ?? (one ? 45 : 90)} min
        </Copy>
      </View>
    </View>
  );
  const total = (amount: number) => (
    <View style={{ ...spread, marginVertical: 4 * w }}>
      <Copy>Total for one session</Copy>
      <Copy size={5.7} bold>
        {money(amount)}
      </Copy>
    </View>
  );
  const footer = (label: string, on: () => void, disabled = false, extra?: React.ReactNode) => (
    <Foot>
      {extra}
      {!!error && <Notice>{error}</Notice>}
      <Primary label={busy ? en.review.processing : label} on={on} disabled={disabled || busy} />
    </Foot>
  );
  const bar = (label: string) => <Bar back={previous} label={label} />;
  if (phase === 'schedule')
    return (
      <>
        {bar('Schedule')}
        <Body>
          <Title>Pick a session</Title>
          {summary}
          <Heading>Available times</Heading>
          <Copy>Cairo time</Copy>
          <View style={{ gap: 3 * w, marginTop: 4 * w }}>
            {loading || times.isLoading ? (
              <ActivityIndicator color={blue} />
            ) : failed || times.isError ? (
              <Link
                label="Try again"
                on={() => {
                  retry();
                  if (offer) void times.refetch();
                }}
              />
            ) : !times.data?.length ? (
              <Sub>No available times</Sub>
            ) : (
              <Times
                slots={times.data}
                selected={slot?.id}
                pick={(t) => {
                  report('');
                  pick(t);
                }}
              />
            )}
          </View>
        </Body>
        {footer('Review booking', () => go('review'), !available, total(price))}
      </>
    );
  if (phase === 'phone')
    return (
      <SignIn
        back={previous}
        login={(id) => {
          login(id);
          go('pay');
        }}
      />
    );
  if (phase === 'demo')
    return (
      <>
        {bar(en.demoPay.title)}
        <Body>
          <Title>{money(due)}</Title>
          <Sub>Booking {held?.ref}</Sub>
          <Sub>{en.demoPay.body}</Sub>
        </Body>
        {footer(
          'Pay ' + money(due),
          () => demo('paid'),
          false,
          <Link label={en.demoPay.fail} on={() => demo('failed')} />,
        )}
      </>
    );
  if (phase === 'success')
    return (
      <>
        <Body>
          <View
            style={{
              ...circle(26),
              backgroundColor: blue,
              alignSelf: 'center',
              marginTop: 16 * w,
              marginBottom: 7 * w,
            }}
          >
            <Icon name="tick" size={14 * w} color={white} />
          </View>
          <View style={{ alignItems: 'center' }}>
            <Title>You took the first step.</Title>
            <Sub>{outcome}</Sub>
          </View>
          {summary}
          <Copy style={{ textAlign: 'center' }}>
            {time?.day} at {time?.time} · Cairo time
          </Copy>
          <Copy size={3.7} style={{ textAlign: 'center', marginTop: 2 * w }}>
            With notifications on, we remind you 2 hours before. Message your instructor from the booking any
            time.
          </Copy>
        </Body>
        {footer(
          'Back to discovery',
          done,
          false,
          manage && held ? <Link label="View booking" on={() => manage(held.ref)} /> : undefined,
        )}
      </>
    );
  const review = phase === 'review';
  return (
    <>
      {bar(review ? 'Review booking' : en.review.title)}
      <Body>
        <Title>{review ? 'Your first session' : en.review.payWith}</Title>
        {summary}
        <View
          style={{
            ...row,
            paddingVertical: 5 * w,
            borderTopWidth: 1,
            borderBottomWidth: 1,
            borderColor: navy,
          }}
        >
          <Icon name="calendar" color={blue} />
          <View style={{ flex: 1 }}>
            <Copy bold>
              {time?.day} at {time?.time}
            </Copy>
            <Copy size={3.6}>Cairo time</Copy>
          </View>
          {!held && <Link label="Edit" on={() => go('schedule')} underline />}
        </View>
        {!review && !held && (
          <View style={{ gap: 3 * w, marginTop: 5 * w }}>
            {(['card', 'venue'] as const).map((m) => (
              <Choice key={m} selected={m === method} on={() => select(m)}>
                <View style={{ flex: 1 }}>
                  <Copy bold>{en.review[m]}</Copy>
                  <Copy size={3.5}>{m === 'card' ? en.review.cardSub : en.review.venueSub}</Copy>
                </View>
              </Choice>
            ))}
            {method === 'card' && !!balance.data && (
              <Choice selected={creditOn} on={() => toggle(!creditOn)}>
                <Copy style={{ flex: 1 }}>Use my app credit · {money(balance.data)}</Copy>
              </Choice>
            )}
            {promo ? (
              <View style={spread}>
                <Copy>
                  {promo.code} −{money(discount)}
                </Copy>
                <Link label="Remove" on={() => apply(undefined)} />
              </View>
            ) : (
              <Field
                placeholder={en.review.promo}
                placeholderTextColor={muted}
                value={input}
                onChangeText={enter}
                autoCapitalize="characters"
                after={
                  <Link
                    label="Apply"
                    on={() =>
                      perform(async () => {
                        const code = input.trim().toUpperCase();
                        if (!code) return;
                        try {
                          apply(await applyPromo(code, price));
                        } catch (e) {
                          // Applying a code that never worked is not the booking-time "no longer valid" case.
                          if (bookingErrorKey(e as Error) !== 'promo_invalid') throw e;
                          report(en.review.promoInvalid.replace('{{code}}', code));
                        }
                      })
                    }
                  />
                }
              />
            )}
            {credit > 0 && <Copy>App credit −{money(credit)}</Copy>}
            <Sub>
              {policy?.kind === 'free'
                ? en.review.policyFree.replace('{{when}}', stamp(policy.until) + ' Cairo time')
                : policy?.kind === 'sameDay'
                  ? en.review.policySameDay
                  : en.review.policyLate}
            </Sub>
            {offer?.needs_approval && (
              <Sub>{en.review.approvalNote.replace('{{name}}', offer.instructor.display_name)}</Sub>
            )}
          </View>
        )}
        {!available && !held && <Sub>{en.review.notFound}</Sub>}
        {total(review ? price : due)}
        {!review && (
          <View style={{ alignItems: 'flex-start', marginTop: 3 * w }}>
            <Link
              underline
              label="Questions about paying? Contact support"
              on={() =>
                help('paying for ' + (offer?.title ?? catalog[k][0]) + (held ? ' (' + held.ref + ')' : ''))
              }
            />
          </View>
        )}
      </Body>
      {!held && !available
        ? footer('Pick a session', () => go('schedule'))
        : review
          ? footer(session ? 'Review & pay' : 'Sign in to book', () => go(session ? 'pay' : 'phone'))
          : footer(
              offer?.needs_approval
                ? en.review.request
                : method === 'venue' || !due
                  ? en.review.confirm
                  : 'Pay ' + money(due),
              pay,
              !held && !available,
            )}
    </>
  );
}
