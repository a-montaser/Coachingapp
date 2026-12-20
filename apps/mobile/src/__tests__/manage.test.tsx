import { fireEvent, render, screen } from '@testing-library/react-native';
import { MyBookings } from '@/walkthrough/MyBookings';
import { cancelBooking, rescheduleBooking, runCheckout } from '@/data/checkout';
import { Settings, SignIn } from '@/walkthrough/Account';
import { saveFirstName, signOut } from '@/data/auth';
import { found, when } from '@/walkthrough/model';
import { rateBooking } from '@/data/ratings';
import { deleteMyAccount } from '@/data/privacy';

jest.mock('@/data/privacy', () => ({
  exportMyData: jest.fn(async () => ({ bookings: [] })),
  deleteMyAccount: jest.fn(async () => {
    throw new Error('has_upcoming');
  }),
}));

const mockBooking = {
  ref: 'REF123',
  id: 'b',
  slot_id: 'one',
  offering_id: 'pottery',
  title: 'Wheel throwing',
  discipline_en: 'Pottery',
  instructor_name: 'Yasmine',
  instructor_id: 'yasmine',
  venue_name: 'Clay Room',
  starts_at: '2032-04-10T09:00:00Z',
  ends_at: '2032-04-10T11:00:00Z',
  refundable_until: '2032-04-09T09:00:00Z',
  seats: 2,
  method: 'card',
  display_status: 'confirmed',
  total_egp: 1300,
  credit_egp: 100,
  discipline_id: 'pottery',
  type: 'workshop',
};
const mockNext = { id: 'two', starts_at: '2032-04-11T09:00:00Z' };
const mockRows = [mockBooking];
const mockRefresh = jest.fn(async () => ({ data: mockRows }));
jest.mock('@/data/auth', () => ({
  formatEgMobile: jest.requireActual('@/data/auth').formatEgMobile,
  isValidEgMobile: jest.requireActual('@/data/auth').isValidEgMobile,
  isValidEmail: jest.requireActual('@/data/auth').isValidEmail,
  sendEmailLink: jest.fn(async () => ({ error: null })),
  useSession: () => ({ session: { user: { id: 'learner', phone: '201000000000' } } }),
  useProfile: () => ({ data: { first_name: 'Omar' } }),
  signOut: jest.fn(async () => ({ error: null })),
  sendCode: jest.fn(async () => ({ error: null })),
  verifyCode: jest.fn(async () => ({ data: { session: { user: { id: 'new-learner' } } }, error: null })),
  firstNameOf: jest.fn(async () => null),
  saveFirstName: jest.fn(async () => {}),
  authErrorKey: () => 'auth.genericError',
}));
jest.mock('@/data/bookings', () => ({
  ...jest.requireActual('@/data/bookings'),
  useMyBookings: () => ({ data: mockRows, refetch: mockRefresh }),
}));
jest.mock('@/walkthrough/model', () => ({
  ...jest.requireActual('@/walkthrough/model'),
  useTimes: () => ({ data: [mockNext] }),
}));
jest.mock('@/data/ratings', () => ({
  ...jest.requireActual('@/data/ratings'),
  useMyRatings: () => ({ data: new Map(), refetch: jest.fn() }),
  rateBooking: jest.fn(),
}));
jest.mock('@/data/checkout', () => ({
  useCredit: () => ({ data: 650 }),
  useCreditHistory: () => ({
    isSuccess: true,
    data: [
      {
        kind: 'grant',
        source: 'refund',
        ref: 'REF123',
        amount_egp: 650,
        at: '2032-04-01T09:00:00Z',
        expires_at: null,
      },
    ],
  }),
  cancelBooking: jest.fn(),
  rescheduleBooking: jest.fn(),
  runCheckout: jest.fn(async () => {
    mockRows[0] = mockBooking;
    return 'done';
  }),
}));
const tap = async (label: string) => fireEvent.press(await screen.findByText(label));
async function details() {
  await render(
    <MyBookings
      userId="learner"
      back={jest.fn()}
      again={jest.fn()}
      chat={jest.fn(async () => {})}
      dock={null}
    />,
  );
  await tap('Wheel throwing');
}
test('a cancellation shows credit and requires explicit confirmation', async () => {
  await details();
  await tap('Cancel booking');
  expect(screen.getByText(/EGP 1300 back/)).toBeTruthy();
  await tap('Keep booking');
  expect(cancelBooking).not.toHaveBeenCalled();
  await tap('Cancel booking');
  await tap('Schedule change');
  await fireEvent.press(screen.getByRole('button', { name: 'Cancel booking' }));
  expect(cancelBooking).toHaveBeenCalledWith('REF123', 'Schedule change', false);
});
test('rescheduling uses the current reservation and selected slot', async () => {
  await details();
  await tap('Reschedule');
  fireEvent.press(await screen.findByLabelText(when(mockNext).day + ', ' + when(mockNext).time));
  await tap('Confirm new time');
  expect(rescheduleBooking).toHaveBeenCalledWith('REF123', 'two');
});
test('payment uses the existing reference and subtracts previously applied credit', async () => {
  mockRows[0] = { ...mockBooking, display_status: 'payment_due' };
  await details();
  await tap('Pay EGP 1200');
  expect(runCheckout).toHaveBeenCalledWith('REF123');
  expect(await screen.findByText('Payment confirmed')).toBeTruthy();
});
test('account shows the phone number and waits for sign-out confirmation', async () => {
  const logout = jest.fn();
  await render(<Settings logout={logout} bookings={jest.fn()} back={jest.fn()} signIn={jest.fn()} />);
  expect(screen.getByText('+20 100 000 0000')).toBeTruthy();
  // App credit opens its history (the archived settings journey).
  await fireEvent.press(screen.getByLabelText('App credit, EGP 650'));
  expect(screen.getByText('Refund for REF123')).toBeTruthy();
  expect(screen.getByText('Never expires')).toBeTruthy();
  await fireEvent.press(screen.getByLabelText('Go back'));
  await tap('Sign out');
  await tap('Stay signed in');
  expect(signOut).not.toHaveBeenCalled();
  await tap('Sign out');
  await tap('Sign out');
  expect(logout).toHaveBeenCalled();
});
test('an upcoming booking offers directions and the calendar, with cancel apart from reschedule', async () => {
  mockRows[0] = mockBooking;
  await details();
  expect(screen.getByText('Get directions')).toBeTruthy();
  expect(screen.getByText('Add to calendar')).toBeTruthy();
  expect(screen.queryByText('Book again')).toBeNull();
});
test('a finished session can be rated once and booked again', async () => {
  mockRows[0] = {
    ...mockBooking,
    display_status: 'completed',
    starts_at: '2020-04-10T09:00:00Z',
    ends_at: '2020-04-10T11:00:00Z',
  };
  const again = jest.fn(),
    chat = jest.fn(async () => {});
  await render(<MyBookings userId="learner" back={jest.fn()} again={again} chat={chat} dock={null} />);
  await tap('Past');
  await tap('Wheel throwing');
  expect(screen.queryByText('Get directions')).toBeNull();
  await tap('Message ' + mockBooking.instructor_name.split(' ')[0]);
  expect(chat).toHaveBeenCalledWith(mockBooking.instructor_id);
  await fireEvent.press(screen.getByLabelText('Rate 5 out of 5'));
  expect(rateBooking).toHaveBeenCalledWith('REF123', 5, '');
  expect(await screen.findByText('Thanks for rating')).toBeTruthy();
  await tap('Book again');
  expect(again).toHaveBeenCalledWith('pottery');
  mockRows[0] = mockBooking;
});
test('search forgives typos, plurals and common synonyms', () => {
  expect(found('guitars', ['Guitar'])).toBe(true);
  expect(found('guitr', ['Guitar'])).toBe(true);
  expect(found('photo', ['Photography'])).toBe(true);
  expect(found('drawing', ['Sketch'])).toBe(true);
  expect(found('zamalek pottery', ['Pottery wheel', 'Zamalek'])).toBe(true);
  expect(found('piano', ['Guitar'])).toBe(false);
});
test('deleting the account is confirmed on its own page and waits for upcoming sessions', async () => {
  const logout = jest.fn();
  await render(<Settings logout={logout} bookings={jest.fn()} back={jest.fn()} signIn={jest.fn()} />);
  await tap('Delete account');
  expect(screen.getByText('Delete your account?')).toBeTruthy();
  expect(screen.getByText(/EGP 650 of app credit will be lost/)).toBeTruthy();
  await tap('Keep my account');
  expect(deleteMyAccount).not.toHaveBeenCalled();
  await tap('Delete account');
  await tap('Delete my account');
  expect(await screen.findByText(/Cancel it in My bookings first/)).toBeTruthy();
  expect(logout).not.toHaveBeenCalled();
  (deleteMyAccount as jest.Mock).mockResolvedValueOnce(undefined);
  await tap('Delete my account');
  expect(logout).toHaveBeenCalled();
});

