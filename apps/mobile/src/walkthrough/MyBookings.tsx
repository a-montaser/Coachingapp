import { useState, useRef, useEffect, type ReactNode } from 'react';
import { ActivityIndicator, AppState, Linking, View } from 'react-native';
import {
  useMyBookings,
  canCancel,
  canReschedule,
  splitBookings,
  cancelOutcome,
  laterWeeks,
  seriesCancelCredit,
  directionsUrl,
  calendarEvent,
  addToCalendar,
  type MyBooking,
} from '@/data/bookings';
import { bookingErrorKey, cancelBooking, rescheduleBooking, runCheckout, demoPay } from '@/data/checkout';
import { queryClient } from '@/data/queryClient';
import { canRate, rateBooking, useMyRatings } from '@/data/ratings';
import en from '@/i18n/en.json';
import {
  Bar,
  Body,
  Choice,
  Copy,
  Foot,
  Heading,
  Icon,
  Link,
  Primary,
  Sub,
  Tap,
  Title,
  blue,
  circle,
  navy,
  row,
  spread,
  w,
  white,
  Notice,
  Times,
} from './ui';
import { money, skillFor, stamp, useTimes, when } from './model';
import type { Skill } from './ui';
import { useBack } from './back';
import { help } from './help';
import { track } from '@/data/analytics';

const done = [
  'Booking cancelled',
  'Booking rescheduled',
  'Payment confirmed',
  'Thanks for rating',
  'Added to your calendar',
];
type Page = 'details' | 'cancel' | 'move' | 'demo';
const payable = (b: MyBooking) => ['payment_due', 'awaiting_payment'].includes(b.display_status);
const label = (b: MyBooking) =>
  payable(b)
    ? 'Payment due'
    : b.display_status === 'pending'
      ? 'Awaiting approval'
      : b.display_status.charAt(0).toUpperCase() + b.display_status.slice(1);
const date = (b: MyBooking) => {
  const { day, time } = when(b);
  return day + ' · ' + time;
};
const name = (b: MyBooking) =>
  b.type === 'private' ? b.discipline_en + ' with ' + b.instructor_name : b.title;
