import { useTranslation } from 'react-i18next';
import { StyleSheet, TextInput, View } from 'react-native';
import { face } from './T';
import { component, radius, space, type as scale } from '@cfa/tokens';
import { useTheme } from '@/theme/useTheme';
import { Icon } from './Icon';
import { IconButton } from './IconButton';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  /** Per category (§7.4). */
  placeholder: string;
  onFocus?: () => void;
  autoFocus?: boolean;
  /** On Home's navy band: a white field (DS on-brand) so it reads on navy in both themes. */
  onBand?: boolean;
};

const s = component.searchField;

export function SearchField({ value, onChangeText, placeholder, onFocus, autoFocus, onBand = false }: Props) {
  const { c } = useTheme();
  const { t } = useTranslation();
  const ink = onBand ? component.button.onBrand.ink : c.label;
  const row = (
    <View style={styles.row}>
      <Icon name="search" size={s.iconSize} color={onBand ? ink : c.label2} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onFocus={onFocus}
        autoFocus={autoFocus}
        placeholder={placeholder}
        placeholderTextColor={c.label2}
        accessibilityLabel={placeholder}
        returnKeyType="search"
        style={[styles.input, scale.body, face('body'), { color: ink }]}
      />
      {value.length > 0 && (
        <IconButton
          icon="clear"
          accessibilityLabel={t('common.clear')}
          onPress={() => onChangeText('')}
          color={c.label2}
        />
      )}
    </View>
  );
  // DS SearchField (D84): sunken, 1.5 control-border, pill, 44.
  return (
    <View
      style={[
        styles.field,
        onBand
          ? { backgroundColor: component.button.onBrand.fill }
          : {
              backgroundColor: c.surface2,
              borderWidth: component.textField.outline,
              borderColor: c.controlBorder,
            },
      ]}
    >
      {row}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { minHeight: s.height, borderRadius: radius.pill, justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', paddingStart: s.padding, gap: space.space2 },
  // Height comes from the field; the input fills it so the whole capsule is a 44 pt target.
  input: { flex: 1, minHeight: s.height, paddingVertical: 0, textAlign: 'auto' },
});
