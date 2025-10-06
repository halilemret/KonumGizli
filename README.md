# Konum-Gizli 📱

Modern React Native uygulaması - Expo Router tabanlı cross-platform mobil uygulama.

## 🚀 Özellikler

- ⚡ Expo Router ile file-based routing
- 📱 iOS, Android ve Web desteği
- 🎨 Modern UI bileşenleri
- 🔧 TypeScript desteği
- 🎭 Dark/Light mode desteği
- 📦 React Native Reanimated ile gelişmiş animasyonlar

## 📋 Gereksinimler

Projeyi çalıştırmak için aşağıdaki araçların yüklü olması gerekmektedir:

- **Node.js** (v18 veya üzeri)
- **npm** veya **yarn**
- **Expo CLI**: `npm install -g @expo/cli`
- **Git**

### Mobil Geliştirme İçin Ek Gereksinimler:

#### iOS Geliştirme:
- **macOS** işletim sistemi
- **Xcode** (App Store'dan)
- **iOS Simulator**

#### Android Geliştirme:
- **Android Studio**
- **Android SDK**
- **Android Emulator** veya fiziksel Android cihaz

## 🛠️ Kurulum

### 1. Projeyi Klonlayın

```bash
git clone https://github.com/halilemret/KonumGizli.git
cd Konum-Gizli
```

### 2. Bağımlılıkları Yükleyin

```bash
npm install
```

veya

```bash
yarn install
```

### 3. Uygulamayı Başlatın

```bash
npx expo start
```

Bu komut Expo geliştirme sunucusunu başlatır ve size aşağıdaki seçenekleri sunar:

## 📱 Uygulamayı Çalıştırma

### Expo Go ile Test Etme (En Kolay Yöntem)

1. **Expo Go** uygulamasını cihazınıza indirin:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Terminal'de `npx expo start` komutunu çalıştırın

3. QR kodu Expo Go uygulaması ile tarayın

### Geliştirme Ortamında Çalıştırma

#### iOS Simulator:
```bash
npx expo start --ios
```

#### Android Emulator:
```bash
npx expo start --android
```

#### Web Tarayıcısı:
```bash
npx expo start --web
```

## 🏗️ Proje Yapısı

```
Konum-Gizli/
├── app/                    # Expo Router sayfaları
│   ├── _layout.tsx        # Ana layout
│   └── index.tsx          # Ana sayfa
├── components/            # Yeniden kullanılabilir bileşenler
│   ├── ui/               # UI bileşenleri
│   └── ...
├── assets/               # Statik dosyalar (resimler, iconlar)
├── constants/            # Sabitler ve konfigürasyon
├── hooks/               # Custom React hooks
└── scripts/             # Yardımcı scriptler
```

## 🎯 Geliştirme

### Yeni Sayfa Ekleme

Expo Router file-based routing kullandığı için yeni sayfa eklemek için:

1. `app/` klasörü altında yeni bir dosya oluşturun
2. React bileşeni export edin
3. Otomatik olarak route oluşturulacaktır

Örnek: `app/profile.tsx` → `/profile` route'u

### Bileşen Geliştirme

Yeni bileşenler `components/` klasörü altında oluşturun:

```typescript
// components/MyComponent.tsx
interface MyComponentProps {
  title: string
}

export function MyComponent({ title }: MyComponentProps) {
  return (
    <div>
      <h1>{title}</h1>
    </div>
  )
}
```

## 📝 Mevcut Scriptler

```bash
npm run start        # Expo geliştirme sunucusunu başlat
npm run android      # Android'de çalıştır
npm run ios          # iOS'ta çalıştır  
npm run web          # Web'de çalıştır
npm run lint         # ESLint ile kod kontrolü
npm run reset-project # Projeyi sıfırla
```

## 🔧 Yapılandırma

### Environment Variables

Gerekirse `.env` dosyası oluşturun:

```bash
# .env
EXPO_PUBLIC_API_URL=https://api.example.com
```

### TypeScript

Proje tam TypeScript desteği ile gelir. Tip tanımları `expo-env.d.ts` dosyasında bulunur.

## 🚀 Production Build

### Web için Build:

```bash
npx expo export --platform web
```

### Mobil için Build:

```bash
# iOS
eas build --platform ios

# Android  
eas build --platform android
```

## 🤝 Katkıda Bulunma

1. Bu repository'yi fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📚 Faydalı Kaynaklar

- [Expo Documentation](https://docs.expo.dev/)
- [Expo Router Documentation](https://expo.github.io/router/)
- [React Native Documentation](https://reactnative.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)

## 🐛 Sorun Giderme

### Yaygın Sorunlar:

**Metro bundler hatası:**
```bash
npx expo start --clear
```

**Node modules sorunu:**
```bash
rm -rf node_modules
npm install
```

**iOS Simulator açılmıyor:**
```bash
npx expo start --ios --simulator
```

## 📄 Lisans

Bu proje [MIT License](LICENSE) altında lisanslanmıştır.

## 👥 İletişim

Sorularınız için:
- GitHub Issues açabilirsiniz
- [Expo Discord](https://chat.expo.dev/) topluluğuna katılabilirsiniz

---

**Not:** Bu proje geliştirme aşamasındadır. Production kullanımı için ek testler ve optimizasyonlar gerekebilir.
