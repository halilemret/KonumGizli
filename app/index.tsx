import { Image } from 'expo-image';
import { Platform, StyleSheet, View, Text} from 'react-native';
import { Link } from 'expo-router';

import { HelloWave } from '@/components/hello-wave';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold', color: 'red' }}>Hello World</Text>
    </View>

  );
}

