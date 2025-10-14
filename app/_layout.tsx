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
        <Stack.Screen name="on_game_screen" options={{ title: "Oyun Ekranı" }} />
        <Stack.Screen name="choice_right" options={{ title: "Doğru Seçim" }} />
        <Stack.Screen name="choice_wrong" options={{ title: "Yanlış Seçim" }} />
        <Stack.Screen name="spy_decision" options={{ title: "Casus Karar Veriyor" }} />
        <Stack.Screen name="false_spy_1" options={{ title: "Yanlış Seçim1" }} />
        <Stack.Screen name="false_spy_2" options={{ title: "Yanlış Seçim2" }} />
        <Stack.Screen name="who_is_spy" options={{ title: "Casus Kim?" }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
