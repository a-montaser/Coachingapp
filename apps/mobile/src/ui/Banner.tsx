import { StyleSheet, View } from 'react-native';
import { component, radius } from '@cfa/tokens';
import { useTheme } from '@/theme/useTheme';
import { Icon } from './Icon';
import { T } from './T';

const n = component.notice;

/**
 * DS Notice (D84): brand tint, ink words, an icon, radius-card. Khatwa has no status colours, so a warning
 * differs from a plain note only by its alert icon.
 */
export function Banner({ text, tone = 'warning' }: { text: string; tone?: 'warning' | 'brand' }) {
  const { c } = useTheme();
  return (
    <View style={[styles.banner, { backgroundColor: c.brandTint }]} accessibilityLiveRegion="polite">
      <View style={styles.icon}>
        <Icon name={tone === 'warning' ? 'alert' : 'info'} size={n.iconSize} color={c.label} />
      </View>
      <T variant="callout" color={c.label} style={styles.text}>
        {text}
      </T>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    borderRadius: radius.md,
    paddingVertical: n.padV,
    paddingHorizontal: n.padH,
    flexDirection: 'row',
    gap: 8,
  },
  icon: { marginTop: 2 },
  text: { flex: 1 },
});
