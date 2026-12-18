import { Switch as NativeSwitch } from 'react-native';
import { component } from '@cfa/tokens';
import { useTheme } from '@/theme/useTheme';

type Props = { value: boolean; onValueChange: (on: boolean) => void; accessibilityLabel: string };

/** The archived settings switch keeps its original blue on state. */
export function Switch({ value, onValueChange, accessibilityLabel }: Props) {
  const { c } = useTheme();
  return (
    <NativeSwitch
      value={value}
      onValueChange={onValueChange}
      accessibilityLabel={accessibilityLabel}
      trackColor={{ true: c.success, false: c.controlBorder }}
      ios_backgroundColor={c.controlBorder}
      thumbColor={value ? c.onBrand : component.button.onBrand.fill}
    />
  );
}
