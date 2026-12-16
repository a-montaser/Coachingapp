import type { ComponentProps } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { component, radius, space, type as scale } from '@cfa/tokens';
import { useTheme } from '@/theme/useTheme';
import { ErrorText } from './ErrorText';
import { face, T } from './T';

type Props = Omit<ComponentProps<typeof TextInput>, 'style'> & {
  /** Shown above the field and read as its name; omit for a placeholder-only field (Book's note). */
  label?: string;
  /** Inline error under the field (and the field's hint for VoiceOver). */
  error?: string | null;
};

/** DS TextField (D84): sunken pill with a control-border edge (radius-card when multi-line); 2.5 ink ring on error. */
export function TextField({ label, error, multiline, placeholder, ...input }: Props) {
  const { c } = useTheme();
  return (
    <View style={styles.wrap}>
      {label && (
        <T variant="footnote" color={c.label2}>
          {label}
        </T>
      )}
      <TextInput
        {...input}
        multiline={multiline}
        placeholder={placeholder}
        accessibilityLabel={label ?? placeholder}
        accessibilityHint={error ?? undefined}
        placeholderTextColor={c.label3}
        style={[
          styles.input,
          scale.body,
          face('body'),
          multiline && styles.multi,
          {
            backgroundColor: c.surface2,
            color: c.label,
            borderWidth: error ? f.errorRing : f.outline,
            borderColor: error ? c.label : c.controlBorder,
          },
        ]}
      />
      {error && <ErrorText>{error}</ErrorText>}
    </View>
  );
}

const f = component.textField;

const styles = StyleSheet.create({
  wrap: { gap: space.space2 },
  input: {
    minHeight: f.height,
    borderRadius: radius.pill,
    paddingHorizontal: space.space4,
    textAlign: 'auto',
  },
  multi: {
    borderRadius: radius.md,
    minHeight: component.noteField.minHeight,
    paddingVertical: space.space4,
    textAlignVertical: 'top',
  },
});
