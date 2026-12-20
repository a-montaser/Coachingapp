import { type ReactNode, useEffect, useState } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  type TextStyle,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { light } from '@cfa/tokens';
import { face } from '@/ui/T';
import { icons, photos, languageSymbols, catalog } from './catalog';
import { when, type Slot } from './model';

export type Skill = keyof typeof catalog;
export type Glyph = keyof typeof icons;
export type Format = 'private' | 'group' | 'all';
export const navy = light.brand,
  white = light.bg,
  blue = light.gold,
  // Example values (phone, code, promo) must not read as already filled in.
  muted = light.label2;
export const w = Math.min(480, Dimensions.get('window').width) / 100,
  pad = w * 6.2;
export const row: ViewStyle = { flexDirection: 'row', alignItems: 'center', gap: 3 * w };
export const spread: ViewStyle = { ...row, justifyContent: 'space-between' };
export const center: ViewStyle = { alignItems: 'center', justifyContent: 'center' };
export const circle = (size: number): ViewStyle => ({
  width: size * w,
  height: size * w,
  borderRadius: (size * w) / 2,
  ...center,
});
export function Copy({
  children,
  size = 4.1,
  bold = false,
  color = navy,
  style,
  fit = false,
  lines,
}: {
  children: ReactNode;
  size?: number;
  bold?: boolean;
  color?: string;
  style?: TextStyle;
  fit?: boolean;
  /** Cut off with an ellipsis after this many lines. */
  lines?: number;
}) {
  return (
    <Text
      adjustsFontSizeToFit={fit}
      numberOfLines={fit ? 1 : lines}
      style={[
        face(bold ? 'headline' : 'body'),
        {
          fontSize: size * w,
          color,
          lineHeight: size * w * (size >= 5 ? 1.13 : 1.35),
          letterSpacing: size >= 5 ? -size * w * 0.025 : 0,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
export function Title({ children, color = navy }: { children: ReactNode; color?: string }) {
  return (
    <Copy bold size={8.8} color={color} style={{ letterSpacing: -0.43 * w, lineHeight: 9.6 * w }}>
      {children}
    </Copy>
  );
}
export function Sub({ children }: { children: ReactNode }) {
  return (
    <Copy size={4.05} style={{ marginTop: 2.5 * w, lineHeight: 5.75 * w }}>
      {children}
    </Copy>
  );
}
export function Heading({ children }: { children: ReactNode }) {
  return (
    <Copy size={5.2} bold style={{ marginTop: 6 * w, marginBottom: 1.5 * w }}>
      {children}
    </Copy>
  );
}
/** `color={null}` keeps a multicolour mark (the Google logo) as drawn. */
export function Icon({
  name,
  size = 26,
  color = navy,
}: {
  name: Glyph;
  size?: number;
  color?: string | null;
}) {
  const [attempt, retry] = useState(0);
  return (
    <Image
      key={attempt}
      source={{ uri: icons[name] }}
      fadeDuration={0}
      onError={() => {
        if (attempt < 2) retry(attempt + 1);
      }}
      style={{ width: size, height: size, flexShrink: 0, tintColor: color ?? undefined }}
    />
  );
}
export function Logo({
  mark = false,
  invert = false,
  size,
}: {
  mark?: boolean;
  invert?: boolean;
  size: number;
}) {
  return (
    <Image
      resizeMode="contain"
      source={photos[`${mark ? 'step' : 'wordmark'}-${invert ? 'white' : 'navy'}`]}
      style={{ width: size * w, height: size * w * (mark ? 344 / 233 : 128 / 760) }}
    />
  );
}
export function Photo({
  skill,
  width,
  height,
  r = 0,
}: {
  skill: Skill;
  width: number;
  height: number;
  r?: number;
}) {
  return (
    <Image
      source={photos[skill in languageSymbols ? 'languages' : (skill as keyof typeof photos)]}
      style={{ width: width * w, height: height * w, borderRadius: r * w }}
    />
  );
}
export function Thumb({ skill, size = 11.5 }: { skill: Skill; size?: number }) {
  const symbol = languageSymbols[skill as keyof typeof languageSymbols];
  return symbol ? (
    <View
      style={{ ...center, width: size * w, height: size * w, borderRadius: 3.2 * w, backgroundColor: navy }}
    >
      <Copy color={white} bold>
        {symbol}
      </Copy>
    </View>
  ) : (
    <Photo skill={skill} width={size} height={size} r={size === 25 ? 5 : 3.2} />
  );
}
type TapProps = {
  on: () => void;
  children: ReactNode;
  style?: ViewStyle;
  label?: string;
  selected?: boolean;
  disabled?: boolean;
};
export function Tap({ on, children, style, label, selected, disabled }: TapProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={on}
      style={({ pressed }) => [style, pressed && { transform: [{ scale: 0.97 }] }]}
    >
      {children}
    </Pressable>
  );
}
export function Primary({
  label,
  on,
  invert = false,
  disabled = false,
  compact = false,
}: {
  label: string;
  on: () => void;
  invert?: boolean;
  disabled?: boolean;
  compact?: boolean;
}) {
  const color = invert || disabled ? navy : white;
  return (
    <Tap
      on={on}
      disabled={disabled}
      style={{
        ...center,
        minHeight: Math.max(48, 14.4 * w),
        borderRadius: 99,
        backgroundColor: invert || disabled ? white : navy,
        borderWidth: disabled ? 1 : 0,
        borderColor: navy,
        borderStyle: disabled ? 'dashed' : 'solid',
        paddingLeft: (compact ? 2 : 9) * w,
        paddingRight: 10 * w,
        paddingVertical: 2 * w,
      }}
    >
      <Copy fit bold size={4.5} color={color}>
        {label}
      </Copy>
      {!disabled && (
        <View style={{ position: 'absolute', right: 4 * w }}>
          <Icon name="arrow" color={color} size={5.5 * w} />
        </View>
      )}
    </Tap>
  );
}
export function Link({
  label,
  on,
  color = navy,
  icon,
  underline = false,
}: {
  label: string;
  on: () => void;
  color?: string;
  icon?: Glyph;
  underline?: boolean;
}) {
  return (
    <Tap on={on} style={{ ...row, ...center, minHeight: 44, minWidth: 44, gap: 2 * w }}>
      {icon && <Icon name={icon} size={4.4 * w} />}
      <Copy size={4} bold color={color} style={{ textDecorationLine: underline ? 'underline' : 'none' }}>
        {label}
      </Copy>
    </Tap>
  );
}
export function Round({
  icon,
  label,
  on,
  active = false,
}: {
  icon: Glyph;
  label: string;
  on: () => void;
  active?: boolean;
}) {
  return (
    <Tap
      on={on}
      label={label}
      style={{ ...circle(11.5), minWidth: 44, minHeight: 44, backgroundColor: white }}
    >
      <Icon name={icon} color={active ? blue : navy} />
    </Tap>
  );
}
export function Bar({
  back,
  label,
  end,
  step,
}: {
  back?: () => void;
  label?: string;
  end?: ReactNode;
  step?: number;
}) {
  return (
    <View
      style={{ ...spread, paddingHorizontal: 4 * w, minHeight: 13 * w, marginBottom: (step ? 5 : 3) * w }}
    >
      {/* Tab roots have no back arrow; the spacer keeps the title centred. */}
      {back ? <Round icon="back" label="Go back" on={back} /> : <View style={{ minWidth: 11.5 * w }} />}
      {step ? (
        <View style={{ ...row, width: 35 * w, gap: 1.4 * w }} accessibilityLabel={`Step ${step} of 3`}>
          {[1, 2, 3].map((i) => (
            <View
              key={i}
              style={{
                flex: 1,
                height: 1.4 * w,
                borderRadius: 8,
                borderWidth: 1,
                borderColor: blue,
                backgroundColor: i <= step ? blue : white,
              }}
            />
          ))}
        </View>
      ) : (
        <Copy bold size={4.3}>
          {label}
        </Copy>
      )}
      <View style={{ minWidth: 11.5 * w }}>{end}</View>
    </View>
  );
}
/** The tab bar on the tab roots (Explore, Saved, Bookings, Messages, Profile); task screens hide it. */
const labels = ['Explore', 'Saved', 'Bookings', 'Messages', 'Profile'];
export function Dock({
  active,
  pick,
  unread = 0,
}: {
  active: number;
  pick: (tab: number) => void;
  /** Unread messages: a dot on Messages. */
  unread?: number;
}) {
  return (
    <View
      style={{
        ...row,
        flexShrink: 0,
        backgroundColor: white,
        paddingVertical: 2 * w,
        borderTopWidth: 1,
        borderColor: navy + '1f',
      }}
    >
      {(['compass', 'heart', 'calendar', 'chat', 'private'] as const).map((icon, i) => {
        const on = i === active;
        return (
          <Tap
            key={icon}
            on={() => pick(i)}
            selected={on}
            label={labels[i] + (i === 3 && unread ? ', ' + unread + ' unread' : '')}
            style={{ ...center, minHeight: 46, gap: w, width: '20%' }}
          >
            {/* Pre-coloured and both kept mounted: tinting or remounting images on iOS left dock icons blank. */}
            <View style={{ width: 6.4 * w, height: 6.4 * w }}>
              <View style={{ position: 'absolute', opacity: on ? 0 : 1 }}>
                <Icon name={`dock-${icon}`} color={null} size={6.4 * w} />
              </View>
              <View style={{ position: 'absolute', opacity: on ? 1 : 0 }}>
                <Icon name={`dock-${icon}-on`} color={null} size={6.4 * w} />
              </View>
              {i === 3 && unread > 0 && (
                <View
                  style={{
                    ...circle(2.6),
                    position: 'absolute',
                    top: -0.4 * w,
                    right: -0.8 * w,
                    backgroundColor: blue,
                    borderWidth: 1.5,
                    borderColor: white,
                  }}
                />
              )}
            </View>
            <Copy fit size={3.3} bold={on}>
              {labels[i]}
            </Copy>
          </Tap>
        );
      })}
    </View>
  );
}
export function Foot({ children }: { children: ReactNode }) {
  return <View style={{ paddingHorizontal: pad, paddingTop: 3 * w, paddingBottom: 4 * w }}>{children}</View>;
}
export function Body({ children, flush = false }: { children: ReactNode; flush?: boolean }) {
  return (
    <ScrollView
      style={{ flex: 1 }}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ paddingHorizontal: flush ? 0 : pad, paddingBottom: 4 * w }}
    >
      {children}
    </ScrollView>
  );
}
export function Check({ active }: { active: boolean }) {
  return (
    <View
      style={{
        ...circle(6),
        borderWidth: 1,
        borderColor: active ? blue : navy,
        backgroundColor: active ? blue : white,
      }}
    >
      {active && <Icon name="tick" size={4 * w} color={white} />}
    </View>
  );
}
/** Inline feedback: the blue tick for a finished action, a navy cross for a problem. Announced politely. */
export function Notice({ children, done = false }: { children: ReactNode; done?: boolean }) {
  return (
    <View
      accessibilityRole={done ? 'text' : 'alert'}
      accessibilityLiveRegion="polite"
      style={{ ...row, alignItems: 'flex-start', marginBottom: 3 * w }}
    >
      {done ? (
        <Check active />
      ) : (
        <View style={{ ...circle(6), backgroundColor: navy }}>
          <Icon name="close" size={3.4 * w} color={white} />
        </View>
      )}
      <Copy size={3.8} bold={!done} style={{ flex: 1, lineHeight: 5.6 * w }}>
        {children}
      </Copy>
    </View>
  );
}
export function Choice({ on, selected, children }: TapProps) {
  return (
    <Tap
      selected={selected}
      on={on}
      style={{
        ...row,
        borderWidth: selected ? 2.5 : 1,
        borderColor: selected ? blue : navy,
        borderRadius: 5 * w,
        paddingHorizontal: 4 * w,
        paddingVertical: 5 * w,
      }}
    >
      {children}
      <Check active={!!selected} />
    </Tap>
  );
}
/** Times grouped under their Cairo day, so a busy tutor's week reads as days, not 30 rows. */
export function Times({
  slots,
  selected,
  pick,
}: {
  slots: Slot[];
  selected?: string;
  pick: (s: Slot) => void;
}) {
  const days: [string, Slot[]][] = [];
  for (const s of slots) {
    const day = when(s).day;
    const last = days[days.length - 1];
    if (last?.[0] === day) last[1].push(s);
    else days.push([day, [s]]);
  }
  return days.map(([day, list]) => (
    <View key={day} style={{ gap: 2.5 * w, marginTop: 2 * w }}>
      <Copy bold>{day}</Copy>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 2.5 * w }}>
        {list.map((s) => {
          const on = s.id === selected,
            time = when(s).time;
          return (
            <Tap
              key={s.id}
              label={day + ', ' + time}
              selected={on}
              on={() => pick(s)}
              style={{
                ...center,
                minHeight: 44,
                minWidth: 24 * w,
                // The thicker selected outline takes its width from the padding, so nothing shifts.
                paddingHorizontal: 4 * w - (on ? 1.5 : 0),
                borderWidth: on ? 2.5 : 1,
                borderColor: on ? blue : navy,
                borderRadius: 5 * w,
              }}
            >
              <Copy bold={on}>{time}</Copy>
            </Tap>
          );
        })}
      </View>
    </View>
  ));
}
export function Field({ children, after, ...props }: TextInputProps & { after?: ReactNode }) {
  return (
    <View
      style={{
        ...row,
        borderWidth: 1,
        borderColor: navy,
        borderRadius: 25,
        paddingHorizontal: 4 * w,
        minHeight: Math.max(44, 12 * w),
        marginTop: 4.5 * w,
        marginBottom: 1.8 * w,
      }}
    >
      {children}
      <TextInput
        placeholderTextColor={navy}
        style={{ ...face('body'), flex: 1, color: navy, fontSize: Math.max(16, 4 * w), height: 12 * w }}
        {...props}
      />
      {after}
    </View>
  );
}
/** Fades and lifts its screen in on mount, and again whenever `replay` changes (a kept-mounted screen shown again). */
export function Appear({
  children,
  reduced,
  replay,
}: {
  children: ReactNode;
  reduced: boolean;
  replay?: unknown;
}) {
  // A replay takes exactly the mount path: a fresh value, created while rendering, so the frame that reveals the
  // screen is already drawn at opacity 0 and 7 pt low, as a newly mounted screen's is. Resetting the old value
  // afterwards painted one frame at full opacity first, and on Fabric could leave Explore popping in unfaded.
  const [shown, setShown] = useState(() => ({ replay, progress: new Animated.Value(reduced ? 1 : 0) }));
  let progress = shown.progress;
  if (shown.replay !== replay) {
    progress = new Animated.Value(reduced ? 1 : 0);
    setShown({ replay, progress });
  }
  useEffect(() => {
    // JS-driven on purpose: on Fabric a re-render mid-animation (the keyboard opening for an autofocused
    // field, as on sign-in) re-applies the JS-side opacity 0 to a native-driven view and leaves it blank.
    Animated.timing(progress, { toValue: 1, duration: reduced ? 0 : 240, useNativeDriver: false }).start();
  }, [progress, reduced]);
  return (
    <Animated.View
      // Never flattened away: once the fade ends (opacity 1, no offset) the New Architecture may merge this view
      // into its parent, and the next fade then landed on the wrong native view, fading the dock with the page,
      // leaving Explore unfaded, and setting stray views (dock icons) invisible. RN's guidance for animated views.
      collapsable={false}
      style={{
        flex: 1,
        opacity: progress,
        transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [7, 0] }) }],
      }}
    >
      {children}
    </Animated.View>
  );
}
