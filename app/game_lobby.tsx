import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';
import { RadioButton } from 'react-native-paper';

export default function Index() 
{
    const [oyuncu_sayisi, setoyuncu_sayisi] = useState('');
    const [sure, setSure] = useState('15');
    const router = useRouter();
    
    return (    
        <View>
                <Text>Oyuncu Sayısı</Text>
                <TextInput
                placeholder="Oyuncu sayısını girin"
                value={oyuncu_sayisi}
                onChangeText={setoyuncu_sayisi}
                keyboardType="numeric"
                />
         
         <RadioButton.Group onValueChange={yeniSure => setSure(yeniSure)} value={sure}>
            <View>
                <Text>15 Dakika</Text>
            <RadioButton value="15" />
            </View>
            <View>
                <Text>30 Dakika</Text>
            <RadioButton value="30" />
            </View>
            <View>
                <Text>45 Dakika</Text>
            <RadioButton value="45" />
            </View>
         </RadioButton.Group>

         <Button title="Başla" onPress={() => router.push('/on_game_screen')} />

        </View>
    );
}