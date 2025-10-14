import { useRouter } from 'expo-router';
import { Button, View } from 'react-native';


export default function Index() {
  const router = useRouter();

  return (
    <View>
      <Button
        title="Yeni Oyun"
        onPress={() => router.push('/game_lobby')}
      />
      <Button
        title="Kurallar"
        onPress={() => router.push('/rules')}
      />
      <Button
        title="Mekanlar"
        onPress={() => router.push('/places')}
      />
      <Button
        title="Ayarlar"
        onPress={() => router.push('/settings')}
      />
    </View>
  );
}

