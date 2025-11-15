// src/screens/Home.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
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
      {/* ---------------------- PROFESSIONAL STICKY HEADER ---------------------- */}
      <View style={styles.stickyHeader}>
        <View style={styles.headerWrapper}>
          {/* Logo Section */}
          <View style={styles.logoSection}>
            <Image
              source={require('../assets/images/logo-removebg-preview.png')}
              style={styles.headerLogo}
            />
          </View>

          {/* Text Section */}
          <View style={styles.headerTextSection}>
            <Text style={styles.headerTitle}>Hi, John</Text>
            <Text style={styles.headerSubtitle}>Welcome to Sports Fitx</Text>
          </View>

          {/* Action Section */}
          <TouchableOpacity style={styles.headerAction}>
            <Text style={styles.headerActionText}>🔔</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ---------------------- Stats Section ---------------------- */}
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

        {/* ---------------------- Categories ---------------------- */}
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

        {/* ---------------------- Featured Products ---------------------- */}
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
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>{product.discount}%</Text>
                </View>

                <View style={styles.featuredImageContainer}>
                  <Text style={styles.featuredEmoji}>{product.emoji}</Text>
                </View>

                <Text style={styles.featuredName} numberOfLines={2}>
                  {product.name}
                </Text>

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

        {/* ---------------------- Jerseys ---------------------- */}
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
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>{jersey.discount}%</Text>
                </View>

                <View style={styles.jerseyImageContainer}>
                  <Text style={styles.jerseyEmoji}>{jersey.emoji}</Text>
                </View>

                <Text style={styles.jerseyName} numberOfLines={2}>
                  {jersey.name}
                </Text>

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

  // ===== PROFESSIONAL STICKY HEADER STYLES =====
  stickyHeader: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xs,
    paddingTop: spacing.xxxl,
    borderBottomWidth: 1,
    borderBottomColor: '#EFEFEF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 3,
  },
  headerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  logoSection: {
    width: 50,
    height: 50,
    borderRadius: 12,
    backgroundColor: colors.primary + '12',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  headerLogo: {
    width: 44,
    height: 44,
    resizeMode: 'contain',
  },
  headerTextSection: {
    flex: 1,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.gray[900],
    letterSpacing: 0.2,
  },
  headerSubtitle: {
    fontSize: 12,
    fontWeight: '400',
    color: colors.gray[500],
    marginTop: spacing.xs,
    letterSpacing: 0.15,
  },
  headerAction: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: colors.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerActionText: {
    fontSize: 20,
  },

  // NEW WELCOME BOX (removed - now in header)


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
    fontWeight: '700',
    fontSize: 12,
  },
});

export default Home;
