import { SafeAreaView, View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';

export default function HowToPlayScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Nasıl Oynanır?</Text>
        <Text style={styles.paragraph}>
          Her turda oyunculara ortak bir konum verilir. İçlerinden biri casustur ve konumu bilmez.
          Oyuncular sırayla birbirlerine sorular sorar. Amaç, casusun kim olduğunu bulmak; casusun amacıysa konumu tahmin etmektir.
        </Text>
        <Text style={styles.subtitle}>Kurallar</Text>
        <Text style={styles.list}>• Soru-cevaplar kısa ve belirsiz ipuçları içermelidir.</Text>
        <Text style={styles.list}>• Casus, konumu anlamaya çalışırken kendini ele vermemelidir.</Text>
        <Text style={styles.list}>• Tur sonunda oylama yapılır; çoğunluk casusu bulursa ekip kazanır.</Text>
        <Text style={styles.link} onPress={() => router.back()}>Geri dön</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0b0f1a' },
  container: { padding: 24 },
  title: { color: '#e5e7eb', fontSize: 24, fontWeight: '800', marginBottom: 12 },
  subtitle: { color: '#e5e7eb', fontSize: 18, fontWeight: '700', marginTop: 16, marginBottom: 8 },
  paragraph: { color: '#cbd5e1', lineHeight: 22 },
  list: { color: '#cbd5e1', marginTop: 6 },
  link: { color: '#94a3b8', marginTop: 18, textDecorationLine: 'underline' },
});


