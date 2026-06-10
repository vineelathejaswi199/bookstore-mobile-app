import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '../components/Header';
import { useCart } from '../context/CartContext';
import { colors, spacing, typography, borderRadius, shadows } from '../utils/theme';
import { scaleHeight, scaleWidth } from '../utils/responsive';

export const CartScreen: React.FC = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

  const renderCartItem = ({ item }: { item: any }) => (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.book.coverImage }} style={styles.itemImage} />
      
      <View style={styles.itemDetails}>
        <Text style={styles.itemTitle} numberOfLines={2}>
          {item.book.title}
        </Text>
        <Text style={styles.itemAuthor} numberOfLines={1}>
          {item.book.author}
        </Text>
        <Text style={styles.itemPrice}>${item.book.price.toFixed(2)}</Text>
      </View>

      <View style={styles.itemActions}>
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => updateQuantity(item.book.id, item.quantity - 1)}
          >
            <Text style={styles.quantityButtonText}>−</Text>
          </TouchableOpacity>
          
          <Text style={styles.quantity}>{item.quantity}</Text>
          
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => updateQuantity(item.book.id, item.quantity + 1)}
          >
            <Text style={styles.quantityButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => removeFromCart(item.book.id)}
        >
          <Text style={styles.removeButtonText}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (cartItems.length === 0) {
    return (
      <View style={styles.container}>
        <Header title="Shopping Cart" />
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>◉</Text>
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>
            Add some books to get started
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header
        title="Shopping Cart"
        rightComponent={
          <TouchableOpacity onPress={clearCart}>
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        }
      />
      
      <FlatList
        data={cartItems}
        keyExtractor={item => item.book.id}
        renderItem={renderCartItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <SafeAreaView edges={['bottom']} style={styles.footerSafeArea}>
        <View style={styles.footer}>
          <View style={styles.totalContainer}>
            <Text style={styles.totalLabel}>Total:</Text>
            <Text style={styles.totalAmount}>${getCartTotal().toFixed(2)}</Text>
          </View>
          
          <TouchableOpacity style={styles.checkoutButton} activeOpacity={0.8}>
            <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  listContent: {
    padding: spacing.md,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.medium,
    borderWidth: 1,
    borderColor: colors.border,
  },
  itemImage: {
    width: scaleWidth(80),
    height: scaleHeight(120),
    borderRadius: borderRadius.md,
    backgroundColor: colors.surface,
  },
  itemDetails: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'space-between',
  },
  itemTitle: {
    ...typography.body1,
    fontWeight: '700',
    color: colors.text,
    lineHeight: 20,
  },
  itemAuthor: {
    ...typography.body2,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  itemPrice: {
    ...typography.h6,
    color: colors.primary,
    fontWeight: '800',
    marginTop: spacing.xs,
  },
  itemActions: {
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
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
    borderRadius: borderRadius.sm,
    ...shadows.small,
  },
  quantityButtonText: {
    ...typography.h6,
    color: colors.white,
    fontWeight: '800',
    fontSize: 18,
  },
  quantity: {
    ...typography.body1,
    fontWeight: '700',
    marginHorizontal: spacing.md,
    minWidth: 28,
    textAlign: 'center',
    color: colors.text,
  },
  removeButton: {
    padding: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.sm,
  },
  removeButtonText: {
    ...typography.caption,
    color: colors.error,
    fontWeight: '700',
    fontSize: 11,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
  },
  emptyIcon: {
    fontSize: 80,
    marginBottom: spacing.lg,
    color: colors.textLight,
  },
  emptyTitle: {
    ...typography.h4,
    color: colors.text,
    fontWeight: '800',
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    ...typography.body1,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  clearText: {
    ...typography.body2,
    color: colors.white,
    fontWeight: '700',
    fontSize: 14,
  },
  footerSafeArea: {
    backgroundColor: colors.white,
  },
  footer: {
    padding: spacing.lg,
    backgroundColor: colors.white,
    borderTopWidth: 2,
    borderTopColor: colors.border,
    ...shadows.large,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
    paddingVertical: spacing.sm,
  },
  totalLabel: {
    ...typography.h5,
    color: colors.text,
    fontWeight: '700',
  },
  totalAmount: {
    ...typography.h3,
    color: colors.primary,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  checkoutButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md + 4,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    ...shadows.medium,
  },
  checkoutButtonText: {
    ...typography.button,
    color: colors.white,
    fontWeight: '800',
    fontSize: 16,
    letterSpacing: 1,
  },
});

// Made with Bob
