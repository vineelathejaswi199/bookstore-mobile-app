import React from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { Header } from '../components/Header';
import { useCart } from '../context/CartContext';
import { booksData } from '../data/books';
import { colors, spacing, typography, borderRadius, shadows } from '../utils/theme';
import { scaleHeight, scaleWidth } from '../utils/responsive';

type BookDetailScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'BookDetail'
>;
type BookDetailScreenRouteProp = RouteProp<RootStackParamList, 'BookDetail'>;

interface BookDetailScreenProps {
  navigation: BookDetailScreenNavigationProp;
  route: BookDetailScreenRouteProp;
}

export const BookDetailScreen: React.FC<BookDetailScreenProps> = ({
  navigation,
  route,
}) => {
  const { bookId } = route.params;
  const { addToCart } = useCart();
  const book = booksData.find(b => b.id === bookId);

  if (!book) {
    return (
      <View style={styles.container}>
        <Header title="Book Not Found" showBack onBackPress={() => navigation.goBack()} />
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Book not found</Text>
        </View>
      </View>
    );
  }

  const hasDiscount = book.originalPrice && book.originalPrice > book.price;

  const handleAddToCart = () => {
    addToCart(book);
    // Show a simple alert or toast (for now, just navigate back)
  };

  return (
    <View style={styles.container}>
      <Header
        title={book.title}
        showBack
        onBackPress={() => navigation.goBack()}
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Book Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: book.coverImage }}
            style={styles.image}
            resizeMode="cover"
          />
          {hasDiscount && (
            <View style={styles.discountBadge}>
              <Text style={styles.discountText}>
                {Math.round(((book.originalPrice! - book.price) / book.originalPrice!) * 100)}% OFF
              </Text>
            </View>
          )}
        </View>

        {/* Book Info */}
        <View style={styles.content}>
          <Text style={styles.title}>{book.title}</Text>
          <Text style={styles.author}>by {book.author}</Text>

          {/* Rating */}
          <View style={styles.ratingContainer}>
            <Text style={styles.rating}>★ {book.rating.toFixed(1)}</Text>
            <Text style={styles.reviews}>({book.reviews} reviews)</Text>
          </View>

          {/* Price */}
          <View style={styles.priceContainer}>
            <Text style={styles.price}>${book.price.toFixed(2)}</Text>
            {hasDiscount && (
              <Text style={styles.originalPrice}>
                ${book.originalPrice!.toFixed(2)}
              </Text>
            )}
          </View>

          {/* Stock Status */}
          <View style={styles.stockContainer}>
            <View style={[styles.stockDot, book.inStock && styles.stockDotInStock]} />
            <Text style={[styles.stockText, book.inStock && styles.stockTextInStock]}>
              {book.inStock ? 'In Stock' : 'Out of Stock'}
            </Text>
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{book.description}</Text>
          </View>

          {/* Book Details */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Book Details</Text>
            <View style={styles.detailsGrid}>
              <DetailRow label="ISBN" value={book.isbn} />
              <DetailRow label="Pages" value={book.pages.toString()} />
              <DetailRow label="Language" value={book.language} />
              <DetailRow label="Publisher" value={book.publisher} />
              <DetailRow label="Published" value={new Date(book.publishDate).toLocaleDateString()} />
              <DetailRow label="Category" value={book.category} />
            </View>
          </View>

          <View style={styles.bottomSpacing} />
        </View>
      </ScrollView>

      {/* Add to Cart Button */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.addButton, !book.inStock && styles.addButtonDisabled]}
          onPress={handleAddToCart}
          disabled={!book.inStock}
          activeOpacity={0.8}
        >
          <Text style={styles.addButtonText}>
            {book.inStock ? 'Add to Cart' : 'Out of Stock'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const DetailRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.detailRow}>
    <Text style={styles.detailLabel}>{label}:</Text>
    <Text style={styles.detailValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  imageContainer: {
    width: '100%',
    height: scaleHeight(400),
    backgroundColor: colors.surface,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    backgroundColor: colors.discount,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  discountText: {
    ...typography.body2,
    color: colors.white,
    fontWeight: '700',
  },
  content: {
    padding: spacing.lg,
  },
  title: {
    ...typography.h3,
    color: colors.text,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  author: {
    ...typography.h6,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  rating: {
    ...typography.h6,
    color: colors.rating,
    fontWeight: '700',
    marginRight: spacing.sm,
  },
  reviews: {
    ...typography.body2,
    color: colors.textSecondary,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  price: {
    ...typography.h2,
    color: colors.primary,
    fontWeight: '700',
    marginRight: spacing.md,
  },
  originalPrice: {
    ...typography.h6,
    color: colors.textLight,
    textDecorationLine: 'line-through',
  },
  stockContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  stockDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.error,
    marginRight: spacing.sm,
  },
  stockDotInStock: {
    backgroundColor: colors.success,
  },
  stockText: {
    ...typography.body2,
    color: colors.error,
    fontWeight: '600',
  },
  stockTextInStock: {
    color: colors.success,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h5,
    color: colors.text,
    fontWeight: '700',
    marginBottom: spacing.md,
  },
  description: {
    ...typography.body1,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  detailsGrid: {
    gap: spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  detailLabel: {
    ...typography.body2,
    color: colors.textSecondary,
    fontWeight: '600',
    width: scaleWidth(100),
  },
  detailValue: {
    ...typography.body2,
    color: colors.text,
    flex: 1,
  },
  bottomSpacing: {
    height: scaleHeight(80),
  },
  footer: {
    padding: spacing.md,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    ...shadows.medium,
  },
  addButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  addButtonDisabled: {
    backgroundColor: colors.textLight,
  },
  addButtonText: {
    ...typography.button,
    color: colors.white,
    fontWeight: '700',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    ...typography.h5,
    color: colors.textSecondary,
  },
});

// Made with Bob
