import { useRouter } from 'expo-router';
import { Text, View, StyleSheet } from 'react-native'; 
import AppButton from './AppButton';// 🔥 AppButton'ı içeri aktardık!

// false_spy_1.tsx

export default function Index() {
    const router = useRouter();

    return (
        // 1. En dıştaki Kırmızı Arka Plan
        <View style={styles.redBackground}> 

            {/* Mesaj Bölümü */}
            <View style={styles.messageContainer}>
                <Text style={styles.mainText}>Casus Değil</Text>
                <Text style={styles.subText}>Kalan Yanlış Seçim Hakkınız: 1</Text>
            </View>

            {/* Buton Bölümü */}
            <View style={styles.buttonContainer}>
                <AppButton
                    title='Oyuna Devam Et'
                    onPress={() => router.push('/on_game_screen')}
                    type='highlight'
                />
            </View>

        </View> // 💥 ARTIK EN DIŞTAKİ VIEW DOĞRU KAPANIYOR!
    );
}

// ... (stiller aşağıda kalıyor)
const styles = StyleSheet.create({
    redBackground: {
        flex: 1, 
        backgroundColor: '#82341e',
        // Ortalamayı koruyalım:
        justifyContent: 'center', 
        alignItems: 'center',
    },
    messageContainer: {
        marginBottom: 50, // Butonla arasına boşluk bırak
        alignItems: 'center',
    },
    mainText: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white', // Kırmızı arka planda beyaz iyi görünür
        marginBottom: 10,
    },
    subText: {
        fontSize: 18,
        color: 'white', 
        fontStyle: 'italic',
    },
    buttonContainer: {
        // AppButton'ı ortalar
        alignItems: 'center',
    },
    // ... Diğer stiller (buttonContainer'ın margin'i gibi)
});