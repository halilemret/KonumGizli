// app/index.tsx (veya game_lobby.tsx)

import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// Tasarımdaki kalem ikonu için MaterialIcons'u kullanacağız
import { Entypo, MaterialIcons } from '@expo/vector-icons';

// Tasarımdan çıkardığımız renk paleti
const colors = {
  background: '#F5E8C7', // Ana arka plan (bej)
  cardBackground: '#6D4C41', // Kartların arka planı (koyu kahve)
  textLight: '#F5E8C7', // Kartların içindeki açık renk yazı
  textDark: '#3E2723', // Ana başlık gibi koyu renk yazılar
  buttonPrimary: '#4A5D5A', // Başlat butonu (koyu yeşil)
  selectedCircle: '#3E2723', // Seçili oyuncu sayısı (koyu gri/kahve)
  inactiveCircle: '#F5E8C7', // Seçili olmayan daire (bej)
};

export default function GameSetupScreen() {
  const router = useRouter();

  // === STATE YÖNETİMİ ===
  // Tasarıma göre oyuncu sayısını 'sayı' olarak tutmak daha mantıklı
  const [oyuncuSayisi, setOyuncuSayisi] = useState<number>(4); // Varsayılan 4 olsun
  
  // Oyuncu isimlerini bir dizi (array) içinde tutacağız
  const [oyuncuIsimleri, setOyuncuIsimleri] = useState<string[]>([]);
  
  // Oyun süresi state'i (bu zaten sizde vardı)
  const [sure, setSure] = useState<string>('15');

  // === YARDIMCI FONKSİYONLAR ===

  // MENTOR NOTU: Bu 'useEffect' kancası çok önemlidir!
  // 'oyuncuSayisi' state'i her değiştiğinde, 'oyuncuIsimleri' dizisini
  // otomatik olarak günceller. (Örn: 5 oyuncu seçilirse, 5 tane input oluşturur)
  useEffect(() => {
    // Mevcut isimleri koruyarak yeni bir dizi oluştur
    const mevcutIsimler = [...oyuncuIsimleri];
    const yeniIsimListesi = [];

    for (let i = 0; i < oyuncuSayisi; i++) {
      // Eğer o sırada zaten bir isim varsa onu koru, yoksa varsayılan metni ekle
      yeniIsimListesi.push(mevcutIsimler[i] || `Oyuncu ${i + 1}`);
    }
    setOyuncuIsimleri(yeniIsimListesi);
  }, [oyuncuSayisi]); // Bu fonksiyon sadece 'oyuncuSayisi' değiştiğinde çalışır

  // Oyuncu isimleri listesindeki bir ismi değiştiren fonksiyon
  const handleNameChange = (text: string, index: number) => {
    const yeniIsimListesi = [...oyuncuIsimleri];
    yeniIsimListesi[index] = text;
    setOyuncuIsimleri(yeniIsimListesi);
  };

  // Oyunu başlatan fonksiyon
  const handleStartGame = () => {
    // En iyi pratik: Validasyon (Doğrulama)
    // Oyuncu isimlerinden herhangi biri boş mu diye kontrol et
    const bosIsimVarMi = oyuncuIsimleri.some(isim => isim.trim() === '');
    if (bosIsimVarMi) {
      Alert.alert('Eksik Bilgi', 'Lütfen tüm oyuncu isimlerini girin.');
      return; // Fonksiyonu durdur
    }

    // Her şey tamamsa, verileri 'on_game_screen' ekranına gönder
    router.push({
      pathname: '/on_game_screen',
      params: {
        // Not: Parametreler string olmalı.
        players: JSON.stringify(oyuncuIsimleri), // İsim listesini JSON string olarak gönder
        duration: sure,
      },
    });
  };

  // === EKRAN ÇIKTISI (RENDER) ===
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContainer}
      >
        <Text style={styles.mainTitle}>OYUN KURULUMU</Text>

        {/* --- KART 1: OYUNCU SAYISI --- */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>OYUNCU SAYISI</Text>
          <View style={styles.playerCountContainer}>
            {/* Tasarımdaki ilk 4'lü sıra */}
            <View style={styles.playerCountRow}>
              {[1, 2, 3, 4].map(num => (
                <Pressable
                  key={num}
                  style={[
                    styles.playerCircle,
                    oyuncuSayisi === num ? styles.playerCircleSelected : null,
                  ]}
                  onPress={() => setOyuncuSayisi(num)}
                >
                  <Text
                    style={[
                      styles.playerCircleText,
                      oyuncuSayisi === num
                        ? styles.playerCircleTextSelected
                        : null,
                    ]}
                  >
                    {num}
                  </Text>
                </Pressable>
              ))}
            </View>
            {/* Tasarımdaki ikinci 4'lü sıra */}
            <View style={styles.playerCountRow}>
              {[5, 6, 7, 8].map(num => (
                <Pressable
                  key={num}
                  style={[
                    styles.playerCircle,
                    oyuncuSayisi === num ? styles.playerCircleSelected : null,
                  ]}
                  onPress={() => setOyuncuSayisi(num)}
                >
                  <Text
                    style={[
                      styles.playerCircleText,
                      oyuncuSayisi === num
                        ? styles.playerCircleTextSelected
                        : null,
                    ]}
                  >
                    {num}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>

        {/* --- KART 2: OYUNCU İSİMLERİ --- */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>OYUNCU İSİMLERİ</Text>
          {/* 'oyuncuIsimleri' dizisini map'leyerek her isim için bir input oluştur */}
          {oyuncuIsimleri.map((isim, index) => (
            <View style={styles.inputRow} key={index}>
              <TextInput
                style={styles.textInput}
                value={isim}
                onChangeText={text => handleNameChange(text, index)}
                placeholderTextColor="#9E9E9E"
                maxLength={15} // İsimler çok uzamasın
              />
              <MaterialIcons
                name="edit"
                size={20}
                color={colors.textLight}
                style={styles.editIcon}
              />
            </View>
          ))}
        </View>

        {/* --- KART 3: OYUN SÜRESİ --- */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>OYUN SÜRESİ</Text>
          {['15', '30', '45'].map(value => (
            <Pressable
              key={value}
              style={[
                styles.durationRow,
                sure === value ? styles.durationRowSelected : null, // Seçili olana farklı stil
              ]}
              onPress={() => setSure(value)}
            >
              <Text style={styles.durationText}>{value} DAKİKA</Text>
              {/* Sadece seçili olanda oku (arrow) göster */}
              {sure === value && (
                <MaterialIcons
                  name="check-circle"
                  size={24}
                  color="#4A5D5A"
                  style={styles.checkmarkIcon}
                />
              )}
            </Pressable>
          ))}
        </View>

        {/* --- BAŞLAT BUTONU --- */}
        {/* Bu buton, daha önce yaptığımız AppButton'dan farklı, 
            bu tasarıma özel yeşil bir buton */}
        <Pressable
          style={({ pressed }) => [
            styles.startButton,
            pressed ? styles.startButtonPressed : null,
          ]}
          onPress={handleStartGame}
        >
          <Text style={styles.startButtonText}>BAŞLAT</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

// === STYLESHEET ===
// En iyi pratik: Tüm stilleri 'StyleSheet.create' içinde toplamak
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
  },
  scrollContainer: {
    padding: 20,
    paddingBottom: 50, // En alttaki buton için boşluk
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textDark,
    textAlign: 'center',
    marginBottom: 20,
    // MENTOR NOTU: Buraya özel fontunuzu (fontFamily) eklemelisiniz
  },
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: 20, // Tasarımdaki gibi güçlü yuvarlak kenarlar
    padding: 20,
    marginBottom: 20,
    // Gölge (iOS)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    // Gölge (Android)
    elevation: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textLight,
    marginBottom: 15,
    // MENTOR NOTU: Buraya özel fontunuzu (fontFamily) eklemelisiniz
  },
  // Oyuncu Sayısı Stilleri
  playerCountContainer: {
    alignItems: 'center',
  },
  playerCountRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 10,
  },
  playerCircle: {
    width: 48,
    height: 48,
    borderRadius: 24, // Tam daire
    backgroundColor: colors.inactiveCircle,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.inactiveCircle,
  },
  playerCircleSelected: {
    backgroundColor: colors.selectedCircle,
    borderColor: colors.selectedCircle,
  },
  playerCircleText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.selectedCircle,
  },
  playerCircleTextSelected: {
    color: colors.inactiveCircle,
  },
  // Oyuncu İsimleri Stilleri
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)', // Hafif şeffaf iç arka plan
    borderRadius: 12,
    marginBottom: 10,
    paddingHorizontal: 15,
  },
  textInput: {
    flex: 1,
    color: colors.textLight,
    fontSize: 16,
    paddingVertical: 12,
    // MENTOR NOTU: Buraya özel fontunuzu (fontFamily) eklemelisiniz
  },
  editIcon: {
    marginLeft: 10,
  },
  // Oyun Süresi Stilleri
  durationRow: {
    backgroundColor: colors.background, // Bej rengi
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    
  },
  durationRowSelected: {
    borderColor: '#014441',
    // Seçili olanın özel bir stili yok gibi görünüyor,
    // Sadece ok (arrow) ekleniyor.
  },
  durationText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textDark,
    // MENTOR NOTU: Buraya özel fontunuzu (fontFamily) eklemelisiniz
  },
  checkmarkIcon: {
    marginLeft: 10,
  },
  // Başlat Butonu Stilleri
  startButton: {
    backgroundColor: colors.buttonPrimary,
    borderRadius: 15,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 10,
    // Gölge (iOS)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    // Gölge (Android)
    elevation: 6,
  },
  startButtonPressed: {
    opacity: 0.8, // Basılma efekti
  },
  startButtonText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF', // Beyaz metin
    textTransform: 'uppercase', // "BAŞLAT"
    // MENTOR NOTU: Buraya özel fontunuzu (fontFamily) eklemelisiniz
  },
});