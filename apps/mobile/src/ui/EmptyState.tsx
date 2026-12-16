import { StyleSheet, View } from 'react-native';
import { component, space } from '@cfa/tokens';
import { useTheme } from '@/theme/useTheme';
import { Button } from './Button';
import { Icon, type IconName } from './Icon';
import { T } from './T';

type Props = { icon: IconName; title: string; body: string; action?: { label: string; onPress: () => void } };

const e = component.emptyState;

/** DS EmptyState (D84): 64 brand-tint mark with a link icon, title-3, one subheadline sentence, one small button. */
export function EmptyState({ icon, title, body, action }: Props) {
  const { c } = useTheme();
  return (
    <View style={styles.wrap}>
      <View style={[styles.tile, { backgroundColor: c.brandTint }]}>
        <Icon name={icon} size={e.iconSize} color={c.brandText} />
      </View>
      <T variant="title3" style={styles.center} accessibilityRole="header">
        {title}
      </T>
      <T variant="subheadline" color={c.label2} style={styles.center}>
        {body}
      </T>
      {action && <Button label={action.label} size="small" onPress={action.onPress} />}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: 'center', gap: space.space2, paddingVertical: space.space8 },
  tile: {
    width: e.iconTile,
    height: e.iconTile,
    borderRadius: e.radius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: { textAlign: 'center' },
});
