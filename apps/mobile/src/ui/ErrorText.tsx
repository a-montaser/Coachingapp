import { StyleSheet, View } from 'react-native';
import { component, space } from '@cfa/tokens';
import { useTheme } from '@/theme/useTheme';
import { Icon } from './Icon';
import { T } from './T';

/** DS field error (D84): an info icon and the words in notice ink, no red. */
export function ErrorText({ children, urgent = false }: { children: string; urgent?: boolean }) {
  const { c } = useTheme();
  return (
    <View style={styles.row}>
      <Icon name="info" size={component.notice.iconSize} color={c.label} />
      <T
        variant="footnote"
        color={c.label}
        style={styles.text}
        accessibilityLiveRegion={urgent ? 'assertive' : 'polite'}
      >
        {children}
      </T>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: space.space1, alignItems: 'flex-start' },
  text: { flex: 1 },
});
