import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import { colors, spacing, typography } from '../../theme';

const { width } = Dimensions.get('window');

interface WishlistItem {
  id: number;
  name: string;
  price: string;
  originalPrice: string;
  emoji: string;
  rating: number;
  discount: number;
}

const Wishlist: React.FC<{ navigation: any }> = ({ navigation }) => {
  const wishlistItems: WishlistItem[] = [
    {
      id: 1,
      name: 'Pro Running Shoes',
      price: '$120',
      originalPrice: '$150',
      emoji: '👟',
      rating: 4.8,
      discount: 20,
    },
    {
      id: 2,
      name: 'Sports T-Shirt',
      price: '$30',
      originalPrice: '$45',
      emoji: '👕',
      rating: 4.5,
      discount: 33,
    },
    {
      id: 3,
      name: 'Gym Weights',
      price: '$85',
      originalPrice: '$120',
      emoji: '🪜',
      rating: 4.6,
      discount: 29,
    },
    {
      id: 4,
      name: 'Yoga Mat',
      price: '$45',
      originalPrice: '$65',
      emoji: '📿',
      rating: 4.9,
      discount: 31,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Wishlist</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.subtitle}>{wishlistItems.length} items saved</Text>

          <View style={styles.gridContainer}>
            {wishlistItems.map((item) => (
              <TouchableOpacity key={item.id} style={styles.wishlistCard}>
                <View style={styles.cardImageContainer}>
                  <Text style={styles.cardImage}>{item.emoji}</Text>
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>{item.discount}%</Text>
                  </View>
                </View>

                <View style={styles.cardContent}>
                  <Text style={styles.cardName} numberOfLines={2}>
                    {item.name}
                  </Text>

                  <View style={styles.ratingRow}>
                    <Text style={styles.ratingEmoji}>⭐</Text>
                    <Text style={styles.ratingValue}>{item.rating}</Text>
                  </View>

                  <View style={styles.priceRow}>
                    <Text style={styles.cardPrice}>{item.price}</Text>
                    <Text style={styles.originalPrice}>{item.originalPrice}</Text>
                  </View>

                  <TouchableOpacity style={styles.addButton}>
                    <Text style={styles.addButtonText}>Add to Cart</Text>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  backButton: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  headerTitle: {
    fontSize: typography.fontSize.h3,
    fontWeight: '700',
    color: colors.gray[900],
  },
  content: {
    padding: spacing.lg,
    paddingTop: spacing.xl,
  },
  subtitle: {
    fontSize: 14,
    color: colors.gray[500],
    marginBottom: spacing.lg,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  wishlistCard: {
    width: '48%',
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.gray[100],
  },
  cardImageContainer: {
    width: '100%',
    height: 120,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cardImage: {
    fontSize: 40,
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: colors.error,
    borderRadius: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  discountText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.white,
  },
  cardContent: {
    padding: spacing.md,
  },
  cardName: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.gray[900],
    marginBottom: spacing.sm,
    lineHeight: 18,
    height: 36,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  ratingEmoji: {
    fontSize: 12,
  },
  ratingValue: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.gray[900],
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  cardPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.primary,
  },
  originalPrice: {
    fontSize: 11,
    color: colors.gray[400],
    textDecorationLine: 'line-through',
  },
  addButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: spacing.sm,
    alignItems: 'center',
  },
  addButtonText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
});

export default Wishlist;
