import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useState } from 'react';
import { StyleSheet, View, type ImageSourcePropType } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { component } from '@cfa/tokens';
import { useA11y } from '@/theme/useA11y';

const sp = component.splash;

// Pieces cut from the owner's vector logo files; boxes are fractions of the whole figure / wordmark.
// The figure's body turned a quarter left is exactly the wordmark's K, which is the whole idea (D83).
const FIGURE_RATIO = 264 / 388; // width / height
const WORD_RATIO = 149 / 900; // height / width
const HEAD = { src: require('../../assets/brand/splash/head.png'), x: 0.3144, y: 0, w: 0.3712, h: 0.2603 };
const BODY = { src: require('../../assets/brand/splash/body.png'), x: 0, y: 0.3325, w: 1, h: 0.6675 };
const LETTERS = [
  { src: require('../../assets/brand/splash/k.png'), x: 0, y: 0.0134, w: 0.1567, h: 0.9664 },
  { src: require('../../assets/brand/splash/h.png'), x: 0.17, y: 0.0134, w: 0.1511, h: 0.9664 },
  { src: require('../../assets/brand/splash/a1.png'), x: 0.3378, y: 0, w: 0.1456, h: 0.9799 },
  { src: require('../../assets/brand/splash/t.png'), x: 0.4867, y: 0.0201, w: 0.1322, h: 0.9597 },
  { src: require('../../assets/brand/splash/w.png'), x: 0.6256, y: 0.0201, w: 0.2144, h: 0.9799 },
  { src: require('../../assets/brand/splash/a2.png'), x: 0.8544, y: 0, w: 0.1456, h: 0.9799 },
];

// Everything is placed relative to the screen's centre, where the native splash drew the figure.
const F = sp.figure;
const FW = F * FIGURE_RATIO;
const WW = sp.wordmark;
const WH = WW * WORD_RATIO;
const box = (
  b: { x: number; y: number; w: number; h: number },
  left: number,
  top: number,
  w: number,
  h: number,
) => ({ left: left + b.x * w, top: top + b.y * h, width: b.w * w, height: b.h * h });
const head = box(HEAD, -FW / 2, -F / 2, FW, F);
const body = box(BODY, -FW / 2, -F / 2, FW, F);
const letters = LETTERS.map((l) => box(l, -WW / 2, -WH / 2, WW, WH));
const k = letters[0]!;
// The body travels from where it stands to the K, turning a quarter left and shrinking to the K's height.
const MOVE_X = k.left + k.width / 2 - (body.left + body.width / 2);
const MOVE_Y = k.top + k.height / 2 - (body.top + body.height / 2);
const BODY_SCALE = k.height / body.width;

/** Timeline, as fractions of `morphMs`. Exported for the test. */
export const SPLASH_STEPS = {
  headOut: [0.08, 0.28],
  turn: [0.15, 0.55],
  swap: [0.55, 0.62],
  letters: [0.58, 0.95],
};
// HATWA slides out from behind the K's right edge as one piece, clipped there so nothing shows to its left.
const DRAWER = { left: k.left + k.width, top: -WH / 2, width: WW / 2 - (k.left + k.width), height: WH };

const Piece = ({ src, style }: { src: ImageSourcePropType; style: object }) => (
  <Animated.Image source={src} style={[styles.piece, style]} resizeMode="stretch" />
);

/**
 * The opening animation over the app (owner, D83): the white Khatwa figure on Process Blue (the native splash
 * hands over on the same frame), its head drops away, its body tips a quarter turn into the K, then H A T W A
 * slide out from behind the K to spell KHATWA, and the whole layer fades to the app. Reduce Motion: the wordmark, still.
 * Touches pass through and screen readers skip it, so it never blocks the app or the e2e journey.
 */
