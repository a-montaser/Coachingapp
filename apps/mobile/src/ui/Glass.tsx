import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { component } from '@cfa/tokens';
import { useA11y } from '@/theme/useA11y';
import { useTheme } from '@/theme/useTheme';

type Props = {
  radius: number;
  /** The one primary action per screen (§4.2). */
  prominent?: boolean;
  style?: StyleProp<ViewStyle>;
  children?: ReactNode;
};

/**
 * The navigation-layer surface (bars, fields, chrome buttons). Khatwa is flat (D82): a solid glass-frosted
 * fill with a glass-stroke hairline, no blur, Liquid Glass or sheen. The name stays so the call sites read
 * as "chrome", not content.
 */
export function Glass({ radius, prominent = false, style, children }: Props) {
  const { c } = useTheme();
  const { increaseContrast } = useA11y();
  const g = component.glass;
  const border = increaseContrast
    ? { borderWidth: g.contrastRim, borderColor: c.label }
    : prominent
      ? { borderWidth: g.frostedProminentBorder, borderColor: c.glassLabel }
      : { borderWidth: g.rim, borderColor: c.glassStroke };
  return (
    <View style={[{ borderRadius: radius, backgroundColor: c.glassFrosted }, border, style]}>{children}</View>
  );
}
