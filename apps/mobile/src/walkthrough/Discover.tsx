import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Image, ScrollView, View } from 'react-native';
import { catalog, levels, photos } from './catalog';
import { track } from '@/data/analytics';
import {
  category,
  found,
  nearness,
  kind,
  lesson,
  level,
  money,
  skills,
  tutors,
  type Offers,
  type Profile,
  type Offer,
} from './model';
import {
  Bar,
  Body,
  Copy,
  Field,
  Foot,
  Heading,
  Icon,
  Link,
  Logo,
  Photo,
  Primary,
  Round,
  Tap,
  Title,
  blue,
  center,
  circle,
  navy,
  pad,
  row,
  spread,
  w,
  white,
  type Format,
  type Skill,
} from './ui';

type Props = { p: Profile; offers: Offers; save: (k: Skill) => void };
function Heart({ active, on, k }: { active: boolean; on: () => void; k: Skill }) {
  return (
    <Round
      label={(active ? 'Unsave ' : 'Save ') + catalog[k][0]}
      icon={active ? 'filled' : 'heart'}
      active={active}
      on={on}
    />
  );
}
// Hosted and catalogue texts differ ("Clay and firing", "Aprons included."); show one form.
const included = (t?: string | null) =>
  t ? 'Included: ' + t.replace(/\s*included\.?$/i, '').replace(/\.$/, '') + '.' : '';