export function SplashIntro({ onDone, waitFor }: { onDone: () => void; waitFor?: () => Promise<unknown> }) {
  const { reduceMotion } = useA11y();
  const p = useSharedValue(reduceMotion ? 1 : 0);
  const fade = useSharedValue(1);
  const [held, setHeld] = useState(false);
  const [loaded, setLoaded] = useState(!waitFor);

  useEffect(() => {
    const morph = reduceMotion ? 0 : sp.morphMs;
    if (!reduceMotion) p.set(withTiming(1, { duration: morph, easing: Easing.inOut(Easing.cubic) }));
    // waitFor starts only once the morph has played, so it never competes with the animation's own pieces (D97).
    const start = setTimeout(() => void waitFor?.().finally(() => setLoaded(true)), morph);
    const hold = setTimeout(() => setHeld(true), morph + sp.holdMs);
    return () => {
      clearTimeout(start);
      clearTimeout(hold);
    };
    // Plays once, on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // After the animation the wordmark stays until waitFor settles, then fades as before (D97).
  useEffect(() => {
    if (!held || !loaded) return;
    fade.set(withTiming(0, { duration: sp.fadeMs }));
    const done = setTimeout(onDone, sp.fadeMs);
    return () => clearTimeout(done);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [held, loaded]);

  const layer = useAnimatedStyle(() => ({ opacity: fade.get() }));
  const headStyle = useAnimatedStyle(() => {
    const [a, b] = SPLASH_STEPS.headOut;
    return {
      opacity: interpolate(p.get(), [a!, b!], [1, 0], 'clamp'),
      transform: [
        { translateY: interpolate(p.get(), [a!, b!], [0, F * 0.08], 'clamp') },
        { scale: interpolate(p.get(), [a!, b!], [1, 0.6], 'clamp') },
      ],
    };
  });
  const bodyStyle = useAnimatedStyle(() => {
    const [a, b] = SPLASH_STEPS.turn;
    const [c, d] = SPLASH_STEPS.swap;
    const t = interpolate(p.get(), [a!, b!], [0, 1], 'clamp');
    return {
      opacity: interpolate(p.get(), [c!, d!], [1, 0], 'clamp'),
      transform: [
        { translateX: t * MOVE_X },
        { translateY: t * MOVE_Y },
        { rotate: `${-90 * t}deg` },
        { scale: 1 + t * (BODY_SCALE - 1) },
      ],
    };
  });
  const drawerStyle = useAnimatedStyle(() => {
    const [a, b] = SPLASH_STEPS.letters;
    return { transform: [{ translateX: interpolate(p.get(), [a!, b!], [-DRAWER.width, 0], 'clamp') }] };
  });
  const kStyle = useAnimatedStyle(() => {
    const [c, d] = SPLASH_STEPS.swap;
    return { opacity: interpolate(p.get(), [c!, d!], [0, 1], 'clamp') };
  });

  return (
    <Animated.View
      testID="splash-intro"
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      onLayout={() => void SplashScreen.hideAsync()}
      style={[StyleSheet.absoluteFill, styles.layer, layer]}
    >
      <View style={styles.centre}>
        <Piece src={HEAD.src} style={[head, headStyle]} />
        <Piece src={BODY.src} style={[body, bodyStyle]} />
        <Piece src={LETTERS[0]!.src} style={[k, kStyle]} />
        <View style={[styles.drawer, DRAWER]}>
          <Animated.View style={[StyleSheet.absoluteFill, drawerStyle]}>
            {letters.slice(1).map((b, n) => (
              <Piece
                key={n}
                src={LETTERS[n + 1]!.src}
                style={{ ...b, left: b.left - DRAWER.left, top: b.top - DRAWER.top }}
              />
            ))}
          </Animated.View>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  layer: { backgroundColor: sp.bg, zIndex: 1000 },
  centre: { position: 'absolute', left: '50%', top: '50%', width: 0, height: 0 },
  piece: { position: 'absolute', tintColor: sp.ink },
  drawer: { position: 'absolute', overflow: 'hidden' },
});
