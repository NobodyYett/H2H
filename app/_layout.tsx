import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { ThemeProvider } from '../src/theme/ThemeProvider';
import { useAppStore } from '../src/store/useAppStore';

export default function RootLayout() {
  const hydrate = useAppStore(state => state.hydrate);

  useEffect(() => {
    hydrate();
  }, []);

  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }}>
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
