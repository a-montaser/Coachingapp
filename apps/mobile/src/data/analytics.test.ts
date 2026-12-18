import { setTracking, track, tracking } from './analytics';
import { supabase } from './supabase';

jest.mock('./supabase', () => {
  const insert = jest.fn(async () => ({ error: null }));
  return {
    supabase: {
      auth: { getSession: async () => ({ data: { session: { user: { id: 'u1' } } } }) },
      from: jest.fn(() => ({ insert })),
    },
  };
});
const flush = () => new Promise((r) => setTimeout(r, 0));

test('events carry the device and user, and stop when the learner opts out', async () => {
  expect(await tracking()).toBe(true);
  track('screen', { screen: 'discover' });
  await flush();
  const insert = (supabase.from as jest.Mock).mock.results[0]!.value.insert as jest.Mock;
  expect(insert).toHaveBeenCalledWith(
    expect.objectContaining({ user_id: 'u1', name: 'screen', props: { screen: 'discover' } }),
  );
  expect(insert.mock.calls[0][0].device).toMatch(/^[a-z0-9]{8,}$/);
  await setTracking(false);
  track('screen', { screen: 'profile' });
  await flush();
  expect(insert).toHaveBeenCalledTimes(1);
  expect(await tracking()).toBe(false);
});
