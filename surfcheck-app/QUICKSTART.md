# 🚀 Surfcheck - Quick Start Guide

## For Barbara (Designer with No Coding Experience)

### Step 1: Install Required Software

1. **Install Node.js**
   - Go to [nodejs.org](https://nodejs.org)
   - Download and install the LTS version
   - Restart your computer after installation

2. **Install Expo Go on your phone**
   - iPhone: [App Store Link](https://apps.apple.com/app/expo-go/id982107779)
   - Android: [Play Store Link](https://play.google.com/store/apps/details?id=host.exp.exponent)

### Step 2: Open the Project

1. Open **Terminal** (Mac) or **Command Prompt** (Windows)

2. Navigate to the surfcheck-app folder:
   ```bash
   cd path/to/surfcheck-app
   ```

3. Install all dependencies (only needed once):
   ```bash
   npm install
   ```
   This will take 2-3 minutes ☕

### Step 3: Run the App

1. Start the development server:
   ```bash
   npm start
   ```

2. Wait for a QR code to appear in your terminal

3. **On your phone:**
   - Make sure you're on the same Wi-Fi as your computer
   - Open the **Expo Go** app
   - Scan the QR code:
     - **iPhone**: Open Camera app and point at QR code
     - **Android**: Tap "Scan QR Code" in Expo Go

4. The app will load on your phone! 🎉

### Step 4: Make Changes (Optional)

The app will automatically reload when you save changes to any file!

**Try this:**
1. Open `src/screens/HomeScreen.js`
2. Find the line: `<Text>Good Morning, Surfer!</Text>`
3. Change it to: `<Text>Bom dia, Surfista!</Text>`
4. Save the file
5. Watch it update on your phone instantly! ⚡

## 📱 What You'll See

1. **First Time**: Onboarding screens asking about your surf level
2. **After Onboarding**: Home screen with real-time surf conditions for 6 Florianopolis beaches
3. **Tap a beach**: See detailed conditions (waves, wind, temperature)
4. **Pull down**: Refresh to get latest data

## 🏖️ Beaches Included

- Praia da Joaquina
- Praia Mole
- Praia do Santinho
- Praia do Campeche
- Praia do Matadeiro
- Praia da Moçambique

## 🎨 Customization Tips

### Change App Colors

Look for color codes like `#4C6EF5` in the style sections:

```javascript
// In any screen file, at the bottom:
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#4C6EF5',  // ← Change this!
  },
});
```

**Main colors used:**
- `#4C6EF5` - Blue (primary)
- `#1E1E2E` - Dark background
- `#2D2D44` - Card background
- `#FFD43B` - Yellow accent

### Change Text & Labels

Just search for text in quotes and change it:
```javascript
<Text>Your new text here</Text>
```

### Add Your Own Beach

Edit `src/data/beaches.js` and add:
```javascript
{
  id: 'mybeach',
  name: 'Your Beach Name',
  latitude: -27.xxxx,  // Get from Google Maps
  longitude: -48.xxxx,
  description: 'Your description',
  difficulty: ['beginner'],
  breakType: 'Beach break',
}
```

## 🐛 Common Issues & Solutions

### Problem: QR code doesn't appear
**Solution:**
```bash
# Stop the server (press Ctrl+C)
# Clear cache and restart
npx expo start -c
```

### Problem: Phone can't connect
**Solutions:**
- Make sure phone and computer are on same Wi-Fi
- Try pressing `t` in terminal for tunnel mode
- Check your firewall isn't blocking connections

### Problem: App crashes or shows errors
**Solution:**
```bash
# Stop the server (Ctrl+C)
# Delete and reinstall everything
rm -rf node_modules
npm install
npm start
```

### Problem: Code changes don't appear
**Solution:**
- Make sure you saved the file
- Try shaking your phone and tap "Reload"
- Or press `r` in the terminal

## 📚 Next Steps

### Share with Friends
```bash
# Publish to Expo (free)
npx expo publish
# Share the link that appears!
```

### Build a Real App
When ready to put on App Store/Play Store:
1. Create account at [expo.dev](https://expo.dev)
2. Follow the "Publishing to App Stores" section in README.md

## 💡 Tips for Designers

- **Live Preview**: The app reloads automatically - no need to refresh!
- **Style Like CSS**: The styling is similar to web CSS
- **Figma to Code**: Use your design values for colors, spacing, fonts
- **Emoji Power**: Use emoji instead of icons (🏄 🌊 💨 🌡️)
- **Play & Learn**: Can't break anything - just experiment!

## 🆘 Need Help?

- Check **README.md** for detailed documentation
- Expo docs: [docs.expo.dev](https://docs.expo.dev)
- React Native docs: [reactnative.dev](https://reactnative.dev)

---

**You're all set! Now run `npm start` and start surfing! 🏄‍♂️**
