// src/screens/Home.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  ImageBackground,
  SafeAreaView,
} from 'react-native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabParamList, RootStackParamList } from '../constants/navigation';
import { colors, spacing, typography } from '../theme';

type HomeScreenProps = BottomTabScreenProps<BottomTabParamList, 'Home'>;

const Home: React.FC<HomeScreenProps> = ({ navigation }) => {
  const rootNavigation = navigation.getParent<
    NativeStackNavigationProp<RootStackParamList>
  >();

  const handleCategoryPress = (categoryName: string) => {
    rootNavigation?.navigate('ProductsDetail', { 
      productId: 1,
      categoryName,
    });
  };

  const handleSeeAllCategories = () => {
    navigation.navigate('Products');
  };

  const handleJerseyCategory = () => {
    navigation.navigate('Products', { selectedCategory: 'Sports Jersey' });
  };

  const categories = [
    { id: 1, name: 'Running', emoji: '🏃', color: colors.primary },
    { id: 2, name: 'Gym', emoji: '🏋️', color: '#FF9500' },
    { id: 3, name: 'Yoga', emoji: '🧘', color: '#5AC8FA' },
    { id: 4, name: 'Soccer', emoji: '⚽', color: '#34C759' },
  ];

  const featuredProducts = [
    { id: 101, name: 'Pro Running Shoes', price: 120, originalPrice: 150, emoji: '👟', rating: 4.8, discount: 20 },
    { id: 102, name: 'Gym Weights', price: 85, originalPrice: 120, emoji: '🪜', rating: 4.6, discount: 29 },
    { id: 103, name: 'Yoga Mat', price: 45, originalPrice: 65, emoji: '📿', rating: 4.9, discount: 31 },
    { id: 104, name: 'Soccer Ball', price: 65, originalPrice: 90, emoji: '⚽', rating: 4.8, discount: 28 },
  ];

  const topRatedJerseys = [
    { id: 201, name: 'Premium FC Jersey', price: 55, originalPrice: 75, emoji: '👕', rating: 4.9, reviews: 289, discount: 27 },
    { id: 202, name: 'Elite Team Jersey', price: 60, originalPrice: 85, emoji: '👕', rating: 4.8, reviews: 245, discount: 29 },
    { id: 203, name: 'Classic Sport Jersey', price: 48, originalPrice: 70, emoji: '👕', rating: 4.9, reviews: 312, discount: 31 },
    { id: 204, name: 'Performance Jersey', price: 65, originalPrice: 95, emoji: '👕', rating: 4.7, reviews: 198, discount: 32 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header / Hero Banner */}
        <View style={styles.bannerContainer}>
          <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Zm9vdGJhbGx8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=900' }}
            style={styles.banner}
            imageStyle={{ borderRadius: 16 }}
          >
            <View style={styles.bannerOverlay}>
              <View style={styles.heroCentered}>
                <Text style={styles.bannerTitle}>Welcome to Sports Fitx</Text>
                <Text style={styles.bannerSubtitle}>Start your fitness journey — shop smart, train better.</Text>

                <TouchableOpacity
                  activeOpacity={0.9}
                  style={styles.ctaButton}
                  onPress={() => navigation.navigate('Products')}
                >
                  <Text style={styles.ctaButtonText}>Shop Now</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ImageBackground>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={[styles.statCard, { backgroundColor: '#FFE5E5' }]}>
            <Text style={styles.statEmoji}>🔥</Text>
            <Text style={styles.statValue}>250+</Text>
            <Text style={styles.statLabel}>Products</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#E5F3FF' }]}>
            <Text style={styles.statEmoji}>⭐</Text>
            <Text style={styles.statValue}>4.8</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#E5FFE5' }]}>
            <Text style={styles.statEmoji}>🎯</Text>
            <Text style={styles.statValue}>50K+</Text>
            <Text style={styles.statLabel}>Users</Text>
          </View>
        </View>

        {/* Categories Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <TouchableOpacity onPress={handleSeeAllCategories}>
              <Text style={styles.seeAll}>See All →</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.categoriesGrid}>
            {categories.map((category) => (
              <TouchableOpacity 
                key={category.id} 
                style={styles.categoryCard}
                onPress={() => handleCategoryPress(category.name)}
              >
                <View style={[styles.categoryCircle, { backgroundColor: category.color + '20' }]}>
                  <Text style={styles.categoryEmoji}>{category.emoji}</Text>
                </View>
                <Text style={styles.categoryName}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Featured Products Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Products</Text>
            <TouchableOpacity onPress={handleSeeAllCategories}>
              <Text style={styles.seeAll}>View All →</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.featuredGrid}>
            {featuredProducts.map((product) => (
              <TouchableOpacity
                key={product.id}
                style={styles.featuredCard}
                onPress={() =>
                  rootNavigation?.navigate('ProductsDetail', { productId: product.id })
                }
              >
                {/* Discount Badge */}
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>{product.discount}%</Text>
                </View>

                <View style={styles.featuredImageContainer}>
                  <Text style={styles.featuredEmoji}>{product.emoji}</Text>
                </View>
                <Text style={styles.featuredName} numberOfLines={2}>
                  {product.name}
                </Text>
                
                {/* Rating */}
                <View style={styles.ratingRow}>
                  <Text style={styles.ratingEmoji}>⭐</Text>
                  <Text style={styles.ratingValue}>{product.rating}</Text>
                </View>

                <View style={styles.priceRow}>
                  <Text style={styles.featuredPrice}>${product.price}</Text>
                  <Text style={styles.origPrice}>${product.originalPrice}</Text>
                </View>
                
                <TouchableOpacity style={styles.featuredAddButton}>
                  <Text style={styles.featuredAddText}>Add</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Top Rated Sports Jerseys Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>🏆 Top Rated Jerseys</Text>
            <TouchableOpacity onPress={handleJerseyCategory}>
              <Text style={styles.seeAll}>View All →</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.jerseysGrid}>
            {topRatedJerseys.map((jersey) => (
              <TouchableOpacity
                key={jersey.id}
                style={styles.jerseyCard}
                onPress={() =>
                  rootNavigation?.navigate('ProductsDetail', { productId: jersey.id, categoryName: 'Sports Jersey' })
                }
              >
                {/* Discount Badge */}
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>{jersey.discount}%</Text>
                </View>

                <View style={styles.jerseyImageContainer}>
                  <Text style={styles.jerseyEmoji}>{jersey.emoji}</Text>
                </View>
                <Text style={styles.jerseyName} numberOfLines={2}>
                  {jersey.name}
                </Text>
                
                {/* Rating with Reviews */}
                <View style={styles.jerseyRatingRow}>
                  <Text style={styles.ratingEmoji}>⭐</Text>
                  <Text style={styles.ratingValue}>{jersey.rating}</Text>
                  <Text style={styles.reviewCount}>({jersey.reviews})</Text>
                </View>

                <View style={styles.jerseyPriceRow}>
                  <Text style={styles.jerseyPrice}>${jersey.price}</Text>
                  <Text style={styles.origPrice}>${jersey.originalPrice}</Text>
                </View>
                
                <TouchableOpacity style={styles.jerseyAddButton}>
                  <Text style={styles.jerseyAddEmoji}>🛒</Text>
                  <Text style={styles.jerseyAddText}>Buy</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Promo Banner */}
        <View style={styles.promoBannerContainer}>
          <View style={styles.promoBanner}>
            <View>
              <Text style={styles.promoTitle}>Summer Sale</Text>
              <Text style={styles.promoDiscount}>Up to 50% OFF</Text>
              <TouchableOpacity style={styles.promoButton}>
                <Text style={styles.promoButtonText}>Shop Now</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.promoEmoji}>🎉</Text>
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={{ height: spacing.xl }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const { width } = Dimensions.get('window');
const cardWidth = (width - spacing.lg * 2 - spacing.md) / 2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },

  // Banner
  bannerContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xxxl,
  },
  banner: {
    height: 200,
    borderRadius: 16,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  bannerOverlay: {
    padding: spacing.lg,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  bannerTitle: {
    fontSize: typography.fontSize.h2,
    fontWeight: '700',
    color: colors.white,
    marginBottom: spacing.xs,
  },
  bannerSubtitle: {
    fontSize: typography.fontSize.body,
    color: colors.white,
    opacity: 0.95,
    textAlign: 'center',
  },

  // Simple centered hero styles
  heroCentered: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
  },
  ctaButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 999,
    marginTop: spacing.md,
    minWidth: 140,
    alignItems: 'center',
  },
  ctaButtonText: {
    color: colors.white,
    fontWeight: '800',
    fontSize: 15,
  },

  // Stats
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    marginVertical: spacing.lg,
    gap: spacing.sm,
  },
  statCard: {
    flex: 1,
    padding: spacing.md,
    borderRadius: 12,
    alignItems: 'center',
  },
  statEmoji: {
    fontSize: 28,
    marginBottom: spacing.xs,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.gray[900],
  },
  statLabel: {
    fontSize: 11,
    color: colors.gray[600],
    marginTop: spacing.xs,
  },

  // Section
  section: {
    marginVertical: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.fontSize.h3,
    fontWeight: '700',
    color: colors.gray[900],
  },
  seeAll: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: '600',
  },

  // Categories
  categoriesGrid: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    justifyContent: 'space-between',
  },
  categoryCard: {
    flex: 1,
    alignItems: 'center',
  },
  categoryCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  categoryEmoji: {
    fontSize: 32,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.gray[900],
    textAlign: 'center',
  },

  // Featured Products Grid (Side by Side)
  featuredGrid: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featuredCard: {
    width: cardWidth,
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.gray[100],
    marginBottom: spacing.md,
  },
  featuredImageContainer: {
    width: '100%',
    height: 110,
    backgroundColor: '#E8E8E8',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  featuredEmoji: {
    fontSize: 44,
  },
  featuredName: {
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
    marginBottom: spacing.sm,
    gap: spacing.xs,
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
    marginBottom: spacing.sm,
  },
  featuredPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primary,
  },
  origPrice: {
    fontSize: 12,
    color: colors.gray[400],
    textDecorationLine: 'line-through',
  },
  featuredAddButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  featuredAddText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
  },

  // Discount Badge
  discountBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: colors.error,
    borderRadius: 8,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    zIndex: 10,
  },
  discountText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.white,
  },

  // Jersey Section (Grid Layout)
  jerseysGrid: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  jerseyCard: {
    width: cardWidth,
    backgroundColor: '#FFF5F5',
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: '#FFE8E8',
    marginBottom: spacing.md,
  },
  jerseyImageContainer: {
    width: '100%',
    height: 110,
    backgroundColor: '#FFE8E8',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  jerseyEmoji: {
    fontSize: 44,
  },
  jerseyName: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.gray[900],
    marginBottom: spacing.sm,
    lineHeight: 18,
    height: 36,
  },
  jerseyRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.xs,
  },
  reviewCount: {
    fontSize: 11,
    color: colors.gray[500],
  },
  jerseyPriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  jerseyPrice: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primary,
  },
  jerseyAddButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    marginTop: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  jerseyAddEmoji: {
    fontSize: 14,
  },
  jerseyAddText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
  },

  // Promo Banner
  promoBannerContainer: {
    paddingHorizontal: spacing.lg,
    marginVertical: spacing.lg,
  },
  promoBanner: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  promoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.white,
    marginBottom: spacing.xs,
  },
  promoDiscount: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.white,
    marginBottom: spacing.md,
  },
  promoButton: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
    width: 100,
    alignItems: 'center',
  },
  promoButtonText: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 12,
  },
  promoEmoji: {
    fontSize: 48,
  },
});

export default Home;
