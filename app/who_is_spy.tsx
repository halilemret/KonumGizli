import { useRouter } from 'expo-router';
import { Button, Text, View } from 'react-native';

const router = useRouter();

export default function Index() {
    return (
        <View>
            <Text>
                Casus Kim ?
            </Text>

            <Button
            title='Seç'

            onPress={() => router.push('/false_spy_2')}
            
            />
        </View>  
    );
}