// src/components/AppButton.tsx (GÜNCEL VERSİYON)

import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

// === TİP TANIMLAMASI ===
// AppButtonProps arayüzüne 'type' prop'unu ekliyoruz.
// Union Type kullanarak sadece belirli string değerlerini kabul etmesini sağlıyoruz.
interface AppButtonProps {
  title: string;
  onPress: () => void;
  // 'primary' varsayılan değerimiz olsun, ama 'secondary' veya 'highlight' da olabilir.
  type?: 'primary' | 'secondary' | 'highlight'; 
}

const AppButton: React.FC<AppButtonProps> = ({ title, onPress, type = 'primary' }) => {
  // 'type' prop'una göre renk paletini seçeceğiz
  let currentColors;
  if (type === 'highlight') {
    // Örnek bir 'highlight' rengi (tasarımdaki gibi daha açık krem)
    currentColors = {
      background: '#FFF8E1', // Daha açık bej/krem
      backgroundPressed: '#EEDAC2', // Basıldığında hafifçe koyulaşan açık krem
      border: '#6D4C41', // Koyu kahve çerçeve
      text: '#6D4C41', // Koyu kahve metin
    };
  } else if (type === 'secondary') {
    // İkincil buton için farklı bir renk seti tanımlayabilirsiniz (örn: mavi, gri)
    currentColors = {
      background: '#DEDEDE',
      backgroundPressed: '#C0C0C0',
      border: '#888888',
      text: '#555555',
    };
  } else {
    // Varsayılan 'primary' (önceki koyu krem butonumuz)
    currentColors = {
      background: '#F5E8C7',
      backgroundPressed: '#E0D6B3',
      border: '#6D4C41',
      text: '#6D4C41',
    };
  }

  return (
    <Pressable
      style={({ pressed }) => [
        styles.buttonContainer,
        { 
          backgroundColor: pressed ? currentColors.backgroundPressed : currentColors.background,
          borderColor: currentColors.border,
        },
      ]}
      onPress={onPress}
    >
      <Text style={[styles.buttonText, { color: currentColors.text }]}>{title}</Text>
    </Pressable>
  );
};

// === STİLLER ===
// Renkleri artık 'currentColors' değişkeniyle yönettiğimiz için,
// StyleSheet içindeki sabit renkleri kaldırıp dinamik hale getiriyoruz.
const styles = StyleSheet.create({
  buttonContainer: {
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 50,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  // 'buttonPressed' stiline artık ihtiyacımız yok, çünkü rengi yukarıda dinamik belirliyoruz
  // buttonPressed: {
  //   // backgroundColor değeri 'currentColors.backgroundPressed' tarafından belirlenecek
  // },
  buttonText: {
    fontSize: 20,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
});

export default AppButton;