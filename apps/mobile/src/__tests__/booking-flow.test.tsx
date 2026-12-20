import { fireEvent, render, screen } from '@testing-library/react-native';
import { Booking } from '@/walkthrough/Booking';
import { empty, when, type Offer } from '@/walkthrough/model';
import { placeBooking, runCheckout } from '@/data/checkout';

let mockSession: { user: { id: string } } | null = null;
let mockStatus = 'awaiting_payment';
const mockSlot = { id: 'slot', starts_at: '2030-12-14T09:00:00Z' };
const mockOffer: Offer = {
  id: 'wheel',
  discipline_id: 'pottery',
  title: 'Wheel-throwing taster',
  type: 'workshop',
  duration_min: 120,
  price_egp: 650,
  capacity: 8,
  needs_approval: false,
  included: null,
  level_label: null,
  venue: { area: { name_en: 'Maadi' } },
  instructor: { display_name: 'Yasmine' },
};
jest.mock('@/data/reminders', () => ({ askReminderPermission: jest.fn(async () => {}) }));
jest.mock('@/data/auth', () => ({
  ...jest.requireActual('@/data/auth'),
  useSession: () => ({ session: mockSession }),
  sendCode: async () => ({ error: null }),
  verifyCode: async () => {
    mockSession = { user: { id: 'learner' } };
    return { data: { session: mockSession }, error: null };
  },
}));
jest.mock('@/walkthrough/model', () => ({
  ...jest.requireActual('@/walkthrough/model'),
  useTimes: () => ({ data: [mockSlot], refetch: jest.fn() }),
}));
jest.mock('@/data/supabase', () => ({
  supabase: {
    from: (name: string) => ({
      select: () => ({
        eq: () => ({
          single: async () => ({
            data: name === 'offerings' ? { price_egp: 650, published: true } : { display_status: mockStatus },
          }),
        }),
      }),
    }),
  },
}));
jest.mock('@/data/checkout', () => ({
  useCredit: () => ({ data: 0 }),
  placeBooking: jest.fn(async () => ({
    ref: 'R1',
    status: 'awaiting_payment',
    total_egp: 650,
    credit_egp: 0,
  })),
  runCheckout: jest.fn(async () => 'demo'),
  demoPay: async (_ref: string, outcome: string) => {
    if (outcome === 'paid') mockStatus = 'confirmed';
  },
}));
test('phone verification preserves the slot and a declined demo payment retries the same hold', async () => {
  const login = jest.fn();
  await render(
    <Booking
      k="pottery"
      p={empty}
      offer={mockOffer}
      tutorIndex={0}
      back={jest.fn()}
      done={jest.fn()}
      login={login}
      loading={false}
      failed={false}
      retry={jest.fn()}
    />,
  );
  const tap = async (label: string) => fireEvent.press(await screen.findByText(label));
  fireEvent.press(await screen.findByLabelText(when(mockSlot).day + ', ' + when(mockSlot).time));
  await tap('Review booking');
  await tap('Sign in to book');
  await fireEvent.changeText(screen.getByLabelText('Phone number'), '1009990001');
  await tap('Send code');
  await fireEvent.changeText(await screen.findByPlaceholderText('6-digit code'), '135790');
  await tap('Pay EGP 650');
  expect(login).toHaveBeenCalledWith('learner');
  expect(placeBooking).toHaveBeenCalledWith(
    expect.objectContaining({ slotId: 'slot', seats: 1, method: 'card' }),
  );
  await tap('Fail the payment');
  expect(screen.queryByText(/Booking confirmed/)).toBeNull();
  await tap('Pay EGP 650');
  await screen.findByText('Demo payment');
  await tap('Pay EGP 650');
  expect(await screen.findByText(/Booking confirmed.*R1/)).toBeTruthy();
  expect(placeBooking).toHaveBeenCalledTimes(1);
  expect(runCheckout).toHaveBeenCalledTimes(2);
});
