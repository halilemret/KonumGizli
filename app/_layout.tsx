import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="game_lobby" options={{ title: "Lobi" }} />
        <Stack.Screen name="rules" options={{ title: "Kurallar" }} />
        <Stack.Screen name="settings" options={{ title: "Ayarlar" }} />
        <Stack.Screen name="places" options={{ title: "Mekanlar" }} />
        <Stack.Screen name="role_cards" options={{ title: "Rol Kartları" }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
