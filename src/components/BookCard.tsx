import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Book } from '../types';
import { colors, spacing, typography, borderRadius, shadows } from '../utils/theme';
import { scaleWidth, scaleHeight } from '../utils/responsive';

interface BookCardProps {
  book: Book;
  onPress: () => void;
  onAddToCart?: () => void;
  cartQuantity?: number;
  onUpdateQuantity?: (quantity: number) => void;
}

export const BookCard: React.FC<BookCardProps> = ({
  book,
  onPress,
  onAddToCart,
  cartQuantity = 0,
  onUpdateQuantity,
}) => {
  const hasDiscount = book.originalPrice && book.originalPrice > book.price;

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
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
      
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {book.title}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          {book.author}
        </Text>
        
        <View style={styles.ratingContainer}>
          <Text style={styles.rating}>★ {book.rating.toFixed(1)}</Text>
          <Text style={styles.reviews}>({book.reviews})</Text>
        </View>
        
        <View style={styles.priceContainer}>
          <Text style={styles.price}>${book.price.toFixed(2)}</Text>
          {hasDiscount && (
            <Text style={styles.originalPrice}>
              ${book.originalPrice!.toFixed(2)}
            </Text>
          )}
        </View>
        
        {onAddToCart && cartQuantity === 0 && (
          <TouchableOpacity
            style={styles.addButton}
            onPress={(e) => {
              e.stopPropagation();
              onAddToCart();
            }}
            activeOpacity={0.8}
          >
            <Text style={styles.addButtonText}>Add to Cart</Text>
          </TouchableOpacity>
        )}
        
        {cartQuantity > 0 && onUpdateQuantity && (
          <View style={styles.quantityContainer}>
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={(e) => {
                e.stopPropagation();
                onUpdateQuantity(cartQuantity - 1);
              }}
              activeOpacity={0.8}
            >
              <Text style={styles.quantityButtonText}>−</Text>
            </TouchableOpacity>
            
            <Text style={styles.quantity}>{cartQuantity}</Text>
            
            <TouchableOpacity
              style={styles.quantityButton}
              onPress={(e) => {
                e.stopPropagation();
                onUpdateQuantity(cartQuantity + 1);
              }}
              activeOpacity={0.8}
            >
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: scaleWidth(160),
    backgroundColor: colors.card,
    borderRadius: borderRadius.lg,
    marginRight: spacing.md,
    marginBottom: spacing.md,
    ...shadows.medium,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: scaleHeight(200),
    backgroundColor: colors.surface,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.discount,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.round,
    ...shadows.small,
  },
  discountText: {
    ...typography.caption,
    color: colors.white,
    fontWeight: '700',
    fontSize: 10,
  },
  content: {
    padding: spacing.md,
  },
  title: {
    ...typography.body2,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.xs,
    lineHeight: 18,
  },
  author: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.round,
    alignSelf: 'flex-start',
  },
  rating: {
    ...typography.caption,
    color: colors.rating,
    fontWeight: '700',
    marginRight: spacing.xs,
    fontSize: 11,
  },
  reviews: {
    ...typography.caption,
    color: colors.textSecondary,
    fontSize: 10,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  price: {
    ...typography.h6,
    color: colors.primary,
    fontWeight: '800',
    marginRight: spacing.sm,
  },
  originalPrice: {
    ...typography.caption,
    color: colors.textLight,
    textDecorationLine: 'line-through',
  },
  addButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm + 2,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    ...shadows.small,
  },
  addButtonText: {
    ...typography.caption,
    color: colors.white,
    fontWeight: '700',
    fontSize: 12,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  quantityButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.md,
    ...shadows.small,
  },
  quantityButtonText: {
    ...typography.body1,
    color: colors.white,
    fontWeight: '700',
    fontSize: 18,
  },
  quantity: {
    ...typography.body1,
    fontWeight: '700',
    color: colors.text,
    minWidth: 30,
    textAlign: 'center',
  },
});

// Made with Bob
