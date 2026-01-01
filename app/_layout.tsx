import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { ThemeProvider } from '../src/theme/ThemeProvider';
import { useAppStore } from '../src/store/useAppStore';

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();
  const hydrate = useAppStore(state => state.hydrate);
  const hasCompletedOnboarding = useAppStore(state => state.hasCompletedOnboarding);
  const isHydrated = useAppStore(state => state.isHydrated);

  useEffect(() => {
    hydrate();
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    const inOnboarding = segments[0] === 'onboarding';

    if (!hasCompletedOnboarding && !inOnboarding) {
      router.replace('/onboarding');
    } else if (hasCompletedOnboarding && inOnboarding) {
      router.replace('/(tabs)/home');
    }
  }, [isHydrated, hasCompletedOnboarding, segments]);

  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="categories/index" />
        <Stack.Screen name="settings" />
        <Stack.Screen 
          name="prompt/[id]" 
          options={{
            presentation: 'modal',
            headerShown: false,
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}
