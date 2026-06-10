import React from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { RootStackParamList, MainTabParamList } from '../types';
import { BookCard } from '../components/BookCard';
import { Header } from '../components/Header';
import { useCart } from '../context/CartContext';
import { booksData } from '../data/books';
import { colors, spacing, typography } from '../utils/theme';
import { scaleHeight } from '../utils/responsive';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;
type TabNavigationProp = BottomTabNavigationProp<MainTabParamList>;

interface HomeScreenProps {
  navigation: HomeScreenNavigationProp;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const tabNavigation = useNavigation<TabNavigationProp>();
  const { addToCart, getCartItemsCount, cartItems, updateQuantity } = useCart();
  const featuredBooks = booksData.filter(book => book.featured);
  const newArrivals = booksData.slice(0, 4);

  const handleBookPress = (bookId: string) => {
    navigation.navigate('BookDetail', { bookId });
  };

  const getBookQuantity = (bookId: string) => {
    const item = cartItems.find(item => item.book.id === bookId);
    return item ? item.quantity : 0;
  };

  const handleCategoryPress = (categoryName: string) => {
    // Navigate to Browse tab
    tabNavigation.navigate('Browse');
    // Note: The category filter will need to be set via a shared state or event
  };

  const cartBadge = (
    <View style={styles.cartBadgeContainer}>
      <Text style={styles.cartIcon}>◉</Text>
      {getCartItemsCount() > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{getCartItemsCount()}</Text>
        </View>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <Header title="Bookstore" rightComponent={cartBadge} />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <Text style={styles.heroTitle}>Discover Your Next</Text>
          <Text style={styles.heroTitle}>Great Read</Text>
          <Text style={styles.heroSubtitle}>
            Explore thousands of books across all genres
          </Text>
        </View>

        {/* Featured Books */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Books</Text>
            <TouchableOpacity onPress={() => tabNavigation.navigate('Browse')}>
              <Text style={styles.seeAll}>See All →</Text>
            </TouchableOpacity>
          </View>
          
          <FlatList
            horizontal
            data={featuredBooks}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <BookCard
                book={item}
                onPress={() => handleBookPress(item.id)}
                onAddToCart={() => addToCart(item)}
                cartQuantity={getBookQuantity(item.id)}
                onUpdateQuantity={(quantity) => updateQuantity(item.id, quantity)}
              />
            )}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Browse by Category</Text>
          <View style={styles.categoriesGrid}>
            {[
              { name: 'Classic Literature', icon: '◈' },
              { name: 'Science Fiction', icon: '◆' },
              { name: 'Fantasy', icon: '◇' },
              { name: 'Romance', icon: '♥' },
              { name: 'Coming of Age', icon: '◉' },
              { name: 'Mystery', icon: '◎' },
            ].map((category) => (
              <TouchableOpacity
                key={category.name}
                style={styles.categoryCard}
                onPress={() => handleCategoryPress(category.name)}
              >
                <Text style={styles.categoryIcon}>{category.icon}</Text>
                <Text style={styles.categoryText}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* New Arrivals */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>New Arrivals</Text>
            <TouchableOpacity onPress={() => tabNavigation.navigate('Browse')}>
              <Text style={styles.seeAll}>See All →</Text>
            </TouchableOpacity>
          </View>
          
          <FlatList
            horizontal
            data={newArrivals}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <BookCard
                book={item}
                onPress={() => handleBookPress(item.id)}
                onAddToCart={() => addToCart(item)}
                cartQuantity={getBookQuantity(item.id)}
                onUpdateQuantity={(quantity) => updateQuantity(item.id, quantity)}
              />
            )}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  cartBadgeContainer: {
    position: 'relative',
  },
  cartIcon: {
    fontSize: 24,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -8,
    backgroundColor: colors.error,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  badgeText: {
    ...typography.caption,
    fontSize: 10,
    color: colors.white,
    fontWeight: '700',
  },
  heroSection: {
    backgroundColor: colors.primaryLight,
    padding: spacing.xl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xxl,
  },
  heroTitle: {
    ...typography.h2,
    color: colors.white,
    fontWeight: '700',
  },
  heroSubtitle: {
    ...typography.body1,
    color: colors.white,
    marginTop: spacing.md,
    opacity: 0.9,
  },
  section: {
    marginTop: spacing.xl,
    paddingHorizontal: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.text,
    fontWeight: '700',
  },
  seeAll: {
    ...typography.body2,
    color: colors.primary,
    fontWeight: '600',
  },
  horizontalList: {
    paddingRight: spacing.md,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  categoryCard: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  categoryIcon: {
    fontSize: 20,
  },
  categoryText: {
    ...typography.body2,
    color: colors.text,
    fontWeight: '600',
  },
  bottomSpacing: {
    height: scaleHeight(40),
  },
});

// Made with Bob
