import { StyleSheet, View } from 'react-native';
import { component, radius } from '@cfa/tokens';
import { useLang } from '@/i18n';
import { formatDayOfMonth, formatFullDate, formatMonth, formatWeekday } from '@/i18n/format';
import { useTheme } from '@/theme/useTheme';
import { T } from './T';

const d = component.dateTile;

/** DS time block (D84): navy with white in light, brand tint with ink in dark; past bookings sunken grey. */
export function DateTile({ date, past = false }: { date: Date; past?: boolean }) {
  const { c, scheme } = useTheme();
  const lang = useLang();
  const dark = scheme === 'dark';
  const fg = past ? c.label2 : dark ? c.label : c.bandLabel;
  const bg = past ? c.surface2 : dark ? c.brandTint : c.band;
  const caps = { fontSize: d.capsSize, letterSpacing: d.capsTracking } as const;
  return (
    <View
      accessible
      accessibilityLabel={formatFullDate(date, lang)}
      style={[styles.tile, { backgroundColor: bg }]}
    >
      <T fit={1} variant="caption1" color={fg} weight={d.capsWeight} style={caps}>
        {formatWeekday(date, lang).toUpperCase()}
      </T>
      <T fit={1} variant="title2" color={fg} weight={d.dayWeight} style={{ fontSize: d.daySize }}>
        {formatDayOfMonth(date, lang)}
      </T>
      <T fit={1} variant="caption1" color={fg} weight={d.capsWeight} style={caps}>
        {formatMonth(date, lang).toUpperCase()}
      </T>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    width: d.width,
    minHeight: d.height,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
