import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ScrollView, View, type ScrollViewInstance } from 'react-native';
import {
  markRead,
  receipt,
  useMessages,
  useOpenThread,
  useSend,
  useThreads,
  useTyping,
  type Thread,
} from '@/data/chat';
import { askReminderPermission } from '@/data/reminders';
import { track } from '@/data/analytics';
import { when, stamp } from './model';
import {
  Bar,
  Body,
  Copy,
  Field,
  Icon,
  Sub,
  Tap,
  Title,
  blue,
  center,
  circle,
  muted,
  navy,
  pad,
  row,
  w,
  white,
} from './ui';

const MAX = 2000; // the messages.body check
const first = (name: string | null) => (name ?? '').split(' ')[0] || 'them';
const initials = (name: string | null) =>
  (name ?? '?')
    .split(' ')
    .map((x) => x[0])
    .join('')
    .slice(0, 2);
// Today shows the clock, anything older the day.
function short(iso: string) {
  const at = when({ starts_at: iso }),
    today = when({ starts_at: new Date().toISOString() });
  return at.day === today.day ? at.time : at.day;
}

function Avatar({ name, size = 13 }: { name: string | null; size?: number }) {
  return (
    <View style={{ ...circle(size), backgroundColor: navy }}>
      <Copy bold size={size * 0.32} color={white}>
        {initials(name)}
      </Copy>
    </View>
  );
}

/** What the thread is about: the next session together, else the last one. */
function about(th: Thread) {
  if (th.next_starts_at && th.next_discipline_en)
    return th.next_discipline_en + ' · ' + stamp(th.next_starts_at);
  if (th.last_session_at && th.last_discipline_en)
    return th.last_discipline_en + ' · last session ' + when({ starts_at: th.last_session_at }).day;
  return null;
}

/** The Messages tab: one row per instructor (or learner, for an instructor), latest first. */
export function Inbox({
  userId,
  open,
  dock,
}: {
  userId: string;
  open: (threadId: string) => void;
  dock: ReactNode;
}) {
  const threads = useThreads(userId);
  const list = threads.data ?? [];
  return (
    <>
      <Bar label="Messages" />
      <Body>
        <Title>Your conversations</Title>
        {threads.isError ? (
          <Sub>Messages could not load. Check your connection and try again.</Sub>
        ) : (
          !threads.isLoading &&
          !list.length && (
            <Sub>
              No messages yet. Open a booking and tap Message to ask your instructor anything: where to meet,
              what to bring, or that you are running late.
            </Sub>
          )
        )}
        {list.map((th) => {
          const context = about(th);
          return (
            <Tap
              key={th.id}
              label={(th.other_name ?? 'Chat') + (th.unread ? ', ' + th.unread + ' unread' : '')}
              on={() => open(th.id)}
              style={{
                ...row,
                minHeight: 72,
                paddingVertical: 3 * w,
                borderBottomWidth: 1,
                borderColor: navy + '1f',
              }}
            >
              <Avatar name={th.other_name} />
              <View style={{ flex: 1 }}>
                <View style={{ ...row, justifyContent: 'space-between' }}>
                  <Copy bold size={4.4} lines={1} style={{ flexShrink: 1 }}>
                    {th.other_name ?? 'Chat'}
                  </Copy>
                  {!!(th.last_at ?? th.created_at) && (
                    <Copy size={3.4}>{short(th.last_at ?? th.created_at)}</Copy>
                  )}
                </View>
                {!!context && (
                  <Copy size={3.5} lines={1}>
                    {context}
                  </Copy>
                )}
                <View style={{ ...row, justifyContent: 'space-between' }}>
                  <Copy size={3.8} bold={th.unread > 0} lines={1} style={{ flexShrink: 1 }}>
                    {th.last_body ?? 'Say hello'}
                  </Copy>
                  {th.unread > 0 && (
                    <View style={{ ...circle(5.4), backgroundColor: blue }}>
                      <Copy bold size={3} color={white}>
                        {th.unread > 9 ? '9+' : th.unread}
                      </Copy>
                    </View>
                  )}
                </View>
              </View>
            </Tap>
          );
        })}
      </Body>
      {dock}
    </>
  );
}

