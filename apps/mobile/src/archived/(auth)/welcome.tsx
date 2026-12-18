import { router } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { component, layout, radius, space } from '@cfa/tokens';
import { useTheme } from '@/theme/useTheme';
import { Button } from '@/ui/Button';
import { Logo } from '@/ui/Logo';
import { T } from '@/ui/T';

/** §7.1 Welcome: the full Khatwa logo with its slogan on a brand panel (D82). */
export default function Welcome() {
  const { c } = useTheme();
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const w = component.welcome;
  return (
    <View style={[styles.screen, { backgroundColor: c.surface }]}>
      {/* DS brand panel (D84): Process Blue with the white logo, the same in both themes. */}
      <View style={[styles.hero, { backgroundColor: component.splash.bg }]}>
        <Logo kind="logoSlogan" color={component.splash.ink} height={w.logoHeight} label={t('brand.logo')} />
      </View>
      <View style={[styles.top, { top: insets.top + space.space2 }]}>
        <Button
          label={t('auth.signIn')}
          size="small"
          variant="secondary"
          overMedia
          onPress={() => router.push({ pathname: '/sign-up', params: { signIn: '1' } })}
        />
      </View>
      <View
        style={[styles.panel, { backgroundColor: c.surface, paddingBottom: insets.bottom + space.space4 }]}
      >
        <T variant="brandHero" accessibilityRole="header">
          {t('auth.welcomeHeadline')}
        </T>
        <T variant="callout" color={c.label2}>
          {t('auth.welcomeBody')}
        </T>
        {/* New learners pick interests first and create the account last (D34); "Sign in" goes straight to the phone. */}
        <Button label={t('auth.getStarted')} variant="primary" onPress={() => router.push('/categories')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  // The brand panel takes whatever the text leaves, so small screens keep the headline on white (CI, 16 Dec).
  hero: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  top: {
    position: 'absolute',
    start: layout.sideMargin,
    end: layout.sideMargin,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  panel: {
    marginTop: -radius.lg,
    borderTopStartRadius: radius.lg,
    borderTopEndRadius: radius.lg,
    padding: space.space6,
    gap: space.space4,
    justifyContent: 'flex-end',
  },
});
