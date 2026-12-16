import { Fragment, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { component, radius, space } from '@cfa/tokens';
import { useTheme } from '@/theme/useTheme';
import { Icon, type IconName } from './Icon';
import { T } from './T';

export type GroupedRow = {
  key: string;
  title: string;
  subtitle?: string;
  /** Trailing value, e.g. "English". */
  value?: string;
  icon?: IconName;
  onPress?: () => void;
  /** Replaces the chevron, e.g. a Switch. */
  trailing?: ReactNode;
  destructive?: boolean;
  /** Option lists in sheets (Language, Appearance): a check instead of the chevron. */
  selected?: boolean;
  /** With `selected`: several can be on at once (checkbox, not radio). */
  multiple?: boolean;
};

const g = component.groupedList;

export function GroupedList({ rows }: { rows: GroupedRow[] }) {
  const { c } = useTheme();
  return (
    // DS ListRow group (D84): surface, 1 px line edge, radius-card; brand-tint icon tiles; headline titles.
    <View style={[styles.list, { backgroundColor: c.surface, borderColor: c.separator }]}>
      {rows.map((row, i) => {
        const body = (
          <View style={styles.row}>
            {row.icon && (
              <View style={[styles.tile, { backgroundColor: c.brandTint }]}>
                <Icon name={row.icon} size={g.iconSize} color={c.brandText} />
              </View>
            )}
            <View style={styles.text}>
              <T variant="headline" color={row.destructive ? c.brandText : c.label}>
                {row.title}
              </T>
              {row.subtitle && (
                <T variant="subheadline" color={c.label2}>
                  {row.subtitle}
                </T>
              )}
            </View>
            {row.value && (
              <T variant="subheadline" color={c.label2}>
                {row.value}
              </T>
            )}
            {row.selected !== undefined
              ? row.selected && <Icon name="check" size={g.iconSize} color={c.label} />
              : (row.trailing ?? (row.onPress && <Icon name="forward" size={g.iconSize} color={c.label2} />))}
          </View>
        );
        return (
          <Fragment key={row.key}>
            {i > 0 && (
              <View
                style={[
                  styles.hairline,
                  { backgroundColor: c.separator, marginStart: row.icon ? g.separatorInset : g.padding },
                ]}
              />
            )}
            {row.onPress ? (
              <Pressable
                accessibilityRole={
                  row.selected === undefined ? 'button' : row.multiple ? 'checkbox' : 'radio'
                }
                accessibilityState={row.selected !== undefined ? { checked: row.selected } : undefined}
                onPress={row.onPress}
              >
                {body}
              </Pressable>
            ) : (
              body
            )}
          </Fragment>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { borderRadius: radius.md, borderWidth: 1, overflow: 'hidden' },
  row: {
    minHeight: g.rowMinHeight,
    paddingHorizontal: g.padding,
    paddingVertical: g.paddingVertical,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.space3,
  },
  tile: {
    width: g.iconTile,
    height: g.iconTile,
    borderRadius: g.iconTileRadius,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { flex: 1 },
  hairline: { height: 1 },
});
