import { Image, type ImageStyle, type StyleProp } from 'react-native';

// Trimmed from the brand owner's vector logo files (navy, transparent); tinted per use (D82).
const ART = {
  wordmark: { src: require('../../assets/brand/wordmark.png'), ratio: 600 / 99 },
  logo: { src: require('../../assets/brand/logo.png'), ratio: 600 / 277 },
  logoSlogan: { src: require('../../assets/brand/logo-slogan.png'), ratio: 720 / 380 },
  icon: { src: require('../../assets/brand/icon.png'), ratio: 300 / 441 },
} as const;

type Props = {
  kind: keyof typeof ART;
  /** The logo is one colour: navy, brand blue or white (brand book p14). */
  color: string;
  height: number;
  /** Read by screen readers; leave out when a visible "Khatwa" already says it. */
  label?: string;
  style?: StyleProp<ImageStyle>;
};

/** The Khatwa logo in one of its forms, at a set height. */
export function Logo({ kind, color, height, label, style }: Props) {
  const a = ART[kind];
  return (
    <Image
      source={a.src}
      style={[{ height, width: height * a.ratio, tintColor: color }, style]}
      resizeMode="contain"
      accessible={Boolean(label)}
      accessibilityRole={label ? 'image' : undefined}
      accessibilityLabel={label}
      accessibilityIgnoresInvertColors
    />
  );
}
