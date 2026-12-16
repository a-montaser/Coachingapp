import { StyleSheet, View } from 'react-native';
import { component, radius } from '@cfa/tokens';
import { useTheme } from '@/theme/useTheme';
import { Icon } from './Icon';
import { T } from './T';

export type PillTone = 'ok' | 'warn' | 'next' | 'gold' | 'neutral';

const p = component.pill;

export function Pill({ label, tone = 'neutral' }: { label: string; tone?: PillTone }) {
  const { c } = useTheme();
  const tones: Record<PillTone, [string, string]> = {
    ok: [c.success, c.successTint],
    warn: [c.warning, c.warningTint],
    next: [c.brandText, c.brandTint],
    gold: [c.goldInk, c.goldTint],
    neutral: [c.label2, c.surface2],
  };
  const [fg, bg] = tones[tone];
  return (
    <View style={[styles.pill, { backgroundColor: bg }]}>
      {/* No status colours (D82): confirmed gets a tick, anything waiting on you an alert. */}
      {tone === 'ok' && <Icon name="check" size={p.iconSize} color={fg} />}
      {tone === 'warn' && <Icon name="alert" size={p.iconSize} color={fg} />}
      <T fit={1} variant="caption1" weight={p.weight} color={fg}>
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
});
