import { useState } from 'react';
import { View } from 'react-native';
import { Asset } from 'expo-asset';
import * as SplashScreen from 'expo-splash-screen';
import { SplashIntro } from '@/ui/SplashIntro';
import { Slot } from 'expo-router';
import { useFonts } from 'expo-font';
import { QueryClientProvider } from '@tanstack/react-query';
import { font } from '@cfa/tokens';
import { queryClient } from '@/data/queryClient';
import { photos } from '@/walkthrough/catalog';

void SplashScreen.preventAutoHideAsync();

// Expo Go fetches each photo from Metro the first time it shows. Asset.loadAsync saves them on the phone, and
// from then on require() resolves to that local copy, so the dashboard opens with its pictures in (D97).
// shortcut: 20 s cap so a very slow phone still gets in; photos that miss it load in place as before.
const preloadPhotos = () =>
  Promise.race([
    Asset.loadAsync(Object.values(photos)).catch(() => undefined),
    new Promise((done) => setTimeout(done, 20000)),
  ]);

const faces = Object.fromEntries(
  [
    [font.book, require('../../assets/fonts/AllRoundGothic-Book.otf')],
    [font.demi, require('../../assets/fonts/AllRoundGothic-Demi.otf')],
  ].filter(([, file]) => typeof file === 'number'),
) as Record<string, number>;

export default function Layout() {
  const [intro, setIntro] = useState(true);
  const [ready, error] = useFonts(faces);
  if (!ready && !error) return null;
  return (
    <QueryClientProvider client={queryClient}>
      <View style={{ flex: 1 }}>
        <Slot />
        {intro && <SplashIntro waitFor={preloadPhotos} onDone={() => setIntro(false)} />}
      </View>
    </QueryClientProvider>
  );
}
