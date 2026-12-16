import { Pressable, StyleSheet, View } from 'react-native';
import { component, radius } from '@cfa/tokens';
import { useTheme } from '@/theme/useTheme';
import { Icon, type IconName } from './Icon';

type Props = {
  icon: IconName;
  /** Required: icon-only buttons are always labelled (§5, §12). */
  accessibilityLabel: string;
  onPress: () => void;
  /** Over a photo, the map or a brand panel: DS white ground with a navy icon, in both themes. */
  floating?: boolean;
  color?: string;
  disabled?: boolean;
  /** For the end-to-end journey (Maestro). */
  testID?: string;
};

const size = component.iconButton.size;
const onMedia = component.button.onBrand;

/** DS IconButton (D84): 44 pill, sunken ground with an ink icon; white with navy over media. */
export function IconButton({ icon, accessibilityLabel, onPress, floating, color, disabled, testID }: Props) {
  const { c } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      testID={testID}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
    >
      <View style={[styles.box, { backgroundColor: floating ? onMedia.fill : c.surface2 }]}>
        <Icon
          name={icon}
          size={component.iconButton.iconSize}
          color={disabled ? c.label3 : (color ?? (floating ? onMedia.ink : c.label))}
        />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: {
    width: size,
    height: size,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
