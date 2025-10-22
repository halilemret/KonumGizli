// app/index.tsx (GÜNCEL VERSİYON)

import { useRouter } from 'expo-router';
import { SafeAreaView, StyleSheet, Text, View, ImageBackground } from 'react-native';

const ArkaPlan = require('../assets/images/arkaplan.jpg');
import AppButton from './AppButton';


export default function Index() {
  const router = useRouter();

  return (
      <ImageBackground source={ArkaPlan} style={styles.background}>
        <SafeAreaView style={styles.container}> 
      
      {/* İsteğe bağlı: Oyunun logosu veya ana başlığı buraya gelebilir */}
      <Text style={styles.appTitle}> Konum Gizli</Text>  {/*Konum Gizli metninin başındaki boşluğu lütfen silmyin yamuluyor.!!!*/}

      <View style={styles.menuContainer}>
        
        {/* === YENİ OYUN BUTONU === */}
        {/* 'type' prop'u ile 'highlight' stilini uyguluyoruz */}
        <AppButton
          title="Yeni Oyun"
          onPress={() => router.push('/game_lobby')}
          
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
  </ImageBackground> 
);
  
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // Full yükseklik alması için 1'e ayarladım
    // SafeAreaView'in arka plan rengini şeffaf yapmalıyız
    backgroundColor: 'transparent', 
    // BAŞLIK VE TÜM İÇERİĞİN YATAYDA ORTALANMASINI SAĞLAYAN KOD!
    alignItems: 'center', 
    // Dikey ortalama (justifyContent) zaten arka planda var, ama buraya da ekleyelim
    justifyContent: 'center',
  },
  
  appTitle: {
    fontSize: 40,
    alignItems: 'center',
    fontWeight: 'bold',
    color: '#F5E8C7', // Uygulama başlığı için açık krem metin
    marginBottom: 50, // Butonlardan yukarıda boşluk
    fontStyle: 'italic',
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
  background: {
    flex: 1, // Tüm ekranı kapla
    resizeMode: 'cover', // Görseli tüm alanı kaplayacak şekilde ölçekle
    // Arka planı ekledikten sonra, görsel üzerindeki içerik ortalanmazsa bu stili kullanabilirsin:
    justifyContent: 'center', 
    alignItems: 'center',
  },
});