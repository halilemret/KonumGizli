// app/on_game_screen.tsx

import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


// Tasarımımızın renk paleti
const colors = {
  background: '#F5E8C7', // Ana arka plan (bej)
  textDark: '#6D4C41', // Ana metin (koyu kahve)
  buttonGreen: '#4A5D5A', // "Casusu Seç" butonu (koyu yeşil)
  textLight: '#FFFFFF', // Butonların içindeki beyaz yazı
};

// Fonksiyon adını dosya adıyla aynı yapmak iyi bir pratiktir
export default function OnGameScreen() {
  const router = useRouter();

  // === 1. KRİTİK İYİLEŞTİRME: Dinamik Süre ===
  // Önceki ekrandan (game_lobby) gönderilen parametreleri al
  const params = useLocalSearchParams();

  // 'duration' parametresini al (örn: '15') ve saniyeye çevir
  // 'useMemo' kullanabilirdik ama bu basit işlem için 'useState'in ilk değeri de yeterli.
  const getInitialSeconds = () => {
    const durationMinutes = params.duration;
    if (typeof durationMinutes === 'string') {
      const minutes = parseInt(durationMinutes, 10);
      if (!isNaN(minutes)) {
        return minutes * 60; // 15 dakika -> 900 saniye
      }
    }
    // Eğer bir parametre gelmezse, varsayılan olarak 5 dakika (300sn) başlat
    return 300; 
  };

  const [seconds, setSeconds] = useState(getInitialSeconds);

  // === 2. KRİTİK İYİLEŞTİRME: Otomatik Yönlendirme ===
  useEffect(() => {
    if (seconds > 0) {
      // Süre 0'dan büyükse sayacı birer birer azalt
      const timerId = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds - 1);
      }, 1000);

      // Ekran kapandığında (unmount) sayacı temizle
      return () => clearInterval(timerId);
    } 
    
    if (seconds === 0) {
      // SÜRE BİTTİ!
      // Oyuncuları da alıp otomatik olarak oylama ekranına yönlendir
      console.log("Süre bitti! Oylamaya yönlendiriliyor...");
      router.replace({ // 'replace' kullanıyoruz ki kullanıcı geri gelemesin
        pathname: '/who_is_spy',
        params: { players: params.players } // 'players' parametresini de aktar
      });
    }
    
    // Bu 'useEffect' kancası 'seconds' state'i her değiştiğinde çalışır
  }, [seconds, router, params.players]);

  // Süreyi MM:SS formatında (örn: 14:59) göstermek için
  const displayTime = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

  // Manuel olarak oylama ekranına gitme fonksiyonu
  const handleGoToVote = () => {
    // Sayacın çalışmasını durdurmaya gerek yok, 
    // 'replace' ile bu ekran zaten yok olacak.
    router.replace({
      pathname: '/who_is_spy',
      params: { players: params.players } // 'players' parametresini aktar
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>SÜRE İŞLİYOR...</Text>
        
        {/* === Sayaç Metni === */}
        <Text style={styles.timerText}>{displayTime}</Text>

        {/* === Özel Buton === */}
        <Pressable
          style={({ pressed }) => [
            styles.selectButton,
            pressed ? styles.buttonPressed : null,
          ]}
          onPress={handleGoToVote}
        >
          <Text style={styles.selectButtonText}>Casusu Seç</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

// === STYLESHEET ===
const styles = StyleSheet.create({
  container: {
    flex: 1, // Tüm ekranı kapla
    backgroundColor: colors.background, // Temamıza uygun bej arka plan
  },
  content: {
    flex: 1,
    justifyContent: 'center', // İçeriği dikeyde ortala
    alignItems: 'center', // İçeriği yatayda ortala
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textDark, // Koyu kahve metin
    textAlign: 'center',
    marginBottom: 20,
    // MENTOR NOTU: Buraya özel fontunuzu (fontFamily) eklemelisiniz
    // fontFamily: 'OyunFontu-Bold', 
  },
  timerText: {
    fontSize: 90, // Kocaman bir sayaç
    fontWeight: 'bold',
    color: colors.textDark,
    textAlign: 'center',
    marginBottom: 60, // Butonla arasına boşluk
    // MENTOR NOTU: Sayaç için 'monospace' bir font (sayıların zıplamaması için)
    // veya özel fontunuzu kullanabilirsiniz.
    // fontFamily: 'OyunFontu-Bold',
  },
  selectButton: {
    // Bu stil, 'who_is_spy' ekranındaki 'SEÇ' butonuyla aynı
    backgroundColor: colors.buttonGreen,
    borderRadius: 15,
    paddingVertical: 18,
    paddingHorizontal: 50, // "Casusu Seç" daha uzun, padding'i arttır
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  selectButtonText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.textLight, // Beyaz metin
    textTransform: 'uppercase', // Büyük harf
    // MENTOR NOTU: Buraya özel fontunuzu (fontFamily) eklemelisiniz
    // fontFamily: 'OyunFontu-Bold',
  },
  buttonPressed: {
    opacity: 0.8, // Basılma efekti
  },
});