// app/false_spy_1.tsx

import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import {
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Tasarımdan çıkardığımız renk paleti
const colors = {
  background: '#F5E8C7', // Ana arka plan (bej)
  textDark: '#6D4C41', // Ana metin ve başlık (koyu kahve)
  buttonBrown: '#6D4C41', // "CASUS" butonu (koyu kahve)
  buttonGreen: '#4A5D5A', // "SEÇ" butonu (koyu yeşil)
  buttonSelected: '#4A5D5A', // Seçilen "CASUS" butonu (yeşil)
  textLight: '#FFFFFF', // Butonların içindeki beyaz yazı
};

export default function FalseSpy1Screen() { // Fonksiyon adını da dosya adıyla uyumlu hale getirdim
  // === KANCALAR (HOOKS) ===
  const router = useRouter(); // Yönlendirme için

  // Önceki ekrandan gelen 'players' parametresini al
  const params = useLocalSearchParams();

  // 'players' parametresini (JSON string) güvenli bir şekilde diziye (array) çevir
  const players: string[] = useMemo(() => {
    try {
      // Önceki ekranda (on_game_screen veya başka bir yerden) şöyle göndermiş olmalısınız:
      // router.push({ pathname: '/false_spy_1', params: { players: JSON.stringify(oyuncuIsimleri) } });
      const playerList = params.players;
      if (typeof playerList === 'string') {
        return JSON.parse(playerList);
      }
      return []; // Eğer 'players' parametresi yoksa boş dizi dön
    } catch (e) {
      console.error('Oyuncu listesi alınamadı:', e);
      // Hata olursa veya test ederken, varsayılan oyuncu isimleri
      return ['Oyuncu 1', 'Oyuncu 2', 'Oyuncu 3', 'Oyuncu 4', 'Oyuncu 5']; 
    }
  }, [params.players]);

  // Seçili oyuncunun index'ini tut
  const [selectedPlayerIndex, setSelectedPlayerIndex] = useState<number | null>(null);

  // === FONKSİYONLAR ===
  const handleVotePress = () => {
    // Validasyon (Doğrulama)
    if (selectedPlayerIndex === null) {
      Alert.alert('Emin misiniz?', 'Lütfen casus olduğundan şüphelendiğiniz bir oyuncuyu seçin.');
      return; // Fonksiyonu durdur
    }

    // Seçilen oyuncunun adını al
    const votedPlayerName = players[selectedPlayerIndex];
    console.log(`Oy verildi: ${votedPlayerName}`);

    // --- BURADA KODUNUZDAKİ YÖNLENDİRME ADINI KULLANIYORUZ ---
    router.push({
      pathname: '/false_spy_1', // Sizin istediğiniz yönlendirme adresi
      params: {
        votedPlayer: votedPlayerName,
        // (Belki de burada gerçek casusun kim olduğunu da göndermeniz gerekiyordur)
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>KARAR ANI:{'\n'}CASUS KİM?</Text>

      <ScrollView style={styles.listContainer}>
        {players.map((playerName, index) => {
          const isSelected = selectedPlayerIndex === index;

          return (
            <View style={styles.playerRow} key={index}>
              <Text style={styles.playerName}>{playerName}</Text>
             
              
              <Pressable
                style={[
                  styles.voteButton,
                  isSelected ? styles.voteButtonSelected : null,
                ]}
                onPress={() => setSelectedPlayerIndex(index)}
              >
                <Text style={styles.voteButtonText}>CASUS</Text>
              </Pressable>
            </View>
          );
        })}
      </ScrollView>

      {/* 'SEÇ' Butonu (ScrollView'un dışında, en altta) */}
      <Pressable
        style={({ pressed }) => [
          styles.selectButton,
          pressed ? styles.buttonPressed : null,
        ]}
        onPress={handleVotePress}
      >
        <Text style={styles.selectButtonText}>SEÇ</Text>
      </Pressable>
    </SafeAreaView>
  );
}

// === STYLESHEET ===
const styles = StyleSheet.create({
  container: {
    flex: 1, // Tüm ekranı kapla
    backgroundColor: colors.background,
    padding: 20,
    paddingTop: 40, // Başlık için üstten daha çok boşluk
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.textDark,
    textAlign: 'center',
    marginBottom: 30,
    // MENTOR NOTU: Buraya özel fontunuzu (fontFamily) eklemelisiniz
  },
  listContainer: {
    flex: 1, // Butonu aşağı itmek için mevcut alanı doldur
    marginHorizontal: 10, // Listeyi kenarlardan biraz içeri al
  },
  playerRow: {
    flexDirection: 'row', // Metni ve butonu yan yana koy
    justifyContent: 'space-between', // Aralarını aç
    alignItems: 'center', // Dikeyde ortala
    marginBottom: 16,
    padding: 10,
    backgroundColor: 'rgba(0,0,0,0.03)', // Çok hafif bir satır arka planı
    borderRadius: 10,
  },
  playerName: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textDark,
    // MENTOR NOTU: Buraya özel fontunuzu (fontFamily) eklemelisiniz
  },
  voteButton: {
    backgroundColor: colors.buttonBrown,
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
  },
  voteButtonSelected: {
    backgroundColor: colors.buttonSelected, // Seçilince yeşil yap
    // Gölge ekleyerek seçimi belirginleştirebiliriz
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  voteButtonText: {
    color: colors.textLight,
    fontSize: 16,
    fontWeight: 'bold',
    // MENTOR NOTU: Buraya özel fontunuzu (fontFamily) eklemelisiniz
  },
  selectButton: {
    backgroundColor: colors.buttonGreen,
    borderRadius: 15,
    paddingVertical: 18,
    alignItems: 'center',
    marginTop: 20, // Listenin bittiği yerden boşluk
    marginHorizontal: 10, // Kenar boşlukları
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  selectButtonText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.textLight,
    textTransform: 'uppercase', // "SEÇ"
    // MENTOR NOTU: Buraya özel fontunuzu (fontFamily) eklemelisiniz
  },
  buttonPressed: {
    opacity: 0.8, // Basılma efekti
  },
});