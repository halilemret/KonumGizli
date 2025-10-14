import { Picker } from '@react-native-picker/picker';
import { Button, Text, View } from 'react-native';

export default function Index() 
{
    return(
    <View>
        <View>
            <Text>Casus Konumu Seçsin.</Text>
            <Picker></Picker>
        </View>

        <Button
          title='Seç'
           
           />
    </View>
    );
}