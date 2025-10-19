// app/index.tsx (GÜNCEL VERSİYON)

import { useRouter } from 'expo-router';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native'; // 'Text' import edildi

// Kendi AppButton bileşenimizi import ediyoruz
import AppButton from './AppButton';

export default function Index() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      
      {/* İsteğe bağlı: Oyunun logosu veya ana başlığı buraya gelebilir */}
      <Text style={styles.appTitle}>Konum Gizli.</Text> 

      <View style={styles.menuContainer}>
        
        {/* === YENİ OYUN BUTONU === */}
        {/* 'type' prop'u ile 'highlight' stilini uyguluyoruz */}
        <AppButton
          title="Yeni Oyun"
          onPress={() => router.push('/game_lobby')}
          type="highlight" // Burası önemli!
        />
        
        {/* Diğer butonlar 'type' belirtilmediği için varsayılan 'primary' stilini alacak */}
        <AppButton
          title="Kurallar"
          onPress={() => router.push('/rules')}
        />
        <AppButton
          title="Mekanlar"
          onPress={() => router.push('/places')}
        />
        <AppButton
          title="Ayarlar"
          onPress={() => router.push('/settings')}
        />

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#6D4C41', // Koyu kahve arka plan
    justifyContent: 'center', // İçeriği dikeyde ortala
    alignItems: 'center', // İçeriği yatayda ortala (başlık ve butonlar için)
  },
  appTitle: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#F5E8C7', // Uygulama başlığı için açık krem metin
    marginBottom: 50, // Butonlardan yukarıda boşluk
    // FontFamily ekleyebilirsiniz eğer özel bir oyun fontunuz varsa
    // fontFamily: 'OyunFontu-Bold', 
    textShadowColor: 'rgba(0, 0, 0, 0.75)', // Başlığa gölge
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
  },
  menuContainer: {
    paddingHorizontal: 40,
    width: '100%', // Butonların tam genişliği kaplaması için
    maxWidth: 300, // Ama çok büyük ekranlarda da çok geniş olmaması için max genişlik
  },
});