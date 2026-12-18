import { useState } from 'react';
import { View } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { SplashIntro } from '@/ui/SplashIntro';
import { Slot } from 'expo-router';
import { useFonts } from 'expo-font';
import { QueryClientProvider } from '@tanstack/react-query';
import { font } from '@cfa/tokens';
import { queryClient } from '@/data/queryClient';

void SplashScreen.preventAutoHideAsync();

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
        {intro && <SplashIntro onDone={() => setIntro(false)} />}
      </View>
    </QueryClientProvider>
  );
}
