import type { ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  View,
  type AccessibilityActionInfo,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { radius } from '@cfa/tokens';
import { useTheme } from '@/theme/useTheme';

type Props = {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  accessibilityLabel?: string;
  /** Extra VoiceOver actions on a pressable card, e.g. "Add to favourites" (R3.1). */
  accessibilityActions?: AccessibilityActionInfo[];
  onAccessibilityAction?: (name: string) => void;
};

/** DS Card (D84): surface with a 1 px line edge, radius 20, no shadow. */
export function Card({
  children,
  style,
  onPress,
  accessibilityLabel,
  accessibilityActions,
  onAccessibilityAction,
}: Props) {
  const { c } = useTheme();
  // The outer view draws the edge; the inner one clips photos to the card's corners.
  const look = [styles.card, { backgroundColor: c.surface, borderColor: c.separator }];
  const inner = <View style={[styles.clip, style]}>{children}</View>;
  if (!onPress) return <View style={look}>{inner}</View>;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityActions={accessibilityActions}
      onAccessibilityAction={(e) => onAccessibilityAction?.(e.nativeEvent.actionName)}
      onPress={onPress}
      style={({ pressed }) => [look, pressed && styles.pressed]}
    >
      {inner}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.md, borderWidth: 1 },
  clip: { borderRadius: radius.md, overflow: 'hidden' },
  pressed: { opacity: 0.85 },
});
