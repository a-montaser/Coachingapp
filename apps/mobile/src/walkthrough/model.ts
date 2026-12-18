import AsyncStorage from '@react-native-async-storage/async-storage';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/data/supabase';
import { isBookable } from '@/data/rules';
import { catalog, categories, teachers, teacherPhotos } from './catalog';
import type { Skill, Format } from './ui';

export type Profile = {
  interests: Skill[];
  levels: Partial<Record<Skill, number>>;
  format: Format;
  saved: Skill[];
};
export const empty: Profile = { interests: [], levels: {}, format: 'all', saved: [] };
export const skills = Object.values(categories).flatMap((group) => [...group.skills]) as Skill[];
export const category = (key: Skill) =>
  Object.values(categories).find((group) => (group.skills as readonly Skill[]).includes(key))!;
export const kind = (key: Skill) => (key in teachers ? 'private' : 'group');
export const level = (p: Profile, k: Skill) => (p.interests.includes(k) ? (p.levels[k] ?? 0) : 0);
export const lesson = (p: Profile, k: Skill) => String(catalog[k][3 + level(p, k)]);
export const toggle = (items: Skill[], item: Skill) =>
  items.includes(item) ? items.filter((x) => x !== item) : [...items, item];
export const money = (n: number) => 'EGP ' + n;
const storageKey = (id?: string) => 'khatwa.skills.' + (id ?? 'guest');
let writes = Promise.resolve();
export function persist(profile: Profile, id?: string) {
  writes = writes
    .catch(() => {})
    .then(async () => {
      await AsyncStorage.setItem(storageKey(id), JSON.stringify({ ...profile, pendingSync: !!id }));
      if (id) {
        const { error } = await supabase.from('learning_profiles').upsert({ ...profile, user_id: id });
        if (error) console.warn('Learning profile saved on device only', error.code);
        else await AsyncStorage.setItem(storageKey(id), JSON.stringify(profile));
      }
    });
  return writes;
}
export async function restore(id?: string): Promise<Profile> {
  const local = await AsyncStorage.getItem(storageKey(id));
  let value = local ? JSON.parse(local) : null;
  if (id) {
    const { data, error } = await supabase
      .from('learning_profiles')
      .select('interests,levels,format,saved')
      .eq('user_id', id)
      .maybeSingle();
    if (data && !value?.pendingSync) value = data;
    if (!value) {
      // Import only disciplines that have a counterpart in the walkthrough.
      const { data: existing } = await supabase
        .from('interests')
        .select('discipline_id,level')
        .eq('user_id', id);
      const levels: Profile['levels'] = {};
      for (const item of existing ?? []) {
        const alias: Record<string, string> = { photography: 'camera', calligraphy: 'lettering' };
        const skill = skills.find((k) => k === (alias[item.discipline_id] ?? item.discipline_id));
        if (skill)
          levels[skill] =
            item.level === 'pro'
              ? 3
              : Math.max(0, ['', 'beginner', 'intermediate', 'advanced'].indexOf(item.level));
      }
      value = { ...empty, interests: Object.keys(levels), levels };
    }
    if (!error && local && (!data || value.pendingSync)) {
      const { interests, levels, format, saved } = value;
      const profile = { interests, levels, format, saved };
      void persist(profile, id).catch(() => console.warn('Profile sync failed'));
    }
  }
  if (!value) return empty;
  const valid = (a: unknown): Skill[] => (Array.isArray(a) ? a.filter((k) => skills.includes(k)) : []);
  const interests = valid(value.interests);
  return {
    interests,
    saved: valid(value.saved),
    levels: Object.fromEntries(
      interests.map((k) => [k, [0, 1, 2, 3].includes(value.levels?.[k]) ? value.levels[k] : 0]),
    ),
    format: ['group', 'private'].includes(value.format) ? value.format : 'all',
  };
}
export type Offer = {
  id: string;
  discipline_id: string;
  title: string;
  type: 'private' | 'workshop';
  duration_min: number;
  price_egp: number;
  capacity: number;
  needs_approval: boolean;
  included: string | null;
  level_label: string | null;
  venue: { area: { name_en: string } };
  instructor: { display_name: string };
};
export function skillFor(o: { discipline_id: string; title: string; type: string }): Skill | undefined {
  let k = o.discipline_id;
  if (k === 'pottery' && /hand.?build/i.test(o.title)) k = 'clay';
  if (k === 'pottery' && /glaz/i.test(o.title)) k = 'glaze';
  if (k === 'painting' && /watercolou?r/i.test(o.title)) k = 'watercolor';
  if (k === 'calligraphy') k = 'lettering';
  if (k === 'photography') k = 'camera';
  const skill = skills.find((x) => x === k);
  if (skill && kind(skill) === (o.type === 'private' ? 'private' : 'group')) return skill;
}
export function useOffers() {
  return useQuery({
    queryKey: ['walkthrough-offers'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('offerings')
        .select(
          'id,discipline_id,title,type,duration_min,price_egp,capacity,needs_approval,included,level_label,venue:venues!inner(area:areas!inner(name_en)),instructor:instructors!inner(display_name)',
        )
        .eq('published', true)
        .in('type', ['private', 'workshop'])
        .order('price_egp')
        .order('id');
      if (error) throw error;
      const offers: Partial<Record<Skill, Offer[]>> = {};
      for (const o of data as unknown as Offer[]) {
        const k = skillFor(o);
        if (k) (offers[k] ??= []).push(o);
      }
      return offers;
    },
  });
}
export type Offers = Partial<Record<Skill, Offer[]>>;
export function tutors(k: Skill, index: number, offers: Offers) {
  const key = k as keyof typeof teachers;
  const names = teachers[key];
  if (!names) return [];
  const rows = offers[k];
  const make = (name: string, i: number, offer?: Offer) => ({
    name,
    offer,
    portrait: teacherPhotos[key][i % 3]!,
    approach: ['Guided practice', 'Project coaching', 'Technique clinic'][i % 3],
    place: offer?.venue.area.name_en ?? (i === 1 ? 'Online' : catalog[k][1]),
    price: offer?.price_egp ?? catalog[k][2] + i * 50,
    minutes: offer?.duration_min ?? 45,
  });
  return (
    rows?.map((o, i) => make(o.instructor.display_name, i, o)) ??
    names.map((name, i) => make(name, i)).filter((_, i) => i === 1 || (index < 2 ? i === 0 : i === 2))
  );
}
export type Slot = { id: string; starts_at: string };
export function useTimes(id?: string, seats = 1) {
  return useQuery({
    queryKey: ['walkthrough-slots', id, seats],
    enabled: !!id,
    refetchInterval: 30000,
    queryFn: async () => {
      const now = new Date();
      const { data, error } = await supabase
        .from('slot_availability')
        .select('id,starts_at')
        .eq('offering_id', id!)
        .gte('seats_free', seats)
        .gt('starts_at', now.toISOString())
        .order('starts_at')
        .limit(100);
      if (error) throw error;
      return (data as Slot[]).filter((s) => isBookable(new Date(s.starts_at), now));
    },
  });
}
export function when(slot: Pick<Slot, 'starts_at'>) {
  const date = new Date(slot.starts_at),
    timeZone = 'Africa/Cairo';
  return {
    day: date.toLocaleDateString('en-GB', { timeZone, weekday: 'short', day: 'numeric', month: 'short' }),
    time: date.toLocaleTimeString('en-US', { timeZone, hour: 'numeric', minute: '2-digit', hour12: true }),
  };
}
// One Cairo date style everywhere: "Fri 25 Dec at 11:00 AM".
export const stamp = (at: string | Date) => {
  const { day, time } = when({ starts_at: new Date(at).toISOString() });
  return day + ' at ' + time;
};

