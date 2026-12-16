import { useEffect } from 'react';
import { create } from 'zustand';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';
import Animated, { SlideInUp, SlideOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { component, layout, motion, radius, space } from '@cfa/tokens';
import { useA11y } from '@/theme/useA11y';
import { useTheme } from '@/theme/useTheme';
import { Icon, type IconName } from './Icon';
import { T } from './T';

/** The app's one toast (root layout): screens call `showToast` after an action, e.g. a cancellation. */
export const useToast = create<{ message: string | null; hide: () => void }>()((set) => ({
  message: null,
  hide: () => set({ message: null }),
}));
export const showToast = (message: string) => useToast.setState({ message });

type Props = { message: string; icon?: IconName; visible: boolean; onHide: () => void };

/** §8 toast near the top, holds ~2.6 s, announced to VoiceOver; it looks like a DS Notice (D84). */
export function Toast({ message, icon, visible, onHide }: Props) {
  const { c } = useTheme();
  const { reduceMotion } = useA11y();
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (!visible) return;
    AccessibilityInfo.announceForAccessibility(message);
    const id = setTimeout(onHide, motion.toastHoldMs);
    return () => clearTimeout(id);
  }, [visible, message, onHide]);

  if (!visible) return null;
  // Slide, not fade: fading a parent of native glass breaks the material (DECISIONS D20).
  return (
    <Animated.View
      entering={reduceMotion ? undefined : SlideInUp}
      exiting={reduceMotion ? undefined : SlideOutUp}
      pointerEvents="none"
      style={[styles.wrap, { top: insets.top + space.space2 }]}
    >
      <View style={[styles.row, { backgroundColor: c.brandTint }]} accessibilityLiveRegion="polite">
        <Icon name={icon ?? 'info'} size={component.notice.iconSize} color={c.label} />
        <T variant="callout" color={c.label} style={styles.text}>
          {message}
        </T>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', start: layout.sideMargin, end: layout.sideMargin, alignItems: 'center' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.space2,
    borderRadius: radius.md,
    paddingHorizontal: component.notice.padH,
    paddingVertical: component.notice.padV,
  },
  text: { flexShrink: 1 },
});
