import { StyleSheet, View } from 'react-native';
import { component, space } from '@cfa/tokens';
import { useTheme } from '@/theme/useTheme';
import { Icon } from './Icon';
import { T } from './T';

/** An inline error under a field or action: alert icon + words, no red (D82). */
export function ErrorText({ children, urgent = false }: { children: string; urgent?: boolean }) {
  const { c } = useTheme();
  return (
    <View style={styles.row}>
      <Icon name="alert" size={component.notice.iconSize} color={c.danger} />
      <T
        variant="footnote"
        color={c.danger}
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
