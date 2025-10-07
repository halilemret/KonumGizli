import { useRouter } from 'expo-router';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function Index() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.aura} />
        <View style={styles.card}>
          <Text style={styles.title}>Konum Gizli</Text>
          <Text style={styles.subtitle}>Kimin casus olduğunu bulabilecek misin?</Text>

          <View style={styles.actions}>
            <Pressable onPress={() => router.push('/create-room')} style={({ pressed }) => [styles.buttonPrimary, pressed && styles.buttonPressed]}>
              <Text style={styles.buttonText}>Oda Oluştur</Text>
            </Pressable>

            <Pressable onPress={() => router.push('/join-room')} style={({ pressed }) => [styles.buttonSecondary, pressed && styles.buttonSecondaryPressed]}>
              <Text style={styles.buttonSecondaryText}>Odaya Katıl</Text>
            </Pressable>

            <Pressable onPress={() => router.push('/how-to-play')} style={({ pressed }) => [styles.linkButton, pressed && styles.linkButtonPressed]}>
              <Text style={styles.linkButtonText}>Nasıl Oynanır?</Text>
            </Pressable>
          </View>
        </View>
        <Text style={styles.footer}>Bir gizem oyunu deneyimi</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0b0f1a',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0b0f1a',
    paddingHorizontal: 24,
  },
  aura: {
    position: 'absolute',
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: '#7f5af0',
    opacity: 0.15,
    top: '20%',
  },
  card: {
    width: '100%',
    maxWidth: 380,
    borderRadius: 20,
    paddingVertical: 32,
    paddingHorizontal: 24,
    backgroundColor: 'rgba(13, 18, 33, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(127, 90, 240, 0.25)',
  },
  kicker: {
    textTransform: 'uppercase',
    letterSpacing: 2,
    fontSize: 12,
    color: '#7f5af0',
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: '700',
  },
  title: {
    fontSize: 40,
    fontWeight: '800',
    color: '#e5e7eb',
    textAlign: 'center',
    letterSpacing: 1,
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    textAlign: 'center',
    color: '#94a3b8',
  },
  actions: {
    marginTop: 22,
    gap: 12,
  },
  buttonPrimary: {
    backgroundColor: '#7f5af0',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
    shadowColor: '#7f5af0',
    shadowOpacity: 0.35,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  buttonPressed: {
    backgroundColor: '#6b46e6',
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  buttonSecondary: {
    backgroundColor: 'transparent',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.25)',
  },
  buttonSecondaryPressed: {
    backgroundColor: 'rgba(148, 163, 184, 0.08)',
    transform: [{ scale: 0.98 }],
  },
  buttonSecondaryText: {
    color: '#e5e7eb',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  linkButton: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  linkButtonPressed: {
    opacity: 0.75,
  },
  linkButtonText: {
    color: '#94a3b8',
    fontSize: 14,
    fontWeight: '600',
    textDecorationLine: 'underline',
  },
  footer: {
    position: 'absolute',
    bottom: 28,
    color: '#64748b',
    fontSize: 12,
  },
});
