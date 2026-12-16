import { QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { LogBox, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { font } from '@cfa/tokens';
import { useProfile, useSession } from '@/data/auth';
import { useApplyDraftAfterSignUp } from '@/data/onboarding';
import { queryClient } from '@/data/queryClient';
import { useIsRTL } from '@/i18n';
import { useSettings } from '@/theme/settings';
import { useApplyThemeOverride, useTheme } from '@/theme/useTheme';
import { useSheetOptions } from '@/ui/Sheet';
import { SplashIntro } from '@/ui/SplashIntro';
import { Toast, useToast } from '@/ui/Toast';

// Khatwa's All Round Gothic (D82). The trial files are git-ignored: without them (CI) Metro returns an
// empty module and the app keeps the system font (metro.config.js); T falls back when a face isn't loaded.
const BRAND_FONTS = Object.fromEntries(
  [
    [font.book, require('../../assets/fonts/AllRoundGothic-Book.otf')],
    [font.demi, require('../../assets/fonts/AllRoundGothic-Demi.otf')],
  ].filter(([, file]) => typeof file === 'number'),
) as Record<string, number>;

// The native splash (the figure on blue) stays up until the opening animation draws its first frame (D83).
void SplashScreen.preventAutoHideAsync();

// CI end-to-end runs (T20): dev warning boxes must not cover the buttons Maestro taps.
if (process.env.EXPO_PUBLIC_E2E === '1') LogBox.ignoreAllLogs();

/**
 * The journey gate: signed out → Welcome (then onboarding, then sign-up, D34); signed in but not
 * onboarded → Interests; otherwise the tabs. Screens pushed above the tabs (instructor, workshop, book…) hide the tab bar.
 */
function RootNavigator() {
  const { c } = useTheme();
  const sheet = useSheetOptions();
  const direction = useIsRTL() ? 'rtl' : 'ltr';
  const { session, loading } = useSession();
  const profile = useProfile(session?.user.id);
  const applying = useApplyDraftAfterSignUp(session?.user.id, profile.data);
  if (loading || (session && profile.isLoading) || applying) return null;
  const signedIn = Boolean(session);
  const onboarded = Boolean(profile.data?.onboarded_at);

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.bg, direction } }}>
      {/* SDK 58 no longer falls back on its own when a guard fails (D73): each group says where to go. */}
      <Stack.Protected guard={!signedIn} redirectTo="/">
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
      <Stack.Protected guard={signedIn && onboarded} redirectTo={signedIn ? '/categories' : '/welcome'}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="favourites" />
        <Stack.Screen name="credit" />
        <Stack.Screen name="preferences" />
        <Stack.Screen name="instructor/[id]" />
        <Stack.Screen name="workshop/[id]" />
        <Stack.Screen name="book/[offeringId]" />
        <Stack.Screen name="review" />
        <Stack.Screen name="demo-checkout" options={sheet} />
        <Stack.Screen name="confirmed/[ref]" options={{ gestureEnabled: false }} />
        <Stack.Screen name="remind/[ref]" options={sheet} />
        {/* Sized to its content: at the half detent a small Android screen cut off "Send rating" (T13). */}
        <Stack.Screen name="rate/[ref]" options={{ ...sheet, sheetAllowedDetents: 'fitToContents' }} />
        <Stack.Screen name="booking/[ref]" />
        <Stack.Screen name="chat/[threadId]" />
        <Stack.Screen name="bookings-filter" options={sheet} />
        {/* Sized to its content so both buttons always show; at the half detent Android cut off "Cancel". */}
        <Stack.Screen name="cancel/[ref]" options={{ ...sheet, sheetAllowedDetents: 'fitToContents' }} />
        <Stack.Screen name="reschedule/[ref]" />
        <Stack.Screen name="language" options={sheet} />
        <Stack.Screen name="appearance" options={sheet} />
        {/* Sized to its content: the half detent left a band of empty sheet under "Stay signed in". */}
        <Stack.Screen name="sign-out" options={{ ...sheet, sheetAllowedDetents: 'fitToContents' }} />
        <Stack.Screen name="filters" options={sheet} />
        <Stack.Screen name="sort" options={sheet} />
      </Stack.Protected>
      {/* Open to everyone: new learners onboard before sign-up (D34), signed-in ones who never finished
          land here, and Profile reopens steps 1–2. Listed after the tabs so an onboarded learner lands Home. */}
      <Stack.Screen name="(onboarding)" />
      <Stack.Screen name="gallery" />
      <Stack.Screen name="gallery-sheet" options={sheet} />
    </Stack>
  );
}

function AppToast() {
  const { message, hide } = useToast();
  return <Toast message={message ?? ''} icon="check" visible={Boolean(message)} onHide={hide} />;
}

export default function RootLayout() {
  useApplyThemeOverride();
  const { scheme } = useTheme();
  const direction = useIsRTL() ? 'rtl' : 'ltr';
  // Wait for saved theme/language/category so the first frame is already right (R3.2).
  const [hydrated, setHydrated] = useState(useSettings.persist.hasHydrated());
  useEffect(() => useSettings.persist.onFinishHydration(() => setHydrated(true)), []);
  const [fontsLoaded, fontError] = useFonts(BRAND_FONTS);
  const [intro, setIntro] = useState(true);
  if ((!fontsLoaded && !fontError) || !hydrated) return null;
  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView style={[styles.root, { direction }]}>
        <StatusBar style={intro || scheme === 'dark' ? 'light' : 'dark'} />
        <RootNavigator />
        <AppToast />
        {intro && <SplashIntro onDone={() => setIntro(false)} />}
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({ root: { flex: 1 } });
