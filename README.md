# 📚 Bookstore App - React Native eCommerce Solution

A fully responsive, feature-rich eCommerce bookstore application built with React Native, designed to work seamlessly across iOS and Android devices.

## 🌟 Features

### Core Functionality
- **Home Screen**: Featured books, categories, and new arrivals
- **Browse & Search**: Advanced search with category filtering
- **Book Details**: Comprehensive book information with ratings and reviews
- **Shopping Cart**: Full cart management with quantity controls
- **User Profile**: Account management and settings

### Technical Features
- ✅ Fully responsive design with custom scaling utilities
- ✅ TypeScript for type safety
- ✅ Context API for state management
- ✅ React Navigation for seamless navigation
- ✅ Custom theme system with consistent styling
- ✅ Optimized for multiple screen sizes (phones & tablets)
- ✅ Clean, maintainable code architecture

## 📱 Responsive Design

The app uses custom responsive utilities that scale based on device dimensions:

- **scaleWidth()**: Scales values based on screen width
- **scaleHeight()**: Scales values based on screen height
- **scaleFontSize()**: Scales fonts with PixelRatio for crisp text
- **moderateScale()**: Provides balanced scaling
- **Breakpoints**: Supports small, medium, large, tablet, and desktop sizes

## 🏗️ Project Structure

```
BookstoreApp/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── BookCard.tsx
│   │   ├── Header.tsx
│   │   └── SearchBar.tsx
│   ├── screens/            # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── BrowseScreen.tsx
│   │   ├── BookDetailScreen.tsx
│   │   ├── CartScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── navigation/         # Navigation configuration
│   │   └── AppNavigator.tsx
│   ├── context/           # State management
│   │   └── CartContext.tsx
│   ├── utils/             # Utility functions
│   │   ├── responsive.ts
│   │   └── theme.ts
│   ├── data/              # Sample data
│   │   └── books.ts
│   └── types/             # TypeScript types
│       └── index.ts
├── App.tsx                # Root component
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 22.11.0
- npm or yarn
- React Native development environment set up
- For iOS: Xcode and CocoaPods
- For Android: Android Studio and SDK

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd BookstoreApp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **For iOS, install CocoaPods dependencies:**
   ```bash
   cd ios
   bundle install
   bundle exec pod install
   cd ..
   ```

### Running the App

#### iOS
```bash
npm run ios
# or
npx react-native run-ios
```

#### Android
```bash
npm run android
# or
npx react-native run-android
```

#### Start Metro Bundler
```bash
npm start
# or
npx react-native start
```

## 🎨 Theme & Styling

The app uses a centralized theme system with:

- **Colors**: Primary, secondary, background, text, and semantic colors
- **Typography**: Consistent font sizes and weights (h1-h6, body, caption)
- **Spacing**: Standardized spacing scale (xs, sm, md, lg, xl, xxl)
- **Border Radius**: Consistent corner radii
- **Shadows**: Elevation system for depth

## 🛠️ Key Technologies

- **React Native 0.85.3**: Cross-platform mobile framework
- **TypeScript**: Type-safe development
- **React Navigation**: Navigation library
- **Context API**: State management
- **React Native Safe Area Context**: Safe area handling

## 📦 Dependencies

### Core Dependencies
- react: 19.2.3
- react-native: 0.85.3
- @react-navigation/native: ^7.0.13
- @react-navigation/native-stack: ^7.1.10
- @react-navigation/bottom-tabs: ^7.2.0
- react-native-screens: ^4.4.0
- react-native-gesture-handler: ^2.22.1
- react-native-vector-icons: ^10.2.0
- react-native-safe-area-context: ^5.5.2

## 🔧 Customization

### Adding New Books
Edit `src/data/books.ts` to add or modify book data.

### Modifying Theme
Update `src/utils/theme.ts` to customize colors, typography, and spacing.

### Adjusting Responsive Behavior
Modify scaling functions in `src/utils/responsive.ts`.

## 📱 Screen Descriptions

### Home Screen
- Hero section with app branding
- Featured books carousel
- Category browsing
- New arrivals section

### Browse Screen
- Search functionality
- Category filtering
- Grid view of all books
- Real-time search results

### Book Detail Screen
- Full book information
- High-quality cover image
- Rating and reviews
- Add to cart functionality
- Stock status

### Cart Screen
- Cart items with quantity controls
- Remove items functionality
- Total calculation
- Checkout button

### Profile Screen
- User information
- Order statistics
- Settings and preferences
- Account management options

## 🎯 Future Enhancements

- [ ] User authentication
- [ ] Payment integration
- [ ] Order history
- [ ] Wishlist functionality
- [ ] Book reviews and ratings
- [ ] Push notifications
- [ ] Dark mode support
- [ ] Offline support
- [ ] Social sharing

## 📄 License

This project is created for demonstration purposes.

## 👨‍💻 Development

Built with ❤️ using React Native and modern development practices.

---

**Note**: This is a demonstration project showcasing responsive design and best practices in React Native development. The book data and images are for demonstration purposes only.
