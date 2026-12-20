import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BackHandler, KeyboardAvoidingView, PanResponder, Platform, StyleSheet, View } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Linking from 'expo-linking';
import * as Notifications from 'expo-notifications';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { supabase } from '@/data/supabase';
import { track } from '@/data/analytics';
import { isEmailLink, sessionFromUrl } from '@/data/auth';
import { notifyMessage, startThread, useChatRealtime, useThreads } from '@/data/chat';
import { useReminderSync } from '@/data/reminders';
import { Chat, Inbox } from '@/walkthrough/Messages';
import { useA11y } from '@/theme/useA11y';
import { LearningProfile, Setup, Welcome, type Step } from '@/walkthrough/Setup';
import { Discover, Detail } from '@/walkthrough/Discover';
import { SignIn, Settings } from '@/walkthrough/Account';
import { MyBookings, NextUp } from '@/walkthrough/MyBookings';
import { goBack, setRootBack } from '@/walkthrough/back';
import { catalog } from '@/walkthrough/catalog';
import { Booking } from '@/walkthrough/Booking';
import { empty, persist, restore, toggle, useOffers, type Offer, type Profile } from '@/walkthrough/model';
import { Appear, Dock, white, w, type Skill } from '@/walkthrough/ui';

type Screen =
  | 'welcome'
  | Step
  | 'profile'
  | 'discover'
  | 'detail'
  | 'booking'
  | 'settings'
  | 'bookings'
  | 'messages'
  | 'chat'
  | 'signin';
