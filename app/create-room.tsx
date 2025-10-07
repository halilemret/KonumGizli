import { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

export default function CreateRoomScreen() {
  const router = useRouter();
  const [roomName, setRoomName] = useState('');

  const createRoom = () => {
    console.log('Oda oluşturuldu:', roomName || 'Oda');
    router.back();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Oda Oluştur</Text>
        <TextInput
          placeholder="Oda adı"
          placeholderTextColor="#64748b"
          style={styles.input}
          value={roomName}
          onChangeText={setRoomName}
        />

        <Pressable onPress={createRoom} style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}>
          <Text style={styles.buttonText}>Oluştur</Text>
        </Pressable>

        <Pressable onPress={() => router.back()} style={styles.linkButton}>
          <Text style={styles.linkText}>Geri</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#0b0f1a' },
  container: { flex: 1, padding: 24, gap: 16 },
  title: { color: '#e5e7eb', fontSize: 24, fontWeight: '800' },
  input: {
    backgroundColor: 'rgba(13, 18, 33, 0.85)',
    borderColor: 'rgba(127, 90, 240, 0.25)',
    borderWidth: 1,
    borderRadius: 12,
    color: '#e5e7eb',
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  button: {
    marginTop: 6,
    backgroundColor: '#7f5af0',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonPressed: { backgroundColor: '#6b46e6' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  linkButton: { marginTop: 8, alignItems: 'center' },
  linkText: { color: '#94a3b8', textDecorationLine: 'underline' },
});


