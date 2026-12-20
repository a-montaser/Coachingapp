import { isEmailLink, isValidEmail, sessionFromUrl } from '@/data/auth';

const mockSetSession = jest.fn(async (_: unknown) => ({ data: { user: { id: 'u1' } }, error: null }));
const mockExchange = jest.fn(async (_: unknown) => ({ data: { user: { id: 'u2' } }, error: null }));
jest.mock('@/data/supabase', () => ({
  supabase: {
    // Called lazily: jest.mock is hoisted above the consts.
    auth: {
      setSession: (a: unknown) => mockSetSession(a),
      exchangeCodeForSession: (c: unknown) => mockExchange(c),
    },
  },
}));
jest.mock('expo-apple-authentication', () => ({}));
jest.mock('expo-web-browser', () => ({}));

test('only the /verified link counts as the email sign-in link', () => {
  expect(isEmailLink('exp://192.168.1.5:8081/--/verified#access_token=a')).toBe(true);
  expect(isEmailLink('coachforall://verified?code=x')).toBe(true);
  expect(isEmailLink('coachforall://?booking=CFA-12345')).toBe(false);
  expect(isEmailLink('exp://192.168.1.5:8081')).toBe(false);
  expect(isValidEmail(' omar@example.com ')).toBe(true);
  expect(isValidEmail('omar@example')).toBe(false);
});

test('the link signs in from tokens or a code, and reports a spent link', async () => {
  await expect(
    sessionFromUrl('exp://h/--/verified#access_token=a&refresh_token=r&type=magiclink'),
  ).resolves.toBe('u1');
  expect(mockSetSession).toHaveBeenCalledWith({ access_token: 'a', refresh_token: 'r' });
  await expect(sessionFromUrl('coachforall://verified?code=c1')).resolves.toBe('u2');
  expect(mockExchange).toHaveBeenCalledWith('c1');
  await expect(
    sessionFromUrl(
      'exp://h/--/verified#error=access_denied&error_description=Email+link+is+invalid+or+has+expired',
    ),
  ).rejects.toThrow('Email link is invalid or has expired');
  await expect(sessionFromUrl('exp://h/--/verified')).resolves.toBeNull();
});