test('Google sign-in is look-only for now and says so instead of failing', async () => {
  const login = jest.fn();
  await render(<SignIn login={login} back={jest.fn()} />);
  await fireEvent.press(screen.getByLabelText('Continue with Google'));
  expect(screen.getByText('Google sign-in is coming soon. Use your phone number for now.')).toBeTruthy();
  expect(login).not.toHaveBeenCalled();
});

test('a first sign-in asks for a first name before carrying on', async () => {
  const login = jest.fn();
  await render(<SignIn login={login} back={jest.fn()} />);
  await fireEvent.changeText(screen.getByLabelText('Phone number'), '1002345678');
  await fireEvent.press(screen.getByText('Send code'));
  await fireEvent.changeText(await screen.findByPlaceholderText('6-digit code'), '111111');
  await fireEvent.changeText(await screen.findByLabelText('First name'), 'Omar ');
  await fireEvent.press(screen.getByText('Continue'));
  expect(saveFirstName).toHaveBeenCalledWith('new-learner', 'Omar ');
  expect(login).toHaveBeenCalledWith('new-learner');
});

test('email sign-in sends a link, and the opened link shows the verified page before carrying on (D100)', async () => {
  const login = jest.fn();
  const { sendEmailLink } = jest.requireMock('@/data/auth');
  const view = await render(<SignIn login={login} back={jest.fn()} />);
  await fireEvent.press(screen.getByLabelText('Continue with email'));
  expect(screen.getByText('Enter your email')).toBeDisabled();
  await fireEvent.changeText(screen.getByLabelText('Email'), ' Omar@Example.com ');
  await fireEvent.press(screen.getByText('Send sign-in link'));
  expect(sendEmailLink).toHaveBeenCalledWith(' Omar@Example.com ');
  expect(screen.getByText('Check your email')).toBeTruthy();
  // A spent link says so and offers a new one.
  await view.rerender(<SignIn login={login} back={jest.fn()} linked={{ error: 'That link has expired.' }} />);
  expect(screen.getByText('That link has expired.')).toBeTruthy();
  expect(screen.getByText('Check your email')).toBeTruthy();
  await view.rerender(<SignIn login={login} back={jest.fn()} linked={{ id: 'new-learner' }} />);
  expect(screen.getByText('Your email is verified')).toBeTruthy();
  expect(screen.getByLabelText('Verified')).toBeTruthy();
  await fireEvent.press(screen.getByText('Continue'));
  // No first name yet: asked once, as with a phone sign-in.
  expect(await screen.findByLabelText('First name')).toBeTruthy();
  await fireEvent.press(screen.getByText('Skip for now'));
  expect(login).toHaveBeenCalledWith('new-learner');
});
