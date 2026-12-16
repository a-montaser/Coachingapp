import { StyleSheet, View } from 'react-native';
import { component, radius } from '@cfa/tokens';
import { useTheme } from '@/theme/useTheme';
import { Icon } from './Icon';
import { T } from './T';

export type PillTone = 'ok' | 'warn' | 'next' | 'gold' | 'neutral';

const p = component.pill;

export function Pill({ label, tone = 'neutral' }: { label: string; tone?: PillTone }) {
  const { c } = useTheme();
  // DS StatusPill (D84): strong = action (confirmed, with a tick), info = brand tint (waiting, with a
  // clock; levels without one), neutral = sunken (over).
  const tones: Record<PillTone, [string, string]> = {
    ok: [c.onBrand, c.brand],
    warn: [c.label, c.brandTint],
    next: [c.label, c.brandTint],
    gold: [c.label, c.brandTint],
    neutral: [c.label2, c.surface2],
  };
  const [fg, bg] = tones[tone];
  return (
    <View style={[styles.pill, { backgroundColor: bg }]}>
      {tone === 'ok' && <Icon name="check" size={p.iconSize} color={fg} />}
      {tone === 'warn' && <Icon name="clock" size={p.iconSize} color={fg} />}
      <T fit={1} variant="caption1" weight={p.weight} color={fg} style={styles.caps}>
        {label}
      </T>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    minHeight: p.height,
    paddingHorizontal: p.padding,
    borderRadius: radius.pill,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: p.gap,
  },
  caps: { textTransform: 'uppercase', letterSpacing: p.tracking },
});