// Lives as long as the app does, so recent searches survive Explore being started fresh.
const recentSearches: string[] = [];
export function Discover({
  visible,
  p,
  offers,
  save,
  open,
  saved,
  explore,
  dock,
  banner,
  reset,
}: {
  visible: boolean;
  /** Changes when the list should start fresh: back to the top with no search or filter. */
  reset?: number;
  open: (k: Skill) => void;
  saved: boolean;
  explore: () => void;
  dock: ReactNode;
  banner?: ReactNode;
} & Props) {
  const [filter, filterBy] = useState<Format>('all'),
    [query, search] = useState(''),
    [focused, focus] = useState(false),
    [recent, remember] = useState(() => [...recentSearches]),
    [index, slide] = useState(0);
  const vertical = useRef<React.ComponentRef<typeof ScrollView>>(null),
    horizontal = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const q = query.trim();
  const lastReset = useRef(reset);
  useEffect(() => {
    if (lastReset.current === reset) return;
    lastReset.current = reset;
    filterBy('all');
    search('');
    slide(0);
    vertical.current?.scrollTo({ y: 0, animated: false });
    horizontal.current?.scrollTo({ x: 0, animated: false });
  }, [reset]);
  const keep = () => {
    if (q.length < 2) return;
    const next = [q, ...recent.filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, 4);
    recentSearches.splice(0, recentSearches.length, ...next);
    remember(next);
  };
  const fields = (k: Skill) => [
    catalog[k][0],
    lesson(p, k),
    category(k).name,
    offers[k]?.[0]?.venue.area.name_en ?? catalog[k][1],
    ...tutors(k, level(p, k), offers).flatMap((t) => [t.name, t.place]),
  ];
  const score = (k: Skill) => Number(p.interests.includes(k)) * 2 + Number(kind(k) === p.format);
  const items = skills
    .filter(
      (k) =>
        (filter === 'all' || kind(k) === filter) &&
        (!saved || p.saved.includes(k)) &&
        (!q || found(q, fields(k))),
    )
    .sort((a, b) => score(b) - score(a));
  const seen = new Set<string>();
  const picks =
    q || saved
      ? []
      : items
          .filter((k) => {
            if (kind(k) !== (filter === 'private' ? 'private' : 'group')) return false;
            const c = category(k).name;
            if (seen.has(c) && !p.interests.includes(k)) return false;
            seen.add(c);
            return true;
          })
          .slice(0, 5);
  const rest = items.filter((k) => !picks.includes(k));
  // Nothing found: offer the nearest skills instead of a dead end.
  const closest =
    q && !items.length && !saved
      ? skills
          .filter((k) => filter === 'all' || kind(k) === filter)
          .map((k) => [k, nearness(q, [catalog[k][0], category(k).name])] as const)
          .sort((a, b) => a[1] - b[1])
          .slice(0, 3)
          .map(([k]) => k)
      : [];
  const ideas = recent.length
    ? recent
    : (p.interests.length ? p.interests : (['pottery', 'guitar', 'yoga', 'english'] as Skill[])).map(
        (k) => catalog[k][0],
      );
  const card = (k: Skill, featured = false) => {
    const o = offers[k]?.[0],
      privateLesson = kind(k) === 'private',
      t = tutors(k, level(p, k), offers)[0];
    const detail = privateLesson
      ? 'Private lesson · ' + t?.minutes + ' min'
      : (o?.venue.area.name_en ?? catalog[k][1]) + ' · ' + (o?.duration_min ?? 90) + ' min';
    const price = privateLesson
      ? 'From ' + money(t!.price)
      : money(o?.price_egp ?? catalog[k][2]) + ' / seat';
    const color = featured ? white : navy;
    return (
      <View
        key={k}
        style={{
          width: 87.6 * w,
          backgroundColor: featured ? navy : white,
          borderRadius: 5.5 * w,
          overflow: featured ? 'hidden' : 'visible',
        }}
      >
        <Tap
          on={() => {
            keep();
            open(k);
          }}
          style={featured ? {} : row}
        >
          <Photo skill={k} width={featured ? 87.6 : 26} height={featured ? 47 : 28} r={featured ? 0 : 4} />
          <View
            style={{
              gap: w,
              padding: featured ? 4 * w : 0,
              paddingRight: (featured ? 4 : 9) * w,
              flex: featured ? undefined : 1,
            }}
          >
            <Copy color={color} size={3.5}>
              {catalog[k][0]} · {levels[level(p, k)]}
            </Copy>
            <Copy color={color} size={featured ? 6 : 4.7} bold>
              {lesson(p, k)}
            </Copy>
            <View style={featured ? spread : { gap: w }}>
              <Copy color={color} size={3.6} style={{ flexShrink: 1 }}>
                {detail}
              </Copy>
              <Copy color={color} bold size={featured ? 4 : 3.6}>
                {price}
              </Copy>
            </View>
          </View>
        </Tap>
        <View
          style={{ position: 'absolute', top: (featured ? 2.5 : -2) * w, right: (featured ? 2.5 : -2) * w }}
        >
          <Heart k={k} active={p.saved.includes(k)} on={() => save(k)} />
        </View>
      </View>
    );
  };
  const empty = saved && !p.saved.length;
  return (
    <>
      <View style={{ ...spread, paddingHorizontal: pad, minHeight: 13 * w, marginBottom: 2.8 * w }}>
        <Logo size={26} />
        <View style={{ ...row, gap: 1.5 * w }}>
          <Icon name="pin" color={blue} />
          <Copy size={3.85}>Cairo, Egypt</Copy>
        </View>
      </View>
      <ScrollView
        ref={vertical}
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingHorizontal: pad, paddingBottom: 4 * w }}
        keyboardShouldPersistTaps="handled"
      >
        <Title>{saved ? 'Saved sessions' : p.interests.length ? 'Picked for you' : 'Explore sessions'}</Title>
        <Field
          placeholder="Find a skill, tutor or area"
          accessibilityLabel="Search sessions"
          value={query}
          onChangeText={(s) => {
            search(s);
            slide(0);
          }}
          onFocus={() => focus(true)}
          onBlur={() => focus(false)}
          onSubmitEditing={() => {
            keep();
            // What people look for and don't find tells us what to add next.
            if (q)
              track('search', {
                query: q.replace(/\d/g, '').slice(0, 40).toLowerCase(),
                results: items.length,
              });
          }}
          returnKeyType="search"
          after={
            !!query && (
              <Tap
                label="Clear search"
                on={() => {
                  search('');
                  slide(0);
                }}
                style={{ ...center, minWidth: 44, minHeight: 44 }}
              >
                <Icon name="close" />
              </Tap>
            )
          }
        >
          <Icon name="search" />
        </Field>
        {focused && !q && (
          <View style={{ marginBottom: 3 * w }}>
            <Copy bold size={3.6}>
              {recent.length ? 'Recent searches' : 'Popular right now'}
            </Copy>
            <View style={{ ...row, flexWrap: 'wrap', gap: 2 * w, marginTop: 2 * w }}>
              {ideas.map((idea) => (
                <Tap
                  key={idea}
                  label={'Search ' + idea}
                  on={() => search(idea)}
                  style={{
                    ...center,
                    minHeight: 44,
                    paddingHorizontal: 4 * w,
                    borderWidth: 1,
                    borderColor: navy,
                    borderRadius: 5 * w,
                  }}
                >
                  <Copy size={3.8}>{idea}</Copy>
                </Tap>
              ))}
            </View>
          </View>
        )}
        {!q && !saved && banner}
        <View style={{ ...row, gap: 2 * w, marginBottom: 3 * w }}>
          {(['all', 'group', 'private'] as const).map((k, i) => (
            <Tap
              key={k}
              selected={filter === k}
              on={() => {
                filterBy(k);
                slide(0);
                vertical.current?.scrollTo({ y: 0 });
              }}
              style={{
                ...center,
                paddingHorizontal: 3 * w,
                minHeight: 44,
                borderBottomWidth: 0.9 * w,
                borderBottomColor: filter === k ? blue : white,
              }}
            >
              <Copy fit size={3.8} bold>
                {['All', 'Workshops', 'Private lessons'][i]}
              </Copy>
            </Tap>
          ))}
        </View>
        {!items.length && (
          <View style={{ ...center, padding: 8 * w, gap: 3 * w }}>
            <Icon name={empty ? 'heart' : 'search'} />
            <Copy bold size={5.5}>
              {empty ? 'No saved sessions yet' : 'No matches found'}
            </Copy>
            <Copy style={{ textAlign: 'center' }}>
              {empty
                ? 'Tap the heart on a session to save it here.'
                : closest.length
                  ? 'Nothing for “' + q + '”. These are the closest:'
                  : 'Try another skill, tutor or neighborhood.'}
            </Copy>
            {!closest.length && <Link underline label="Explore all sessions" on={explore} />}
          </View>
        )}
        {!!closest.length && <View style={{ gap: 5 * w }}>{closest.map((k) => card(k))}</View>}
        {!!closest.length && (
          <View style={{ alignItems: 'center', marginTop: 4 * w }}>
            <Link underline label="Clear search" on={() => search('')} />
          </View>
        )}
        {!!picks.length && (
          <>
            <ScrollView
              horizontal
              key={filter}
              ref={horizontal}
              style={{ borderRadius: 5.5 * w }}
              showsHorizontalScrollIndicator={false}
              snapToInterval={90.6 * w}
              decelerationRate="fast"
              disableIntervalMomentum
              contentContainerStyle={{ gap: 3 * w }}
              onMomentumScrollEnd={(e) => slide(Math.round(e.nativeEvent.contentOffset.x / (90.6 * w)))}
            >
              {picks.map((k) => card(k, true))}
            </ScrollView>
            <View style={{ ...row, ...center, gap: 0 }}>
              {picks.map((k, i) => (
                <Tap
                  key={k}
                  label={'Show ' + lesson(p, k)}
                  style={{ ...center, width: 29, height: 44 }}
                  on={() => {
                    slide(i);
                    horizontal.current?.scrollTo({ x: i * 90.6 * w });
                  }}
                >
                  <View
                    style={{
                      width: index === i ? 22 : 7,
                      height: 7,
                      borderRadius: 10,
                      borderWidth: 1,
                      borderColor: blue,
                      backgroundColor: index === i ? blue : white,
                    }}
                  />
                </Tap>
              ))}
            </View>
            <Copy size={5.8} bold style={{ marginTop: 2 * w, marginBottom: 3.5 * w }}>
              {filter === 'group' ? 'More workshops' : 'More lessons'}
            </Copy>
          </>
        )}
        <View style={{ gap: 5 * w }}>{rest.map((k) => card(k))}</View>
      </ScrollView>
      {/* Keep the scroll position but mount the dock only when its parent has a visible frame. */}
      {visible && dock}
    </>
  );
}
function Portrait({ index }: { index: number }) {
  const size = 16.5 * w,
    h = (size * 10 * 1173) / 1341;
  const y = ([52, 155, 258, 356, 446, 532, 610][Math.floor(index / 8)]! - 37) / 573;
  return (
    <View style={{ ...circle(16.5), overflow: 'hidden' }}>
      <Image
        source={photos.portraits}
        style={{
          position: 'absolute',
          width: size * 10,
          height: h,
          left: (-size * 9 * (index % 8)) / 7,
          top: -(h - size) * y,
        }}
      />
    </View>
  );
}
export function Detail({
  p,
  offers,
  save,
  k,
  back,
  choose,
}: Props & { k: Skill; back: () => void; choose: (o?: Offer, tutor?: number) => void }) {
  const one = kind(k) === 'private',
    o = offers[k]?.[0],
    cat = category(k);
  const facts = [
    ['pin', (o?.venue.area.name_en ?? catalog[k][1]) + ', Cairo'],
    ['clock', (o?.duration_min ?? 90) + ' minutes'],
    ['level', o?.level_label ?? levels[level(p, k)]!],
    ['group', 'Up to ' + (o?.capacity ?? 8) + ' people'],
  ] as const;
  return (
    <>
      <Bar
        label={one ? 'Private lessons' : 'Group workshop'}
        back={back}
        end={<Heart k={k} active={p.saved.includes(k)} on={() => save(k)} />}
      />
      <Body flush>
        <Photo skill={k} width={100} height={one ? 49 : 62} />
        <View style={{ paddingHorizontal: pad, paddingTop: 5 * w, gap: 1.7 * w }}>
          <Copy size={3.5}>
            {catalog[k][0]}
            {one ? ' · ' + levels[level(p, k)] : ''}
          </Copy>
          <Title>{lesson(p, k)}</Title>
          {/* The title is the learner's goal; name the real session so booking screens match. */}
          {!one && o && (
            <Copy>
              {o.title} with {o.instructor.display_name}
            </Copy>
          )}
          {one ? (
            <>
              <Heading>Choose your tutor</Heading>
              {tutors(k, level(p, k), offers).map((t, i) => (
                // Catalogue tutors without a hosted offering cannot be booked; say so instead of a dead end.
                <Tap
                  key={i}
                  disabled={!t.offer}
                  style={{ ...row, paddingVertical: 4 * w }}
                  on={() => choose(t.offer, i)}
                >
                  {/* Stock faces only illustrate catalogue tutors; a real instructor gets initials, never someone else's face. */}
                  {t.offer ? (
                    <View style={{ ...circle(16.5), ...center, backgroundColor: navy }}>
                      <Copy bold size={5} color={white}>
                        {t.name
                          .split(' ')
                          .map((x) => x[0])
                          .join('')
                          .slice(0, 2)}
                      </Copy>
                    </View>
                  ) : (
                    <Portrait index={t.portrait} />
                  )}
                  <View style={{ flex: 1, gap: 0.7 * w }}>
                    <Copy bold size={4.8}>
                      {t.name}
                    </Copy>
                    <Copy size={3.6}>
                      {t.approach} · {t.place}
                    </Copy>
                    <Copy bold>
                      {t.offer ? money(t.price) + ' / ' + t.minutes + ' min' : 'Not taking bookings yet'}
                    </Copy>
                  </View>
                  {!!t.offer && <Icon name="next" />}
                </Tap>
              ))}
            </>
          ) : (
            <>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', rowGap: 4 * w, marginTop: 6 * w }}>
                {facts.map(([icon, label]) => (
                  <View key={icon} style={{ ...row, width: '50%', gap: 2 * w }}>
                    <Icon name={icon} color={blue} />
                    <Copy size={3.9} style={{ flex: 1 }}>
                      {label}
                    </Copy>
                  </View>
                ))}
              </View>
              <Heading>Coming on your own?</Heading>
              <Copy>
                Book one seat and join the group.{' '}
                {included(o?.included ?? ('includes' in cat ? cat.includes : undefined))}
              </Copy>
            </>
          )}
        </View>
      </Body>
      {!one && (
        <Foot>
          <View style={spread}>
            <View>
              <Copy bold size={5.6}>
                {money(o?.price_egp ?? catalog[k][2])}
              </Copy>
              <Copy size={3.65}>per seat</Copy>
            </View>
            <View style={{ width: '58%' }}>
              <Primary
                compact
                label={o ? 'Choose a time' : 'No dates yet'}
                disabled={!o}
                on={() => choose(o)}
              />
            </View>
          </View>
        </Foot>
      )}
    </>
  );
}