// Search: forgive accents, plurals ("guitars"), "-ing" forms and one typo per word (two for long words).
const plain = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
const stem = (word: string) => (word.length > 4 ? word.replace(/(ies|es|s|ing)$/, '') : word);
const synonyms: Record<string, string> = {
  draw: 'sketch',
  drawing: 'sketch',
  bake: 'bread',
  baking: 'cake',
  photo: 'photography',
  instrument: 'music',
  ceramic: 'ceramics',
  language: 'languages',
  fitness: 'yoga',
  workout: 'pilates',
  cook: 'cooking',
  dancing: 'dance',
};
function distance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let diagonal = row[0]!;
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const above = row[j]!;
      row[j] = Math.min(row[j]! + 1, row[j - 1]! + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1));
      diagonal = above;
    }
  }
  return row[b.length]!;
}
function wordMatches(query: string, word: string) {
  if (word.startsWith(query)) return true;
  if (query.length < 4) return false;
  const allowed = query.length >= 7 ? 2 : 1;
  return distance(query, word) <= allowed || distance(query, word.slice(0, query.length)) <= allowed;
}
/** Every word of the query must match a word of some field. */
export function found(query: string, fields: string[]) {
  const words = plain(fields.join(' ')).split(' ').map(stem);
  return plain(query)
    .split(' ')
    .filter(Boolean)
    .every((q) => [stem(q), synonyms[q]].some((x) => x && words.some((word) => wordMatches(x, word))));
}
/** How far a query is from a set of names, for "closest matches" when nothing is found. */
export const nearness = (query: string, names: string[]) =>
  Math.min(...names.map((n) => distance(plain(query), plain(n).slice(0, plain(query).length + 2))));
