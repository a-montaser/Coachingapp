import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from './supabase';

// First-party usage events (D91): a random device id, the user id when signed in, an event name and a
// few props. Never names or phone numbers (search words are logged without digits). Learners can switch it off in Account or Profile.
const deviceKey = 'khatwa.device',
  offKey = 'khatwa.analytics.off';
let device = '',
  off = false;
const ready = (async () => {
  const [stored, flag] = await Promise.all([AsyncStorage.getItem(deviceKey), AsyncStorage.getItem(offKey)]);
  off = flag === '1';
  device = stored ?? Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
  if (!stored) await AsyncStorage.setItem(deviceKey, device);
})().catch(() => {
  off = true;
});

export function track(name: string, props: Record<string, string | number | boolean> = {}) {
  void ready
    .then(async () => {
      if (off) return;
      const { data } = await supabase.auth.getSession();
      await supabase.from('events').insert({ device, user_id: data.session?.user.id ?? null, name, props });
    })
    .catch(() => {});
}
export const tracking = () => ready.then(() => !off);
export async function setTracking(on: boolean) {
  await ready;
  off = !on;
  await AsyncStorage.setItem(offKey, on ? '0' : '1');
}