type Tab = 'discover' | 'bookings' | 'messages' | 'profile';
type Gate = 'settings' | 'bookings' | 'messages' | 'discover' | 'profile';
const seenKey = 'khatwa.seen';
/** Tabs sit on Explore: the base is the history up to Explore (or Explore alone). */
function onTab(history: Screen[], to: Tab): Screen[] {
  const i = history.indexOf('discover');
  const base: Screen[] = i < 0 ? ['discover'] : history.slice(0, i + 1);
  return to === 'discover' ? base : [...base, to];
}
export default function Walkthrough() {
  const { top, bottom } = useSafeAreaInsets(),
    { reduceMotion } = useA11y();
  // One history for every screen: arrows, Android back and the iOS edge swipe all pop it.
  const [history, setHistory] = useState<Screen[]>(['welcome']);
  const screen = history[history.length - 1]!;
  const go = (next: Screen) => setHistory((h) => [...h, next]);
  const tab = (to: Tab) => setHistory((h) => onTab(h, to));
  /** Deep links: coachforall://?booking=CFA-12345 opens that booking (after sign-in if needed);
   * ?skill=pottery opens that skill. Anything else lands where the app would anyway. */
  function follow(url: string, id: string | undefined) {
    // The email sign-in link (D100): sign in from it, then sign-in shows "verified" (or why the link failed).
    if (isEmailLink(url)) {
      setHistory((h) => (h[h.length - 1] === 'signin' ? h : [...h, 'signin']));
      void sessionFromUrl(url)
        .then((linkedId) => {
          if (linkedId) track('signed_in', { method: 'email' });
          setLinked(linkedId ? { id: linkedId } : { error: 'That link didn’t sign you in. Send a new one.' });
        })
        .catch((e: { message?: string }) =>
          setLinked({
            error: /expired|invalid/i.test(e.message ?? '')
              ? 'That link has expired or was already used. Send a new one.'
              : 'That link didn’t sign you in. Send a new one.',
          }),
        );
      return;
    }
    const { booking, ref, skill: k } = Linking.parse(url).queryParams ?? {};
    // ?ref= is how card checkout returns (coachforall://payment-return?ref=…): show that booking.
    const linked = typeof booking === 'string' ? booking : typeof ref === 'string' ? ref : undefined;
    if (linked) {
      target('bookings');
      viewRef(linked);
      setHistory((h) => (id ? onTab(h, 'bookings') : [...onTab(h, 'discover'), 'signin']));
    } else if (typeof k === 'string' && k in catalog) {
      choose(k as Skill);
      setHistory((h) => [...onTab(h, 'discover'), 'detail']);
    }
  }
  const [destination, target] = useState<Gate>('discover');
  const [linked, setLinked] = useState<{ id?: string; error?: string }>();
  const [chat, setChat] = useState<string>();
  const [reference, viewRef] = useState<string>();
  const [account, setAccount] = useState<string>();
  const signedIn = useRef<string>(undefined),
    showing = useRef<Screen>('welcome');
  useEffect(() => {
    signedIn.current = account;
    showing.current = screen;
  });
  /** A tapped notification: a message opens its chat, a session reminder (id = booking ref) its booking. */
  function tapped(r: Notifications.NotificationResponse | null) {
    if (!r || !signedIn.current) return;
    const { identifier, content } = r.notification.request;
    const thread = content.data?.threadId;
    if (typeof thread === 'string') {
      setChat(thread);
      setHistory((h) => [...onTab(h, 'messages'), 'chat']);
    } else if (/^CFA-\d{5}$/.test(identifier)) {
      viewRef(identifier);
      setHistory((h) => onTab(h, 'bookings'));
    }
  }
  const [expired, expire] = useState(false);
  const [profile, setProfile] = useState<Profile>(empty),
    [draft, setDraft] = useState(empty);
  const [editing, edit] = useState(false);
  const [shelf, setShelf] = useState({ saved: false, fresh: 0 });
  const [guest, setGuest] = useState(false);
  const [ready, setReady] = useState(false),
    [skill, choose] = useState<Skill>('pottery');
  const [selected, select] = useState<Offer>();
  const [tutorIndex, setTutor] = useState(0);
  const offers = useOffers();
  useEffect(() => {
    let active = true;
    async function load() {
      const { data } = await supabase.auth.getSession();
      const id = data.session?.user.id;
      const [p, seen, link, response] = await Promise.all([
        restore(id),
        AsyncStorage.getItem(seenKey),
        Linking.getInitialURL().catch(() => null),
        Notifications.getLastNotificationResponseAsync().catch(() => null),
      ]);
      if (active) {
        setProfile(p);
        setAccount(id);
        signedIn.current = id;
        // Returning learners skip the welcome and land on Explore.
        if (id || seen || p.interests.length || p.saved.length) setHistory(['discover']);
        if (link) follow(link, id);
        tapped(response);
      }
    }
    void load()
      .catch(() => console.warn('Could not load learning profile'))
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    if (!ready) return;
    track('screen', { screen });
    if (screen !== 'welcome') void AsyncStorage.setItem(seenKey, '1').catch(() => {});
  }, [ready, screen]);
  const back = () => {
    if (history.length < 2) return false;
    if (history[history.length - 2] === 'welcome') setGuest(false);
    if (screen === 'signin') {
      expire(false);
      setLinked(undefined);
    }
    setHistory((h) => h.slice(0, -1));
    return true;
  };
  setRootBack(back);
  useEffect(() => {
    const h = BackHandler.addEventListener('hardwareBackPress', goBack);
    const l = Linking.addEventListener('url', ({ url }) => follow(url, signedIn.current));
    const n = Notifications.addNotificationResponseReceivedListener(tapped);
    return () => {
      h.remove();
      l.remove();
      n.remove();
    };
  }, []);
  // iOS: a swipe from the left edge goes back, as in any native stack. Explore's carousel is out of reach:
  // the tab roots don't take it.
  const [swipe] = useState(() =>
    PanResponder.create({
      onMoveShouldSetPanResponderCapture: (_, g) => g.x0 < 24 && g.dx > 12 && Math.abs(g.dy) < g.dx / 2,
      onPanResponderRelease: (_, g) => {
        if (g.dx > 70 || g.vx > 0.5) goBack();
      },
    }),
  );
  // A session that ends by itself (refresh failed, signed out elsewhere) asks to sign in again over the
  // same screen, then returns there.
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event !== 'SIGNED_OUT' || !signedIn.current) return;
      setTimeout(() => {
        if (!signedIn.current) return;
        signedIn.current = undefined;
        setAccount(undefined);
        const top = showing.current;
        // Settings works signed out: it just shows the guest version.
        if (top !== 'bookings' && top !== 'messages' && top !== 'chat') return;
        target(top === 'chat' ? 'messages' : top);
        expire(true);
        setHistory((h) => [...h, 'signin']);
      });
    });
    return () => data.subscription.unsubscribe();
  }, []);
  // Signed in: reminders follow the bookings, and messages arrive live with a phone notification.
  useReminderSync();
  const threads = useThreads(account).data;
  const unread = threads?.reduce((n, th) => n + th.unread, 0) ?? 0;
  const names = useRef<Record<string, string>>({});
  useEffect(() => {
    names.current = Object.fromEntries((threads ?? []).map((th) => [th.id, th.other_name ?? '']));
  });
  useChatRealtime(account, (m) => {
    void notifyMessage(names.current[m.thread_id] || 'New message', m.body, m.thread_id, () => {}).catch(
      () => {},
    );
  });
  async function message(instructor: string) {
    setChat(await startThread(instructor));
    go('chat');
  }
  const update = (p: Profile, id = account) => {
    setProfile(p);
    void persist(p, id).catch(() => console.warn('Could not save learning profile'));
  };
  const save = (k: Skill) => {
    const changed = { ...profile, saved: toggle(profile.saved, k) };
    if (!guest) return update(changed);
    setProfile(changed);
    void persist({ ...profile, saved: changed.saved }, account).catch(() =>
      console.warn('Could not save sessions'),
    );
  };
  const generation = useRef(0);
  const login = (id: string) => {
    const current = ++generation.current;
    setAccount(id);
    setGuest(false);
    void restore(id)
      .catch(() => empty)
      .then((old) => {
        if (current !== generation.current) return;
        // What was just picked joins what the account already had (D100), never replaces it.
        update(
          {
            ...profile,
            interests: [...new Set([...old.interests, ...profile.interests])],
            levels: { ...old.levels, ...profile.levels },
            format: profile.interests.length ? profile.format : old.format,
            saved: [...new Set([...old.saved, ...profile.saved])],
          },
          id,
        );
      });
  };
  function arrive(to: Gate) {
    if (to === 'settings') setHistory((h) => [...h.filter((x) => x !== 'signin'), 'settings']);
    else tab(to);
    setLinked(undefined);
  }
  function access(to: Gate, ref?: string) {
    target(to);
    viewRef(ref);
    if (account) arrive(to);
    else go('signin');
  }
  const browse = () => {
    setGuest(!account);
    setHistory((h) => (h[0] === 'welcome' ? ['welcome', 'discover'] : onTab(h, 'discover')));
  };
  const open = (k: Skill) => {
    choose(k);
    go('detail');
  };
  // One dock for every tab, mounted once: rebuilding its icons on each screen left them blank on iOS.
  // A tab screen places <DockSlot/> where the dock goes; the real one below shows while a slot is mounted.
  const [dockAt, setDockAt] = useState<number | null>(null);
  const dock = (active: number) => <DockSlot at={active} show={setDockAt} />;
  const theDock = (
    <Dock
      active={dockAt ?? 0}
      unread={unread}
      pick={(i) => {
        if (i === 2) return access('bookings');
        if (i === 3) return access('messages');
        if (i === 4) return tab('profile');
        // Re-tapping the open list starts it fresh (top, no search or filter); switching between Explore and
        // Saved, or coming back from another tab, keeps each list where it was.
        setShelf((s) => ({
          saved: i === 1,
          fresh: screen === 'discover' && s.saved === (i === 1) ? s.fresh + 1 : s.fresh,
        }));
        tab('discover');
      }}
    />
  );
  const start = (isEdit: boolean) => {
    edit(isEdit);
    setDraft(isEdit && guest ? { ...empty, saved: profile.saved } : profile);
    go('interests');
  };
  const visible = guest ? { ...empty, saved: profile.saved } : profile;
  const shared = { p: visible, offers: offers.data ?? {}, save };
  if (!ready) return null;
  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: white, alignItems: 'center' }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar style={screen === 'welcome' ? 'light' : 'dark'} />
      <View
        {...(screen === 'discover' || screen === 'welcome' ? {} : swipe.panHandlers)}
        style={{
          flex: 1,
          width: w * 100,
          paddingTop: screen === 'welcome' ? 0 : Math.max(10, top),
          paddingBottom: screen === 'welcome' ? 0 : bottom,
        }}
      >
        {/* Explore stays mounted behind every other screen, so scroll, search and filters survive. */}
        {/* Explore and Saved are two lists, both kept mounted, so switching tabs never rebuilds their photos
            (a rebuilt list showed blank pictures popping in, where the other tabs fade in whole). The hidden one is
            invisible rather than display:none, which on the New Architecture would rebuild its native views too. */}
        {history.includes('discover') &&
          ([false, true] as const).map((savedList) => {
            const shown = screen === 'discover' && shelf.saved === savedList;
            return (
              <View
                key={String(savedList)}
                pointerEvents={shown ? 'auto' : 'none'}
                accessibilityElementsHidden={!shown}
                importantForAccessibility={shown ? 'auto' : 'no-hide-descendants'}
                style={shown ? { flex: 1 } : [StyleSheet.absoluteFill, { opacity: 0 }]}
              >
                <Appear reduced={reduceMotion} replay={shown && shelf.fresh}>
                  <Discover
                    visible={shown}
                    reset={shelf.fresh}
                    {...shared}
                    open={open}
                    saved={savedList}
                    explore={() => setShelf((s) => ({ saved: false, fresh: s.fresh + 1 }))}
                    dock={dock(Number(savedList))}
                    banner={account && <NextUp userId={account} open={(ref) => access('bookings', ref)} />}
                  />
                </Appear>
              </View>
            );
          })}
        {screen !== 'discover' && (
          <Appear key={screen} reduced={reduceMotion}>
            {screen === 'signin' ? (
              <SignIn
                linked={linked}
                note={
                  expired
                    ? 'Your session ended. Sign in again to carry on where you were.'
                    : destination === 'profile'
                      ? 'Sign up or sign in to keep your interests. If you already have an account, we add them to it.'
                      : undefined
                }
                back={back}
                login={(id) => {
                  login(id);
                  // After an expired session the screen is still underneath: just lift sign-in off it.
                  if (history[history.length - 2] === destination) setHistory((h) => h.slice(0, -1));
                  else arrive(destination);
                  expire(false);
                }}
              />
            ) : screen === 'settings' ? (
              <Settings
                signIn={() => access('settings')}
                back={back}
                bookings={() => access('bookings')}
                logout={() => {
                  generation.current++;
                  signedIn.current = undefined;
                  setAccount(undefined);
                  setProfile(empty);
                  setDraft(empty);
                  setGuest(false);
                  edit(false);
                  viewRef(undefined);
                  setShelf((s) => ({ saved: false, fresh: s.fresh + 1 }));
                  setHistory(['welcome']);
                }}
              />
            ) : screen === 'bookings' ? (
              <MyBookings
                key={reference}
                userId={account!}
                initialRef={reference}
                back={back}
                again={open}
                chat={message}
                dock={dock(2)}
              />
            ) : screen === 'messages' ? (
              <Inbox
                userId={account!}
                open={(id) => {
                  setChat(id);
                  go('chat');
                }}
                dock={dock(3)}
              />
            ) : screen === 'chat' ? (
              <Chat
                key={chat}
                userId={account!}
                threadId={chat!}
                back={back}
                booking={(ref) => access('bookings', ref)}
              />
            ) : screen === 'welcome' ? (
              <Welcome
                signedIn={!!account}
                access={() => access(account ? 'bookings' : 'discover')}
                start={() => start(false)}
                browse={browse}
                top={top}
                bottom={bottom}
              />
            ) : screen === 'profile' ? (
              <LearningProfile
                bookings={() => access('bookings')}
                settings={() => go('settings')}
                p={visible}
                edit={() => start(true)}
                dock={dock(4)}
                matches={() => tab('discover')}
              />
            ) : screen === 'detail' ? (
              <Detail
                {...shared}
                k={skill}
                back={back}
                choose={(o, i) => {
                  setTutor(i ?? 0);
                  select(o);
                  go('booking');
                }}
              />
            ) : screen === 'booking' ? (
              <Booking
                k={skill}
                p={visible}
                tutorIndex={tutorIndex}
                offer={
                  selected
                    ? offers.data?.[skill]?.find((o) => o.id === selected.id)
                    : offers.data?.[skill]?.[tutorIndex]
                }
                back={back}
                loading={offers.isLoading}
                failed={offers.isError}
                retry={() => void offers.refetch()}
                done={() => {
                  void offers.refetch();
                  tab('discover');
                }}
                login={login}
                manage={(ref) => access('bookings', ref)}
              />
            ) : (
              <Setup
                step={screen}
                p={draft}
                set={setDraft}
                editing={editing}
                back={back}
                next={go}
                browse={browse}
                reduced={reduceMotion}
                bottom={bottom}
                save={(p) => {
                  setGuest(false);
                  update(p);
                  setDraft(p);
                  edit(false);
                  // A first setup ends at sign-up (D100): an existing account gets these interests added,
                  // a new number or email gets a new account; either way the learning profile comes next.
                  if (account || editing) return tab('profile');
                  target('profile');
                  go('signin');
                }}
              />
            )}
          </Appear>
        )}
        {/* Never unmounted, only made invisible: on the New Architecture display:none removes the native views, and
            rebuilt or recycled image views are what left the dock icons blank (RN #58667; D98). */}
        <View
          pointerEvents={dockAt === null ? 'none' : 'auto'}
          accessibilityElementsHidden={dockAt === null}
          importantForAccessibility={dockAt === null ? 'no-hide-descendants' : 'auto'}
          style={
            dockAt === null ? { position: 'absolute', left: 0, right: 0, bottom: 0, opacity: 0 } : undefined
          }
        >
          {theDock}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

/** Marks where a tab screen wants the dock; the shared dock shows while this is mounted. */
function DockSlot({ at, show }: { at: number; show: (at: number | null) => void }) {
  useLayoutEffect(() => {
    show(at);
    return () => show(null);
  }, [at, show]);
  return null;
}
