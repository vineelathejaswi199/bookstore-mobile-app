# 🚀 Setup Guide - Bookstore App

## ⚠️ Important: Path Issue

**Current Issue**: The project is located in a path with spaces: `/Users/vineelathejaswi/Desktop/app react native demo bob/BookstoreApp`

React Native's iOS build tools (CocoaPods) have known issues with paths containing spaces. This causes the pod install to fail.

## 🔧 Solution Options

### Option 1: Move Project (Recommended)
Move the project to a path without spaces:

```bash
# From Desktop
cd ~/Desktop
mv "app react native demo bob" app-react-native-demo-bob
cd app-react-native-demo-bob/BookstoreApp

# Then install iOS dependencies
cd ios
bundle install
bundle exec pod install
cd ..

# Run the app
npx react-native run-ios
```

### Option 2: Use Android (If iOS fails)
Android build tools handle spaces better:

```bash
cd BookstoreApp
npx react-native run-android
```

### Option 3: Create Symbolic Link
Create a symlink without spaces:

```bash
cd ~/Desktop
ln -s "app react native demo bob" app-rn-demo
cd app-rn-demo/BookstoreApp

# Then proceed with iOS setup
cd ios
bundle install
bundle exec pod install
cd ..
npx react-native run-ios
```

## 📱 Running the App

### Prerequisites
1. **Metro Bundler** must be running:
   ```bash
   cd BookstoreApp
   npm start
   ```

2. **For iOS**:
   - Xcode installed
   - iOS Simulator or physical device
   - CocoaPods dependencies installed

3. **For Android**:
   - Android Studio installed
   - Android SDK configured
   - Emulator running or physical device connected

### Start Commands

#### iOS
```bash
# Terminal 1: Start Metro
npm start

# Terminal 2: Run iOS
npx react-native run-ios

# Or specify simulator
npx react-native run-ios --simulator="iPhone 15 Pro"
```

#### Android
```bash
# Terminal 1: Start Metro
npm start

# Terminal 2: Run Android
npx react-native run-android
```

## 🐛 Troubleshooting

### Port Already in Use (8081)
```bash
# Kill process on port 8081
lsof -ti:8081 | xargs kill -9

# Or use different port
npx react-native start --port 8082
```

### iOS Pod Install Fails
```bash
# Clean and reinstall
cd ios
rm -rf Pods Podfile.lock
bundle exec pod install --repo-update
cd ..
```

### Android Build Fails
```bash
# Clean build
cd android
./gradlew clean
cd ..

# Rebuild
npx react-native run-android
```

### Metro Bundler Issues
```bash
# Clear cache
npx react-native start --reset-cache

# Or
rm -rf node_modules
npm install
```

### TypeScript Errors
The TypeScript errors you see are expected before dependencies are installed. After running `npm install`, they should resolve.

## ✅ Verification Steps

1. **Check Dependencies**:
   ```bash
   npm list react-native
   ```

2. **Check Environment**:
   ```bash
   npx react-native doctor
   ```

3. **Test Metro**:
   ```bash
   npm start
   # Should start on http://localhost:8081
   ```

## 📦 What's Included

The app is fully built with:
- ✅ All screens implemented (Home, Browse, Detail, Cart, Profile)
- ✅ Navigation configured (Stack + Bottom Tabs)
- ✅ State management (Cart Context)
- ✅ Responsive utilities
- ✅ Theme system
- ✅ Sample data (8 books)
- ✅ TypeScript types
- ✅ All components ready

## 🎯 Next Steps After Setup

Once the app runs successfully:

1. **Test Features**:
   - Browse books
   - Search and filter
   - View book details
   - Add to cart
   - Manage cart items

2. **Customize**:
   - Add more books in `src/data/books.ts`
   - Modify theme in `src/utils/theme.ts`
   - Adjust responsive scaling in `src/utils/responsive.ts`

3. **Extend**:
   - Add user authentication
   - Integrate payment gateway
   - Add backend API
   - Implement wishlist
   - Add reviews system

## 📞 Support

If you encounter issues:
1. Check this guide first
2. Review error messages carefully
3. Ensure all prerequisites are met
4. Try cleaning and rebuilding

---

**Note**: The main issue preventing the app from running is the space in the directory path. Once resolved, the app should run smoothly on both iOS and Android.