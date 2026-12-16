import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { component, radius, space, touch } from '@cfa/tokens';
import { useTheme } from '@/theme/useTheme';
import { T } from './T';

export type ButtonVariant = 'primary' | 'secondary' | 'plain' | 'destructive' | 'destructiveFilled';

type Props = {
  /** Name the outcome: "Book a session", "Pay 585 EGP" (§5, §11). */
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: 'regular' | 'small';
  disabled?: boolean;
  /** Shown under a disabled button: why it can't be used yet, e.g. "Pick a time to continue" (DS Button). */
  reason?: string;
  /** Inline spinner, e.g. "Processing" on Review & pay (§7.9). */
  busy?: boolean;
  accessibilityHint?: string;
  /** On a brand panel or a photo (Welcome's Sign in, the booking map): DS on-brand, white with navy text. */
  overMedia?: boolean;
  /** For end-to-end tests where two buttons share a label (e.g. Cancel booking on a page and its sheet). */
  testID?: string;
};

const b = component.button;

export function Button({
  label,
  onPress,
  variant = 'plain',
  size = 'regular',
  disabled = false,
  reason,
  busy = false,
  accessibilityHint,
  overMedia = false,
  testID,
}: Props) {
  const { c } = useTheme();
  const small = size === 'small';
  const height = small ? b.smallHeight : b.height;
  const inactive = disabled || busy;
  // DS Button (D84): primary = action, secondary = control-border outline, plain = quiet (brand tint),
  // destructive = the text variant (never red), on-brand = white with navy text.
  const onBrand = !disabled && overMedia;
  const color = disabled
    ? c.label3
    : onBrand
      ? b.onBrand.ink
      : variant === 'primary'
        ? c.onBrand
        : c.brandText;
  const fill = disabled
    ? c.surface2
    : onBrand
      ? b.onBrand.fill
      : variant === 'primary'
        ? c.brand
        : variant === 'plain' || variant === 'destructiveFilled'
          ? c.brandTint
          : undefined;
  const outline = !disabled && !onBrand && variant === 'secondary';

  const content = (
    <View
      style={[styles.content, { minHeight: height, paddingHorizontal: small ? b.smallPadding : b.padding }]}
    >
      {busy && <ActivityIndicator color={color} />}
      <T
        fit={2}
        variant={small ? 'subheadline' : 'headline'}
        weight={b.weight}
        color={color}
        style={styles.label}
      >
        {label}
      </T>
    </View>
  );

  const button = (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={disabled && reason ? reason : accessibilityHint}
      accessibilityState={{ disabled: inactive, busy }}
      disabled={inactive}
      onPress={onPress}
      hitSlop={(touch - height) / 2 > 0 ? (touch - height) / 2 : undefined}
      style={({ pressed }) => [
        { backgroundColor: fill, borderRadius: radius.pill },
        outline && { borderWidth: b.outline, borderColor: c.controlBorder },
        pressed && styles.pressed,
      ]}
    >
      {content}
    </Pressable>
  );
  if (!disabled || !reason) return button;
  return (
    <View>
      {button}
      {/* Announced through the button's hint, so hidden from the screen reader here. */}
      <T
        variant="footnote"
        color={c.label2}
        style={styles.reason}
        accessibilityElementsHidden
        importantForAccessibility="no"
      >
        {reason}
      </T>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space.space2 },
  label: { textAlign: 'center' },
  reason: { textAlign: 'center', marginTop: b.reasonGap },
  pressed: { opacity: 0.85, transform: [{ scale: 0.97 }] },
});
