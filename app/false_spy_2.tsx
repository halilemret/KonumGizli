import { useRouter } from 'expo-router';
import { Button, Text, View } from 'react-native';

const router = useRouter();

export default function Index() {
    return (
        <View>
            <Text>
                Casus değildi.
                Casus Kazandı.
            </Text>

            <Button
            title='Ana Menüye dön'
            onPress={() => router.push('/')}
            />

            <Button
            title='Tekrar Oyna'
            onPress={() => router.push('/game_lobby')}
            
            />
        </View>  
    );
}