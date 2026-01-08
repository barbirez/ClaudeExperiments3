# 🏄 Surfcheck - Surf Conditions App

A beautiful mobile app to find the best surf conditions in Florianopolis, Brazil. Built with React Native + Expo and powered by the free Open-Meteo Marine API.

## ✨ Features

- 🌊 **Real-time surf conditions** - Wave height, period, direction
- 💨 **Wind data** - Wind speed and direction for clean waves
- 🎯 **Personalized recommendations** - Based on your surfing level
- 📍 **6 Florianopolis beaches** - Joaquina, Mole, Santinho, Campeche, Matadeiro, Moçambique
- 🔍 **Beautiful search interface** - Animated discovery experience
- 📊 **Detailed forecasts** - Swell info, temperature, and more
- 💾 **Offline storage** - Saves your preferences

## 🚀 Quick Start (For Non-Developers)

### Prerequisites

1. Install **Node.js** from [nodejs.org](https://nodejs.org)
2. Install **Expo Go** app on your phone:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Android Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

### Running the App

1. Open Terminal (Mac/Linux) or Command Prompt (Windows)

2. Navigate to the app folder:
   ```bash
   cd surfcheck-app
   ```

3. Install dependencies (only needed first time):
   ```bash
   npm install
   ```

4. Start the app:
   ```bash
   npm start
   ```

5. A QR code will appear in your terminal

6. Open **Expo Go** on your phone and scan the QR code:
   - **iOS**: Use the Camera app to scan
   - **Android**: Use the QR scanner in Expo Go app

7. The app will load on your phone! 🎉

## 📱 App Structure

```
src/
├── screens/
│   ├── OnboardingWelcome.js      # Welcome screen
│   ├── OnboardingExperience.js   # Surfing experience selection
│   ├── OnboardingLevel.js        # Skill level selection
│   ├── SearchScreen.js           # Animated search/discovery
│   ├── HomeScreen.js             # Main screen with beach list
│   └── BeachDetailScreen.js      # Detailed conditions view
├── services/
│   └── marineApi.js              # Open-Meteo API integration
├── data/
│   └── beaches.js                # Florianopolis beach data
└── utils/
    └── storage.js                # User preferences storage
```

## 🎨 Customization Guide (For Designers)

### Changing Colors

Open any screen file and look for the `styles` section at the bottom. For example:

```javascript
// In HomeScreen.js
backgroundColor: '#4C6EF5',  // Change this hex color
```

Main app colors:
- Primary Blue: `#4C6EF5`
- Background Dark: `#1E1E2E`
- Card Background: `#2D2D44`
- Accent Yellow: `#FFD43B`

### Changing Text

Look for text in quotes like:
```javascript
<Text>Good Morning, Surfer!</Text>
```

Change to:
```javascript
<Text>Your custom text here</Text>
```

### Adding More Beaches

Edit `src/data/beaches.js` and add a new beach:

```javascript
{
  id: 'newbeach',
  name: 'Praia Nova',
  latitude: -27.xxxx,  // Add coordinates
  longitude: -48.xxxx,
  description: 'Your description',
  difficulty: ['beginner', 'intermediate'],
  breakType: 'Beach break',
}
```

## 🌐 API Information

This app uses the **Open-Meteo Marine API**:
- 100% Free for non-commercial use
- No API key required
- Provides: Wave height, period, direction, wind, swell data
- Documentation: [open-meteo.com/en/docs/marine-weather-api](https://open-meteo.com/en/docs/marine-weather-api)

## 📲 Testing on Your Phone

### Option 1: Expo Go (Easiest)
- Install Expo Go app
- Scan QR code from `npm start`
- Instant updates when you save files

### Option 2: Build for Testing
```bash
# Create development build
npx expo prebuild
```

### Option 3: Share with Others
```bash
# Publish to Expo (free)
npx expo publish
```

## 🛠️ Development Commands

```bash
# Start development server
npm start

# Start with QR code in terminal
npm start

# Start on Android simulator
npm run android

# Start on iOS simulator (Mac only)
npm run ios

# Start web version
npm run web

# Clear cache and restart
npx expo start -c
```

## 📦 Project Dependencies

- **React Native** - Mobile framework
- **Expo** - Development platform
- **React Navigation** - Screen navigation
- **AsyncStorage** - Data persistence
- **Expo Linear Gradient** - Beautiful gradients

## 🚢 Publishing to App Stores

When you're ready to publish:

1. **Create Expo account**: Sign up at [expo.dev](https://expo.dev)

2. **Configure EAS Build**:
   ```bash
   npm install -g eas-cli
   eas build:configure
   ```

3. **Build for iOS**:
   ```bash
   eas build --platform ios
   ```

4. **Build for Android**:
   ```bash
   eas build --platform android
   ```

5. **Submit to stores**:
   ```bash
   eas submit --platform ios
   eas submit --platform android
   ```

## 🐛 Troubleshooting

### App won't start?
```bash
# Clear cache
npx expo start -c

# Reinstall dependencies
rm -rf node_modules
npm install
```

### Can't see QR code?
```bash
# Press 'w' to open in web browser
# Or use tunnel mode
npx expo start --tunnel
```

### Phone won't connect?
- Make sure phone and computer are on the same Wi-Fi
- Try using tunnel mode (slower but works on different networks)
- Check firewall settings

## 📚 Learning Resources

- **Expo Docs**: [docs.expo.dev](https://docs.expo.dev)
- **React Native**: [reactnative.dev](https://reactnative.dev)
- **React Navigation**: [reactnavigation.org](https://reactnavigation.org)

## 🏗️ Future Enhancements

Ideas for expansion:
- [ ] Add more regions (other surf destinations)
- [ ] Tide information
- [ ] Push notifications for good conditions
- [ ] Favorite beaches
- [ ] Surf session tracking
- [ ] Social features (share conditions)
- [ ] Camera integration for wave videos
- [ ] Weather radar overlay
- [ ] Multi-day forecast charts

## 📄 License

MIT License - Feel free to use and modify!

## 🙏 Credits

- **Design**: Based on Surfcheck concept by Barbara
- **Marine Data**: Open-Meteo Marine API
- **Built with**: React Native + Expo
- **Location**: Florianopolis surf beaches

---

**Happy Surfing! 🏄‍♂️🌊**

For questions or issues, check the Expo documentation or React Native community.