/** One conversation: bubbles, Delivered / Read under my last one, typing, retry, and the composer. */
export function Chat({
  userId,
  threadId,
  back,
  booking,
}: {
  userId: string;
  threadId: string;
  back: () => void;
  /** Open a booking from the "next session" line. */
  booking: (ref: string) => void;
}) {
  const qc = useQueryClient();
  const thread = useThreads(userId).data?.find((th) => th.id === threadId);
  const messages = useMessages(threadId);
  const send = useSend(threadId, userId);
  const typing = useTyping(threadId, userId);
  const [draft, setDraft] = useState('');
  const scroll = useRef<ScrollViewInstance>(null);
  const list = messages.data ?? [];
  const count = list.length;
  const lastFromThem = count > 0 && list[count - 1]!.sender_id !== userId;
  const name = thread?.other_name ?? '';
  const tick = receipt(list, userId, thread?.other_read_at ?? null);

  // New messages notify with the same permission as reminders; asked once, here or at the first booking.
  useEffect(() => {
    void askReminderPermission().catch(() => {});
  }, []);
  // On screen: this chat's messages don't raise a notification.
  useEffect(() => {
    useOpenThread.setState({ id: threadId });
    return () => useOpenThread.setState({ id: null });
  }, [threadId]);
  const { clear } = typing;
  useEffect(() => {
    if (lastFromThem) clear();
  }, [count, lastFromThem, clear]);
  // Opening the chat, and each message arriving while it is open, clears the unread count.
  useEffect(() => {
    markRead(threadId, userId)
      .then(() => qc.invalidateQueries({ queryKey: ['threads'] }))
      .catch(() => {}); // the count just stays until the next open
  }, [threadId, userId, count, qc]);

  const submit = () => {
    if (!draft.trim()) return;
    void send(draft);
    track('message_sent');
    setDraft('');
  };

  return (
    <>
      <Bar label={name || 'Chat'} back={back} />
      {thread?.i_am_learner && thread.next_ref && thread.next_starts_at && (
        <Tap
          label="View your next session"
          on={() => booking(thread.next_ref!)}
          style={{
            ...row,
            marginHorizontal: pad,
            marginBottom: 2 * w,
            padding: 3 * w,
            borderRadius: 5.5 * w,
            backgroundColor: navy,
          }}
        >
          <View style={{ ...circle(9), backgroundColor: blue }}>
            <Icon name="calendar" size={4.6 * w} color={white} />
          </View>
          <Copy size={3.7} bold color={white} style={{ flex: 1 }}>
            Next: {stamp(thread.next_starts_at)}
            {thread.next_venue ? ' · ' + thread.next_venue : ''}
          </Copy>
          <Icon name="next" size={5 * w} color={white} />
        </Tap>
      )}
      <ScrollView
        ref={scroll}
        style={{ flex: 1 }}
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: false })}
        contentContainerStyle={{ paddingHorizontal: pad, paddingVertical: 2 * w, gap: 2 * w }}
      >
        {messages.isError && <Sub>Messages could not load. Check your connection and try again.</Sub>}
        {!messages.isLoading && !messages.isError && !count && (
          <Sub>Say hello to {first(name)}. Ask about the session, what to bring, or where to meet.</Sub>
        )}
        {list.map((m, i) => {
          const mine = m.sender_id === userId;
          const at = when({ starts_at: m.created_at });
          const newDay = i === 0 || when({ starts_at: list[i - 1]!.created_at }).day !== at.day;
          return (
            <View key={m.id}>
              {newDay && (
                <Copy size={3.3} style={{ textAlign: 'center', marginVertical: 2 * w }}>
                  {at.day}
                </Copy>
              )}
              <View
                accessible
                accessibilityLabel={(mine ? 'You' : first(name)) + ', ' + at.time + ': ' + m.body}
                style={{
                  alignSelf: mine ? 'flex-end' : 'flex-start',
                  maxWidth: '80%',
                  paddingHorizontal: 4 * w,
                  paddingVertical: 2.6 * w,
                  borderRadius: 5 * w,
                  borderBottomRightRadius: mine ? 1.5 * w : 5 * w,
                  borderBottomLeftRadius: mine ? 5 * w : 1.5 * w,
                  backgroundColor: mine ? navy : white,
                  borderWidth: mine ? 0 : 1,
                  borderColor: navy,
                  opacity: m.status === 'sending' ? 0.6 : 1,
                }}
              >
                <Copy size={4} color={mine ? white : navy}>
                  {m.body}
                </Copy>
                <Copy size={3} color={mine ? white : navy} style={{ alignSelf: 'flex-end', marginTop: w }}>
                  {at.time}
                </Copy>
              </View>
              {m.status === 'failed' && (
                <Tap
                  label="Not sent. Tap to try again"
                  on={() => void send(m.body, m.id, m.reply_to)}
                  style={{ alignSelf: 'flex-end', minHeight: 44, justifyContent: 'center' }}
                >
                  <Copy bold size={3.4}>
                    Not sent · Tap to try again
                  </Copy>
                </Tap>
              )}
              {tick?.id === m.id && (
                <Copy size={3.2} style={{ alignSelf: 'flex-end', marginTop: w }}>
                  {tick.read ? 'Read' : 'Delivered'}
                </Copy>
              )}
            </View>
          );
        })}
        {typing.typing && <Copy size={3.4}>{first(name)} is typing…</Copy>}
      </ScrollView>
      <View style={{ paddingHorizontal: pad, paddingBottom: 2 * w }}>
        <Field
          value={draft}
          onChangeText={(text) => {
            setDraft(text);
            if (text.trim()) typing.ping();
          }}
          placeholder={'Message ' + first(name)}
          placeholderTextColor={muted}
          accessibilityLabel={'Message ' + first(name)}
          maxLength={MAX}
          returnKeyType="send"
          submitBehavior="submit"
          onSubmitEditing={submit}
          after={
            <Tap
              label="Send"
              disabled={!draft.trim()}
              on={submit}
              style={{ ...circle(9), ...center, minWidth: 44, minHeight: 44 }}
            >
              <Icon name="arrow" size={5.5 * w} />
            </Tap>
          }
        />
      </View>
    </>
  );
}
