import { fireEvent, render, screen } from '@testing-library/react-native';
import { Chat, Inbox } from '@/walkthrough/Messages';

const mockSend = jest.fn(async () => {});
const mockThreads = [
  {
    id: 't1',
    instructor_id: 'yasmine',
    i_am_learner: true,
    other_name: 'Yasmine Fathy',
    reply_label: null,
    last_body: 'See you Saturday',
    last_sender_id: 'yasmine-user',
    last_at: '2032-04-01T09:00:00Z',
    created_at: '2032-04-01T08:00:00Z',
    unread: 2,
    other_read_at: null,
    next_ref: 'CFA-12345',
    next_starts_at: '2032-04-10T09:00:00Z',
    next_ends_at: null,
    next_venue: 'The Clay Room',
    next_discipline_en: 'Pottery',
    last_session_at: null,
    last_discipline_en: null,
  },
];
jest.mock('@/data/chat', () => ({
  ...jest.requireActual('@/data/chat'),
  useThreads: () => ({ data: mockThreads, isLoading: false, isError: false }),
  useMessages: () => ({
    data: [
      { id: 'm1', sender_id: 'yasmine-user', body: 'See you Saturday', created_at: '2032-04-01T09:00:00Z' },
      { id: 'm2', sender_id: 'me', body: 'Great, thanks', created_at: '2032-04-01T09:05:00Z' },
    ],
    isLoading: false,
    isError: false,
  }),
  useSend: () => mockSend,
  useTyping: () => ({ typing: false, ping: jest.fn(), clear: jest.fn() }),
  markRead: jest.fn(async () => {}),
}));
jest.mock('@/data/reminders', () => ({ askReminderPermission: jest.fn(async () => {}) }));
jest.mock('@/data/analytics', () => ({ track: jest.fn() }));
jest.mock('@tanstack/react-query', () => ({
  ...jest.requireActual('@tanstack/react-query'),
  useQueryClient: () => ({ invalidateQueries: jest.fn() }),
}));

test('the inbox lists each instructor with the next session and unread count', async () => {
  const open = jest.fn();
  await render(<Inbox userId="me" open={open} dock={null} />);
  expect(screen.getByText('See you Saturday')).toBeTruthy();
  await fireEvent.press(screen.getByLabelText('Yasmine Fathy, 2 unread'));
  expect(open).toHaveBeenCalledWith('t1');
});

test('a chat shows both sides, marks my last message delivered and sends a new one', async () => {
  const booking = jest.fn();
  await render(<Chat userId="me" threadId="t1" back={jest.fn()} booking={booking} />);
  expect(screen.getByText('Great, thanks')).toBeTruthy();
  expect(screen.getByText('Delivered')).toBeTruthy();
  await fireEvent.press(screen.getByLabelText('View your next session'));
  expect(booking).toHaveBeenCalledWith('CFA-12345');
  await fireEvent.changeText(screen.getByLabelText('Message Yasmine'), 'Running 5 minutes late');
  await fireEvent.press(screen.getByLabelText('Send'));
  expect(mockSend).toHaveBeenCalledWith('Running 5 minutes late');
});
