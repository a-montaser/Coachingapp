import { Pressable, StyleSheet, View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import { component, radius, touch } from '@cfa/tokens';
import { useTheme } from '@/theme/useTheme';
import { GlassLens, useGlassLens } from './GlassLens';
import { T } from './T';

type Props = {
  segments: string[];
  selectedIndex: number;
  onChange: (index: number) => void;
  accessibilityLabel: string;
};

const seg = component.segmented;

/**
 * Navigation layer only: List/Map, Upcoming/Past, Workshops/1:1 lessons, session type (§5).
 * The selected thumb is the iOS 26 lens (D49): it swells under the finger, can be dragged across and
 * springs onto the segment it is let go on.
 */
export function SegmentedControl({ segments, selectedIndex, onChange, accessibilityLabel }: Props) {
  const { c } = useTheme();
  const lens = useGlassLens({
    count: segments.length,
    index: selectedIndex,
    inset: seg.padding,
    onChange,
  });
  return (
    // DS SegmentedControl (D84): sunken track; the chosen segment is a surface pill with a control-border edge.
    <View style={[styles.box, { backgroundColor: c.surface2 }]}>
      <GestureDetector gesture={lens.gesture}>
        <View
          accessibilityRole="tablist"
          accessibilityLabel={accessibilityLabel}
          style={styles.track}
          onLayout={lens.onLayout}
        >
          <GlassLens
            lens={lens}
            radius={radius.pill}
            top={seg.padding}
            bottom={seg.padding}
            fill={c.surface}
            border={c.controlBorder}
            borderWidth={seg.outline}
          />
          {segments.map((label, i) => {
            const selected = i === selectedIndex;
            return (
              // Touch is the lens's gesture; the Pressable keeps VoiceOver and Switch Control activation.
              <Pressable
                key={label}
                accessibilityRole="tab"
                accessibilityState={{ selected }}
                onPress={() => onChange(i)}
                hitSlop={(touch - seg.height) / 2}
                style={styles.segment}
              >
                <T
                  fit={1}
                  variant="subheadline"
                  weight={selected ? seg.selectedWeight : seg.weight}
                  color={selected ? c.label : c.label2}
                  numberOfLines={1}
                >
                  {label}
                </T>
              </Pressable>
            );
          })}
        </View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: radius.pill },
  track: { flexDirection: 'row', minHeight: seg.height, padding: seg.padding },
  segment: { flex: 1, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center' },
});
