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
    borderRadius: borderRadius.md,
    marginRight: spacing.md,
    marginBottom: spacing.md,
    ...shadows.small,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: scaleHeight(200),
    borderTopLeftRadius: borderRadius.md,
    borderTopRightRadius: borderRadius.md,
    overflow: 'hidden',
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
    borderRadius: borderRadius.sm,
  },
  discountText: {
    ...typography.caption,
    color: colors.white,
    fontWeight: '700',
  },
  content: {
    padding: spacing.sm,
  },
  title: {
    ...typography.body2,
    fontWeight: '600',
    color: colors.text,
    marginBottom: spacing.xs,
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
  },
  rating: {
    ...typography.caption,
    color: colors.rating,
    fontWeight: '600',
    marginRight: spacing.xs,
  },
  reviews: {
    ...typography.caption,
    color: colors.textLight,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  price: {
    ...typography.h6,
    color: colors.primary,
    fontWeight: '700',
    marginRight: spacing.sm,
  },
  originalPrice: {
    ...typography.caption,
    color: colors.textLight,
    textDecorationLine: 'line-through',
  },
  addButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
  },
  addButtonText: {
    ...typography.caption,
    color: colors.white,
    fontWeight: '600',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.sm,
    padding: spacing.xs,
  },
  quantityButton: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.sm,
  },
  quantityButtonText: {
    ...typography.body1,
    color: colors.white,
    fontWeight: '700',
  },
  quantity: {
    ...typography.body1,
    fontWeight: '600',
    color: colors.text,
    minWidth: 30,
    textAlign: 'center',
  },
});

// Made with Bob
