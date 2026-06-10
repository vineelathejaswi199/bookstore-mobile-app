import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { BookCard } from '../components/BookCard';
import { Header } from '../components/Header';
import { SearchBar } from '../components/SearchBar';
import { useCart } from '../context/CartContext';
import { booksData, categories } from '../data/books';
import { colors, spacing, typography, borderRadius } from '../utils/theme';
import { scaleHeight } from '../utils/responsive';

type BrowseScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'MainTabs'>;

interface BrowseScreenProps {
  navigation: BrowseScreenNavigationProp;
}

export const BrowseScreen: React.FC<BrowseScreenProps> = ({ navigation }) => {
  const { addToCart, cartItems, updateQuantity } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredBooks = useMemo(() => {
    let filtered = booksData;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(book => book.category === selectedCategory);
      console.log(`Filtering by category: ${selectedCategory}, found ${filtered.length} books`);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        book =>
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query) ||
          book.category.toLowerCase().includes(query)
      );
      console.log(`Filtering by search: ${searchQuery}, found ${filtered.length} books`);
    }

    return filtered;
  }, [searchQuery, selectedCategory]);

  const handleBookPress = (bookId: string) => {
    navigation.navigate('BookDetail', { bookId });
  };

  const getBookQuantity = (bookId: string) => {
    const item = cartItems.find(item => item.book.id === bookId);
    return item ? item.quantity : 0;
  };

  return (
    <View style={styles.container}>
      <Header title="Browse Books" />
      
      <View style={styles.content}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            onClear={() => setSearchQuery('')}
          />
        </View>

        {/* Category Filter */}
        <View style={styles.categoriesContainer}>
          <FlatList
            horizontal
            data={categories}
            keyExtractor={item => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.categoryChip,
                  selectedCategory === item && styles.categoryChipActive,
                ]}
                onPress={() => setSelectedCategory(item)}
              >
                <Text
                  style={[
                    styles.categoryChipText,
                    selectedCategory === item && styles.categoryChipTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            )}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* Results Count */}
        <View style={styles.resultsHeader}>
          <Text style={styles.resultsText}>
            {filteredBooks.length} {filteredBooks.length === 1 ? 'book' : 'books'} found
          </Text>
        </View>

        {/* Books Grid */}
        <FlatList
          data={filteredBooks}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={styles.bookCardWrapper}>
              <BookCard
                book={item}
                onPress={() => handleBookPress(item.id)}
                onAddToCart={() => addToCart(item)}
                cartQuantity={getBookQuantity(item.id)}
                onUpdateQuantity={(quantity) => updateQuantity(item.id, quantity)}
              />
            </View>
          )}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.booksList}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No books found</Text>
              <Text style={styles.emptySubtext}>
                Try adjusting your search or filters
              </Text>
            </View>
          }
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  categoriesContainer: {
    marginBottom: spacing.md,
    backgroundColor: colors.white,
    paddingVertical: spacing.md,
    shadowColor: colors.shadowDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  categoriesList: {
    paddingHorizontal: spacing.md,
  },
  categoryChip: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
    borderRadius: borderRadius.round,
    marginRight: spacing.sm,
    borderWidth: 2,
    borderColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  categoryChipText: {
    ...typography.body2,
    color: colors.primary,
    fontWeight: '700',
    fontSize: 13,
  },
  categoryChipTextActive: {
    color: colors.white,
    fontWeight: '800',
  },
  resultsHeader: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    paddingTop: spacing.sm,
  },
  resultsText: {
    ...typography.body2,
    color: colors.textSecondary,
    fontWeight: '600',
    fontSize: 13,
  },
  booksList: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  bookCardWrapper: {
    flex: 1,
    maxWidth: '50%',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyText: {
    ...typography.h5,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
    fontWeight: '700',
  },
  emptySubtext: {
    ...typography.body2,
    color: colors.textLight,
  },
});

// Made with Bob
