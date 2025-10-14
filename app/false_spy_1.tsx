import { router } from 'expo-router';
import { Button, Text, View } from 'react-native';

export default function Index() {
    return (
        <View>
            <Text>
                Casus Değil
            </Text>

            <Text>
                Kalan Yanlış Seçim Hakkınız : 1
            </Text>

            <Button
                title='Oyuna Devam Et'
                onPress={() => router.push('/on_game_screen')}
            />
        </View>  
    );
}