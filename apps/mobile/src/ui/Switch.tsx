import { Switch as NativeSwitch } from 'react-native';
import { useTheme } from '@/theme/useTheme';

type Props = { value: boolean; onValueChange: (on: boolean) => void; accessibilityLabel: string };

/** Native switch, on = brand blue (D82: no green). */
export function Switch({ value, onValueChange, accessibilityLabel }: Props) {
  const { c } = useTheme();
  return (
    <NativeSwitch
      value={value}
      onValueChange={onValueChange}
      accessibilityLabel={accessibilityLabel}
      trackColor={{ true: c.brand, false: c.surface2 }}
      ios_backgroundColor={c.surface2}
    />
  );
}
