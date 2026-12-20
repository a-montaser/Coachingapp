import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Walkthrough from '@/app/index';
import { goBack } from '@/walkthrough/back';
import en from '@/i18n/en.json';

jest.mock('@/data/supabase', () => ({
  supabase: {
    auth: {
      getSession: async () => ({ data: { session: null } }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: jest.fn() } } }),
    },
  },
}));
jest.mock('expo-notifications', () => ({
  getLastNotificationResponseAsync: async () => null,
  addNotificationResponseReceivedListener: () => ({ remove: jest.fn() }),
}));
jest.mock('@/data/reminders', () => ({ useReminderSync: jest.fn(), askReminderPermission: jest.fn() }));
jest.mock('@/data/chat', () => ({
  useThreads: () => ({ data: undefined }),
  useChatRealtime: jest.fn(),
  notifyMessage: jest.fn(),
  startThread: jest.fn(),
}));
jest.mock('@/theme/useA11y', () => ({ useA11y: () => ({ reduceMotion: true }) }));
jest.mock('@/walkthrough/model', () => ({
  ...jest.requireActual('@/walkthrough/model'),
  useOffers: () => ({ data: {} }),
  useTimes: () => ({ data: [] }),
}));
jest.mock('@/data/checkout', () => ({
  useCredit: () => ({ data: 0 }),
  useCreditHistory: () => ({ data: [] }),
}));

test('a guest picks pottery and is asked to sign up to keep it', async () => {
  await render(<Walkthrough />);
  await fireEvent.press(await screen.findByText('Find my next step'));
  await fireEvent.press(screen.getByText('Ceramics'));
  await fireEvent.press(screen.getByText('Pottery wheel'));
  await fireEvent.press(screen.getByText('Done'));
  await fireEvent.press(screen.getByText('Continue'));
  const slider = screen.getByLabelText('Pottery wheel');
  expect(slider).not.toHaveStyle({ opacity: 0.01 });
  await fireEvent(slider, 'valueChange', 2);
  expect(screen.getByText('Intermediate')).toBeTruthy();
  expect(screen.getByText('Trim and glaze a vase')).toBeTruthy();
  await fireEvent(screen.getByLabelText('Pottery wheel'), 'valueChange', 0);
  await fireEvent.press(screen.getByText('Continue'));
  await fireEvent.press(screen.getByText('Group workshops'));
  // A first setup ends at sign-up (D100); back returns to the last step, so it is never a dead end.
  await fireEvent.press(screen.getByText('See my profile'));
  expect(screen.getByText(en.auth.phoneTitle)).toBeTruthy();
  expect(screen.getByText(/we add them to it/)).toBeTruthy();
  expect(screen.getByLabelText('Continue with email')).toBeTruthy();
  await act(() => goBack());
  expect(screen.getByText('See my profile')).toBeTruthy();
});

test('a guest can browse, save a session and reach a schedule without fabricated times', async () => {
  // A first launch: the setup test above already marked the welcome as seen.
  await jest.requireMock('@react-native-async-storage/async-storage').clear();
  await render(<Walkthrough />);
  await fireEvent.press(await screen.findByText('Browse as a guest'));
  await fireEvent.press(screen.getByLabelText('Save Pottery wheel'));
  await fireEvent.press(screen.getByText('Saved'));
  expect(screen.getByText('Saved sessions')).toBeTruthy();
  await fireEvent.press(screen.getByText('Throw your first bowl'));
  await fireEvent.press(screen.getByLabelText('Go back'));
  expect(screen.getByText('Saved sessions')).toBeTruthy();
  for (const label of ['Explore', 'Saved', 'Profile']) expect(screen.getByText(label)).toBeVisible();
  await fireEvent.press(screen.getByText('Throw your first bowl'));
  // Without a hosted offering there is nothing to book, so the detail says so instead of opening an empty schedule.
  expect(screen.getByText('No dates yet')).toBeDisabled();
  expect(screen.queryByText('Choose a time')).toBeNull();
});

test('a returning learner starts on Explore; tabs, back and search behave predictably', async () => {
  const AsyncStorage = jest.requireMock('@react-native-async-storage/async-storage');
  await AsyncStorage.setItem('khatwa.seen', '1');
  await render(
    <QueryClientProvider client={new QueryClient()}>
      <Walkthrough />
    </QueryClientProvider>,
  );
  expect(await screen.findByLabelText('Search sessions')).toBeTruthy();
  expect(screen.queryByText('Find my next step')).toBeNull();
  // Bookings needs an account: sign-in opens over Explore and back returns there.
  await fireEvent.press(screen.getByText('Bookings'));
  expect(screen.getByText(en.auth.phoneTitle)).toBeTruthy();
  await act(() => goBack());
  expect(screen.getByLabelText('Search sessions')).toBeTruthy();
  // A tab root has no back arrow; system back returns to Explore with the search kept.
  await fireEvent.changeText(screen.getByLabelText('Search sessions'), 'guitr');
  expect(screen.getByText('Play your first chords')).toBeTruthy();
  await fireEvent.press(screen.getByText('Profile'));
  expect(screen.getByText('Learning profile')).toBeTruthy();
  expect(screen.queryByLabelText('Go back')).toBeNull();
  // The cog opens Settings; a guest gets a way to sign in, and back returns to the profile.
  await fireEvent.press(screen.getByLabelText('Settings'));
  expect(screen.getByText('Guest')).toBeTruthy();
  expect(screen.getByText('Contact support')).toBeTruthy();
  await act(() => goBack());
  expect(screen.getByText('Learning profile')).toBeTruthy();
  await act(() => goBack());
  expect(screen.getByLabelText('Search sessions')).toHaveProp('value', 'guitr');
  // Explore and Saved are separate kept lists: switching keeps each where it was (no photos rebuilt)...
  await fireEvent.press(screen.getByText('Saved'));
  expect(screen.getByText('Saved sessions')).toBeTruthy();
  await fireEvent.press(screen.getByText('Explore'));
  expect(screen.getByLabelText('Search sessions')).toHaveProp('value', 'guitr');
  // ...and re-tapping the open tab starts it fresh in place.
  await fireEvent.press(screen.getByText('Explore'));
  expect(screen.getByLabelText('Search sessions')).toHaveProp('value', '');
  await AsyncStorage.clear();
});
