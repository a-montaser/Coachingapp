import { radius } from '@cfa/tokens';
import { useIsRTL } from '@/i18n';
import { useTheme } from '@/theme/useTheme';

/**
 * §4.4, §8 Sheets are native form sheets with solid glass-frosted content (flat, D82).
 * Use as Stack.Screen options for a sheet route.
 */
export function useSheetOptions() {
  const { c } = useTheme();
  const direction = useIsRTL() ? ('rtl' as const) : ('ltr' as const);
  return {
    presentation: 'formSheet' as const,
    sheetGrabberVisible: true,
    sheetCornerRadius: radius.lg,
    sheetAllowedDetents: [0.5, 1],
    contentStyle: { backgroundColor: c.glassFrosted, direction },
  };
}