function Summary({ b }: { b: MyBooking }) {
  return (
    <View
      style={{ backgroundColor: navy, borderRadius: 6 * w, padding: 5 * w, gap: 2 * w, marginTop: 4 * w }}
    >
      <View style={spread}>
        <Copy color={white}>{label(b)}</Copy>
        <Icon name="calendar" color={white} />
      </View>
      <Copy bold size={6} color={white}>
        {name(b)}
      </Copy>
      <Copy color={white}>{date(b)} · Cairo</Copy>
      <Copy color={white}>{b.venue_name}</Copy>
    </View>
  );
}
export function MyBookings({
  userId,
  initialRef,
  back,
  again,
  chat,
  dock,
}: {
  userId: string;
  initialRef?: string;
  back: () => void;
  /** Book the same skill again from a past booking. */
  again: (k: Skill) => void;
  /** Open (or start) the chat with this booking's instructor. */
  chat: (instructorId: string) => Promise<void>;
  dock: ReactNode;
}) {
  const q = useMyBookings(userId),
    all = q.data ?? [],
    ratings = useMyRatings(userId);
  const [ref, open] = useState(initialRef),
    [page, show] = useState<Page>('details'),
    [past, history] = useState(false);
  const [reason, choose] = useState<string | null>(null),
    [series, every] = useState(false),
    [slot, pick] = useState<string>();
  const [message, notify] = useState(''),
    [busy, wait] = useState(false);
  const lock = useRef(false);
  const b = all.find((item) => item.ref === ref);
  const times = useTimes(page === 'move' ? b?.offering_id : undefined, b?.seats);
  const choices = times.data?.filter((s) => s.id !== b?.slot_id) ?? [];
  const { refetch } = q;
  useEffect(() => {
    const refresh = () => {
      void refetch();
    };
    refresh();
    const interval = setInterval(refresh, 30000);
    const listener = AppState.addEventListener('change', (state) => {
      if (state === 'active') refresh();
    });
    return () => {
      clearInterval(interval);
      listener.remove();
    };
  }, [refetch]);
  function go(next: Page) {
    show(next);
    notify('');
    choose(null);
    every(false);
    pick(undefined);
  }
  function previous() {
    if (busy) return;
    if (page !== 'details') return go('details');
    if (ref) {
      open(undefined);
      notify('');
      return;
    }
    back();
  }
  // The list is a tab root: back there is the app's own (to Explore), so only inner pages register.
  useBack(previous, !!ref);
  const now = new Date(),
    groups = splitBookings(all, now),
    items = past ? groups.past : groups.upcoming;
  const bar = <Bar label="My bookings" back={ref ? previous : undefined} />;
  if (q.isLoading)
    return (
      <>
        {bar}
        <ActivityIndicator color={blue} />
      </>
    );
  if (q.isError || (ref && !b))
    return (
      <>
        {bar}
        <Body>
          <Title>{q.isError ? 'Couldn’t load bookings' : 'Booking unavailable'}</Title>
          <Link label="Try again" on={() => void q.refetch()} />
        </Body>
      </>
    );
  if (!b)
    return (
      <>
        {bar}
        <Body>
          <Title>My sessions</Title>
          <View style={{ ...row, marginVertical: 4 * w }}>
            {['Upcoming', 'Past'].map((title, i) => (
              <Tap
                key={title}
                selected={past === !!i}
                on={() => {
                  history(!!i);
                  notify('');
                }}
                style={{
                  padding: 3 * w,
                  borderBottomColor: past === !!i ? blue : white,
                  borderBottomWidth: w,
                }}
              >
                <Copy bold>{title}</Copy>
              </Tap>
            ))}
            <View style={{ flex: 1 }} />
            <Tap label="Refresh bookings" on={() => void q.refetch()}>
              <Copy>Refresh</Copy>
            </Tap>
          </View>
          {!!message && <Notice done={done.includes(message)}>{message}</Notice>}
          {!items.length && <Sub>{past ? 'No past sessions' : en.bookings.emptyUpcoming}</Sub>}
          {items.map((item) => (
            <Tap
              key={item.ref}
              on={() => {
                open(item.ref);
                go('details');
              }}
              style={{ ...row, paddingVertical: 4 * w }}
            >
              <View style={{ ...circle(13), backgroundColor: navy }}>
                <Icon name="calendar" color={white} />
              </View>
              <View style={{ flex: 1, gap: w }}>
                <Copy size={3.6}>{label(item)}</Copy>
                <Copy bold size={4.7}>
                  {name(item)}
                </Copy>
                <Copy size={3.7}>{date(item)}</Copy>
              </View>
              <Icon name="next" />
            </Tap>
          ))}
        </Body>
        {dock}
      </>
    );
  const booking = b;
  const weeks = laterWeeks(b, all),
    outcome = cancelOutcome(b, now);
  const refund = series ? seriesCancelCredit(weeks, now) : 0;
  const explanation = series
    ? 'Total returned as app credit across ' +
      weeks.length +
      ' sessions: ' +
      money(refund) +
      '. Each session has its own cancellation deadline.'
    : en.cancel.outcome[outcome.kind]
        .replace('{{amount}}', 'amount' in outcome ? money(outcome.amount) : '')
        .replace(' [late-cancellation policy]', '');
  const dueRows =
    b.series_id && b.display_status === 'awaiting_payment'
      ? all.filter((x) => x.series_id === b.series_id && x.display_status === 'awaiting_payment')
      : [b];
  const amount = dueRows.reduce((sum, x) => sum + x.total_egp - x.credit_egp, 0);
  const canPay = payable(b) && amount > 0;
  const ahead = b.display_status !== 'cancelled' && new Date(b.ends_at) > now,
    rated = ratings.data?.get(b.id),
    skill = skillFor(b);
  async function rate(stars: number) {
    if (lock.current) return;
    lock.current = true;
    wait(true);
    notify('');
    try {
      await rateBooking(booking.ref, stars, '');
      track('rated', { stars });
      await ratings.refetch();
      notify('Thanks for rating');
    } catch {
      notify(en.auth.genericError);
    } finally {
      lock.current = false;
      wait(false);
    }
  }
  function remind() {
    addToCalendar(
      calendarEvent(
        booking,
        booking.discipline_en + ' with ' + booking.instructor_name,
        'Khatwa booking ' + booking.ref,
      ),
    )
      .then((r) => notify(r.action === 'saved' ? 'Added to your calendar' : ''))
      .catch(() => notify('Couldn’t open your calendar.'));
  }
  async function act(action: 'move' | 'cancel' | 'pay' | 'paid' | 'failed') {
    if (lock.current) return;
    lock.current = true;
    wait(true);
    notify('');
    try {
      if (action === 'cancel') await cancelBooking(booking.ref, reason, series);
      else if (action === 'move' && slot) await rescheduleBooking(booking.ref, slot);
      else if (action === 'pay') {
        if ((await runCheckout(booking.ref)) === 'demo') {
          go('demo');
          return;
        }
      } else if (action === 'paid' || action === 'failed') await demoPay(booking.ref, action);
      for (const key of ['credit', 'booking', 'walkthrough-slots'])
        void queryClient.invalidateQueries({ queryKey: [key] });
      go('details');
      const fresh = await refetch();
      const changed = fresh.data?.find((x) => x.ref === booking.ref);
      if (fresh.isError || !changed) return;
      track(action === 'failed' ? 'payment_failed' : action, { ref: booking.ref });
      if (action === 'cancel') {
        history(true);
        notify('Booking cancelled');
      } else if (action === 'move') notify('Booking rescheduled');
      else
        notify(
          changed.display_status === 'confirmed'
            ? 'Payment confirmed'
            : action === 'failed'
              ? 'Payment failed. Try again.'
              : 'Payment has not been confirmed.',
        );
    } catch (e) {
      const key = bookingErrorKey(e as Error);
      notify(key === 'generic' ? en.auth.genericError : en.review.errors[key]);
      void refetch();
      if (page === 'move') void times.refetch();
    } finally {
      lock.current = false;
      wait(false);
    }
  }
  const note = message ? <Notice done={done.includes(message)}>{message}</Notice> : null;
  const pay = page === 'demo' && canPay;
  if (pay)
    return (
      <>
        <Bar label={en.demoPay.title} back={previous} />
        <Body>
          <Title>{money(amount)}</Title>
          <Sub>Booking {b.ref}</Sub>
          <Sub>{en.demoPay.body}</Sub>
        </Body>
        <Foot>
          {note}
          <Link label={en.demoPay.fail} on={() => void act('failed')} />
          <Primary label={'Pay ' + money(amount)} on={() => void act('paid')} disabled={busy} />
        </Foot>
      </>
    );
  if (page === 'move' && canReschedule(b, now))
    return (
      <>
        <Bar label="Reschedule" back={previous} />
        <Body>
          <Title>Pick a new time</Title>
          <Sub>Currently {date(b)} · Cairo time</Sub>
          <View style={{ gap: 3 * w, marginTop: 5 * w }}>
            {times.isLoading ? (
              <ActivityIndicator color={blue} />
            ) : times.isError ? (
              <Link label="Try again" on={() => void times.refetch()} />
            ) : !choices.length ? (
              <Sub>No other available times</Sub>
            ) : (
              <Times slots={choices} selected={slot} pick={(s) => pick(s.id)} />
            )}
          </View>
        </Body>
        <Foot>
          {note}
          <Primary
            label="Confirm new time"
            disabled={busy || !choices.some((s) => s.id === slot)}
            on={() => void act('move')}
          />
        </Foot>
      </>
    );
  if (page === 'cancel' && canCancel(b, now))
    return (
      <>
        <Bar label="Cancel booking" back={previous} />
        <Body>
          <Title>{en.cancel.title}</Title>
          <Summary b={b} />
          <Sub>{explanation}</Sub>
          {weeks.length > 1 && (
            <Choice selected={series} on={() => every(!series)}>
              <Copy style={{ flex: 1 }}>This and all later weeks ({weeks.length})</Copy>
            </Choice>
          )}
          <Heading>{en.cancel.reasonLabel}</Heading>
          {Object.values(en.cancel.reasons).map((r) => (
            <Tap
              key={r}
              selected={reason === r}
              on={() => choose(reason === r ? null : r)}
              style={{ ...row, minHeight: 44 }}
            >
              <Copy bold={reason === r}>{r}</Copy>
              {reason === r && <Icon name="tick" color={blue} />}
            </Tap>
          ))}
        </Body>
        <Foot>
          {note}
          <Primary label={en.cancel.keep} on={previous} disabled={busy} />
          <Link
            label={series ? 'Cancel ' + weeks.length + ' sessions' : en.cancel.confirm}
            on={() => void act('cancel')}
          />
        </Foot>
      </>
    );
  return (
    <>
      <Bar label="Booking details" back={previous} />
      <Body>
        <Title>{b.discipline_en}</Title>
        <Summary b={b} />
        <Sub>Booking ref {b.ref}</Sub>
        <Sub>
          {b.instructor_name} · {b.seats} {b.seats === 1 ? 'seat' : 'seats'}
        </Sub>
        {ahead && (
          <View style={{ alignItems: 'flex-start' }}>
            <Link
              underline
              icon="pin"
              label="Get directions"
              on={() => void Linking.openURL(directionsUrl(b.venue_lat, b.venue_lng))}
            />
            <Link underline icon="calendar" label="Add to calendar" on={remind} />
          </View>
        )}
        <View style={{ alignItems: 'flex-start' }}>
          <Link
            underline
            icon="chat"
            label={'Message ' + b.instructor_name.split(' ')[0]}
            on={() =>
              void chat(b.instructor_id).catch(() =>
                notify('The chat could not open. Check your connection and try again.'),
              )
            }
          />
          <Link underline label="Need help with this booking?" on={() => help('booking ' + b.ref)} />
        </View>
        {canRate(b.display_status) && (
          <>
            <Heading>{rated ? 'Your rating' : 'How was it?'}</Heading>
            <View style={row} accessibilityLabel={rated ? 'Rated ' + rated + ' out of 5' : undefined}>
              {[1, 2, 3, 4, 5].map((n) => (
                <Tap
                  key={n}
                  label={'Rate ' + n + ' out of 5'}
                  disabled={!!rated || busy}
                  on={() => void rate(n)}
                  style={{ minWidth: 44, minHeight: 44, justifyContent: 'center' }}
                >
                  <Icon name={n <= (rated ?? 0) ? 'filled' : 'heart'} color={blue} />
                </Tap>
              ))}
            </View>
          </>
        )}
        {!!b.what_to_bring && b.display_status !== 'cancelled' && new Date(b.ends_at) > now && (
          <>
            <Heading>What to bring</Heading>
            <Sub>{b.what_to_bring}</Sub>
          </>
        )}
        <Heading>Payment</Heading>
        <View style={spread}>
          <Copy>{b.method === 'venue' ? 'Pay at the venue' : 'Card'}</Copy>
          <Copy bold>{money(b.total_egp)}</Copy>
        </View>
        {b.credit_egp > 0 && <Sub>App credit applied · {money(b.credit_egp)}</Sub>}
        {!!b.refund_egp && <Sub>Returned as credit · {money(b.refund_egp)}</Sub>}
        {canPay && b.pay_by && <Sub>Pay by {stamp(b.pay_by)} Cairo time</Sub>}
        {canPay && dueRows.length > 1 && <Sub>Payment covers {dueRows.length} weeks.</Sub>}
        {canCancel(b, now) && (
          <>
            <Heading>Cancellation</Heading>
            <Sub>
              {/* Details describe a future choice, so name the deadline; the cancel page describes now. */}
              {outcome.kind === 'refund' && b.refundable_until && !series
                ? 'Cancel before ' +
                  stamp(b.refundable_until) +
                  ' Cairo time to get ' +
                  money(outcome.amount) +
                  ' back as app credit. Refund credit never expires.'
                : explanation}
            </Sub>
            {/* Kept away from Reschedule and Pay in the footer, so a slip can't cancel. */}
            <View style={{ alignItems: 'flex-start', marginTop: 2 * w }}>
              <Link
                underline
                label="Cancel booking"
                on={() => {
                  if (!busy) go('cancel');
                }}
              />
            </View>
          </>
        )}
      </Body>
      <Foot>
        {note}
        {canPay && <Primary label={'Pay ' + money(amount)} disabled={busy} on={() => void act('pay')} />}
        {canReschedule(b, now) && (
          <Link
            label="Reschedule"
            on={() => {
              if (!busy) go('move');
            }}
          />
        )}
        {!ahead && skill && <Primary label="Book again" on={() => again(skill)} />}
      </Foot>
    </>
  );
}
/** Explore's "continue where you left off": a payment to finish first, else the next session this week. */
export function NextUp({ userId, open }: { userId: string; open: (ref: string) => void }) {
  const q = useMyBookings(userId),
    now = new Date();
  const { upcoming } = splitBookings(q.data ?? [], now);
  const b =
    upcoming.find(payable) ??
    upcoming.find((x) => Date.parse(x.starts_at) - now.getTime() < 7 * 24 * 3600 * 1000);
  if (!b) return null;
  return (
    <Tap
      label={(payable(b) ? 'Finish paying for ' : 'Your next session, ') + name(b)}
      on={() => open(b.ref)}
      style={{ ...row, backgroundColor: navy, borderRadius: 5.5 * w, padding: 4 * w, marginBottom: 4 * w }}
    >
      <View style={{ ...circle(11), backgroundColor: blue }}>
        <Icon name="calendar" color={white} />
      </View>
      <View style={{ flex: 1, gap: w }}>
        <Copy size={3.6} color={white}>
          {payable(b) ? 'Payment due' + (b.pay_by ? ' by ' + stamp(b.pay_by) : '') : 'Your next session'}
        </Copy>
        <Copy bold size={4.5} color={white}>
          {name(b)}
        </Copy>
        <Copy size={3.6} color={white}>
          {date(b)}
        </Copy>
      </View>
      <Icon name="next" color={white} />
    </Tap>
  );
}
