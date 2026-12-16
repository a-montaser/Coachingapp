import { StyleSheet, View } from 'react-native';
import { component, radius, space } from '@cfa/tokens';
import { useTheme } from '@/theme/useTheme';
import { Icon } from './Icon';
import { T } from './T';

/**
 * A tinted notice. Khatwa has no status colours (D82), so a warning is the brand tint with an alert icon
 * and its words; `brand` is a plain note.
 */
export function Banner({ text, tone = 'warning' }: { text: string; tone?: 'warning' | 'brand' }) {
  const { c } = useTheme();
  const [bg, fg] = tone === 'warning' ? [c.warningTint, c.warning] : [c.brandTint, c.brandText];
  return (
    <View style={[styles.banner, { backgroundColor: bg }]} accessibilityLiveRegion="polite">
      {tone === 'warning' && <Icon name="alert" size={component.notice.iconSize} color={fg} />}
      <T variant="footnote" color={fg} style={styles.text}>
        {text}
      </T>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: { borderRadius: radius.sm, padding: space.space3, flexDirection: 'row', gap: space.space2 },
  text: { flex: 1 },
});
