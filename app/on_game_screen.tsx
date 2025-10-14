import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Button, Text, View } from 'react-native';

const router = useRouter();

const CountdownTimer = () => {
  const [seconds, setSeconds] = useState(60);

  useEffect(() => {
    if (seconds > 0) {
      const timerId = setInterval(() => {
        setSeconds(prevSeconds => prevSeconds - 1);
      }, 1000);

      return () => clearInterval(timerId);
    }
  }, [seconds]);

  const displayTime = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

  return (
    <View>
      <Text>{displayTime}</Text>

      <Button
      title= "Casusu Seç"
      onPress={() => router.push('/who_is_spy' as any)}
      
      />
    </View>
    
  );
};

export default CountdownTimer;