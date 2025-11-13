import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  ScrollView,
  TextInput,
  Image,
} from 'react-native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabParamList, RootStackParamList } from '../constants/navigation';
import { colors, spacing, typography } from '../theme';

type ProductsScreenProps = BottomTabScreenProps<BottomTabParamList, 'Products'>;

const Products: React.FC<ProductsScreenProps> = ({ navigation, route }) => {
  const rootNavigation = navigation.getParent<
    NativeStackNavigationProp<RootStackParamList>
  >();

  const [selectedCategory, setSelectedCategory] = useState(route.params?.selectedCategory || 'All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('latest');
  const [showSortMenu, setShowSortMenu] = useState(false);

  const categories = [
    'All',
    'Running',
    'Gym',
    'Yoga',
    'Soccer',
    'Basketball',
    'Swimming',
    'Sports Jersey',
  ];

  const allProducts = [
    { id: 1, name: 'Pro Running Shoes', price: 120, originalPrice: 150, category: 'Running', emoji: '👟', rating: 4.8, reviews: 234, discount: 20 },
    { id: 2, name: 'Sports T-Shirt', price: 30, originalPrice: 45, category: 'Running', emoji: '👕', rating: 4.5, reviews: 128, discount: 33 },
    { id: 3, name: 'Gym Bag', price: 60, originalPrice: 85, category: 'Gym', emoji: '🎒', rating: 4.7, reviews: 98, discount: 29 },
    { id: 4, name: 'Water Bottle', price: 25, originalPrice: 35, category: 'All', emoji: '💧', rating: 4.9, reviews: 156, discount: 29 },
    { id: 5, name: 'Dumbbells Set', price: 85, originalPrice: 120, category: 'Gym', emoji: '🪜', rating: 4.6, reviews: 89, discount: 29 },
    { id: 6, name: 'Yoga Mat', price: 45, originalPrice: 65, category: 'Yoga', emoji: '📿', rating: 4.9, reviews: 201, discount: 31 },
    { id: 7, name: 'Yoga Blocks', price: 35, originalPrice: 50, category: 'Yoga', emoji: '🧱', rating: 4.4, reviews: 67, discount: 30 },
    { id: 8, name: 'Soccer Ball', price: 65, originalPrice: 90, category: 'Soccer', emoji: '⚽', rating: 4.8, reviews: 145, discount: 28 },
    { id: 9, name: 'Basketball', price: 50, originalPrice: 70, category: 'Basketball', emoji: '🏀', rating: 4.7, reviews: 112, discount: 29 },
    { id: 10, name: 'Swim Goggles', price: 40, originalPrice: 55, category: 'Swimming', emoji: '🥽', rating: 4.6, reviews: 78, discount: 27 },
    { id: 11, name: 'Running Belt', price: 28, originalPrice: 40, category: 'Running', emoji: '🎽', rating: 4.5, reviews: 93, discount: 30 },
    { id: 12, name: 'Gym Gloves', price: 35, originalPrice: 50, category: 'Gym', emoji: '🧤', rating: 4.8, reviews: 134, discount: 30 },
    // Sports Jersey Products
    { id: 201, name: 'Premium FC Jersey', price: 55, originalPrice: 75, category: 'Sports Jersey', emoji: '👕', rating: 4.9, reviews: 289, discount: 27 },
    { id: 202, name: 'Elite Team Jersey', price: 60, originalPrice: 85, category: 'Sports Jersey', emoji: '👕', rating: 4.8, reviews: 245, discount: 29 },
    { id: 203, name: 'Classic Sport Jersey', price: 48, originalPrice: 70, category: 'Sports Jersey', emoji: '👕', rating: 4.9, reviews: 312, discount: 31 },
    { id: 204, name: 'Performance Jersey', price: 65, originalPrice: 95, category: 'Sports Jersey', emoji: '👕', rating: 4.7, reviews: 198, discount: 32 },
    { id: 205, name: 'Pro Match Jersey', price: 72, originalPrice: 100, category: 'Sports Jersey', emoji: '👕', rating: 4.9, reviews: 267, discount: 28 },
    { id: 206, name: 'Quick Dry Jersey', price: 52, originalPrice: 75, category: 'Sports Jersey', emoji: '👕', rating: 4.6, reviews: 156, discount: 31 },
    { id: 207, name: 'Champion Jersey', price: 68, originalPrice: 95, category: 'Sports Jersey', emoji: '👕', rating: 4.8, reviews: 203, discount: 28 },
    { id: 208, name: 'Heritage Jersey', price: 58, originalPrice: 80, category: 'Sports Jersey', emoji: '👕', rating: 4.7, reviews: 189, discount: 28 },
  ];

  // Filter products
  let filteredProducts = selectedCategory === 'All'
    ? allProducts
    : allProducts.filter(product => product.category === selectedCategory);

  // Search filter
  if (searchQuery.trim()) {
    filteredProducts = filteredProducts.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Sort products
  if (sortBy === 'price-low') {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filteredProducts = [...filteredProducts].sort((a, b) => b.rating - a.rating);
  }

  const handleProductPress = (productId: number) => {
    rootNavigation?.navigate('ProductsDetail', { productId });
  };

  const renderCategoryButton = (category: string) => (
    <TouchableOpacity
      key={category}
      style={[
        styles.categoryButton,
        selectedCategory === category && styles.categoryButtonActive,
      ]}
      onPress={() => {
        setSelectedCategory(category);
        setSearchQuery('');
      }}
    >
      <Text
        style={[
          styles.categoryButtonText,
          selectedCategory === category && styles.categoryButtonTextActive,
        ]}
      >
        {category}
      </Text>
    </TouchableOpacity>
  );

  const renderProductCard = ({ item }: { item: typeof allProducts[0] }) => (
    <TouchableOpacity
      style={styles.productCard}
      onPress={() => handleProductPress(item.id)}
      activeOpacity={0.8}
    >
      {/* Discount Badge */}
      <View style={styles.discountBadge}>
        <Text style={styles.discountText}>{item.discount}%</Text>
      </View>

      {/* Product Image */}
      <View style={styles.productImageContainer}>
        <Text style={styles.productEmoji}>{item.emoji}</Text>
      </View>

      {/* Product Info */}
      <Text style={styles.productName} numberOfLines={2}>
        {item.name}
      </Text>

      {/* Rating */}
      <View style={styles.ratingContainer}>
        <Text style={styles.starEmoji}>⭐</Text>
        <Text style={styles.rating}>{item.rating}</Text>
        <Text style={styles.reviews}>({item.reviews})</Text>
      </View>

      {/* Price */}
      <View style={styles.priceContainer}>
        <Text style={styles.price}>${item.price}</Text>
        <Text style={styles.originalPrice}>${item.originalPrice}</Text>
      </View>

      {/* Add to Cart Button */}
      <TouchableOpacity style={styles.addButton}>
        <Text style={styles.addButtonEmoji}>🛒</Text>
        <Text style={styles.addButtonText}>Add</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Shop</Text>
          <Text style={styles.headerSubtitle}>
            {filteredProducts.length} products
          </Text>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.filterIcon}>
            <Text style={styles.filterIconText}>🔍</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search products..."
          placeholderTextColor={colors.gray[400]}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery ? (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Text style={styles.clearIcon}>✕</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Filters Row */}
      <View style={styles.filtersRow}>
        <TouchableOpacity
          style={styles.sortButton}
          onPress={() => setShowSortMenu(!showSortMenu)}
        >
          <Text style={styles.sortButtonIcon}>⬍</Text>
          <Text style={styles.sortButtonText}>Sort</Text>
        </TouchableOpacity>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}
          style={styles.categoriesContainer}
        >
          {categories.map(renderCategoryButton)}
        </ScrollView>
      </View>

      {/* Sort Menu */}
      {showSortMenu && (
        <View style={styles.sortMenu}>
          <TouchableOpacity
            style={[styles.sortOption, sortBy === 'latest' && styles.sortOptionActive]}
            onPress={() => {
              setSortBy('latest');
              setShowSortMenu(false);
            }}
          >
            <Text style={styles.sortOptionText}>Latest</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.sortOption, sortBy === 'price-low' && styles.sortOptionActive]}
            onPress={() => {
              setSortBy('price-low');
              setShowSortMenu(false);
            }}
          >
            <Text style={styles.sortOptionText}>Price: Low to High</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.sortOption, sortBy === 'price-high' && styles.sortOptionActive]}
            onPress={() => {
              setSortBy('price-high');
              setShowSortMenu(false);
            }}
          >
            <Text style={styles.sortOptionText}>Price: High to Low</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.sortOption, sortBy === 'rating' && styles.sortOptionActive]}
            onPress={() => {
              setSortBy('rating');
              setShowSortMenu(false);
            }}
          >
            <Text style={styles.sortOptionText}>Top Rated</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Products Grid */}
      <FlatList
        data={filteredProducts}
        renderItem={renderProductCard}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        scrollEnabled={true}
        contentContainerStyle={styles.gridContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyText}>No products found</Text>
            <Text style={styles.emptySubtext}>Try different filters or search terms</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

export default Products;

const { width } = Dimensions.get('window');
const cardWidth = (width - spacing.lg * 2 - spacing.md) / 2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },

  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  headerTitle: {
    fontSize: typography.fontSize.h2,
    fontWeight: '700',
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: typography.fontSize.body,
    color: colors.gray[500],
  },
  headerIcons: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  filterIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterIconText: {
    fontSize: 18,
  },

  // Search
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.lg,
    marginVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: 12,
    backgroundColor: colors.gray[100],
    borderWidth: 1,
    borderColor: colors.gray[200],
  },
  searchIcon: {
    fontSize: 18,
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    paddingVertical: spacing.md,
    fontSize: typography.fontSize.body,
    color: colors.gray[900],
  },
  clearIcon: {
    fontSize: 18,
    color: colors.gray[400],
    marginLeft: spacing.sm,
  },

  // Filters
  filtersRow: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
    backgroundColor: colors.gray[100],
    borderWidth: 1,
    borderColor: colors.gray[200],
    gap: spacing.xs,
  },
  sortButtonIcon: {
    fontSize: 16,
  },
  sortButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.gray[700],
  },
  categoriesContainer: {
    flex: 1,
  },
  categoriesScroll: {
    gap: spacing.sm,
  },
  categoryButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    backgroundColor: colors.gray[100],
    borderWidth: 1,
    borderColor: colors.gray[200],
  },
  categoryButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.gray[600],
  },
  categoryButtonTextActive: {
    color: colors.white,
  },

  // Sort Menu
  sortMenu: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    borderRadius: 12,
    backgroundColor: colors.gray[50],
    borderWidth: 1,
    borderColor: colors.gray[200],
    overflow: 'hidden',
  },
  sortOption: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  sortOptionActive: {
    backgroundColor: colors.primary + '15',
  },
  sortOptionText: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.gray[800],
  },

  // Grid
  gridContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },

  // Product Card
  productCard: {
    width: cardWidth,
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.gray[100],
    overflow: 'hidden',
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
  productImageContainer: {
    width: '100%',
    height: 110,
    backgroundColor: '#E8E8E8',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  productEmoji: {
    fontSize: 44,
  },
  productName: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.gray[900],
    marginBottom: spacing.sm,
    lineHeight: 18,
    height: 36,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.xs,
  },
  starEmoji: {
    fontSize: 12,
  },
  rating: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.gray[900],
  },
  reviews: {
    fontSize: 11,
    color: colors.gray[500],
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.primary,
  },
  originalPrice: {
    fontSize: 12,
    color: colors.gray[400],
    textDecorationLine: 'line-through',
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: spacing.sm,
    gap: spacing.xs,
    marginTop: spacing.sm,
  },
  addButtonEmoji: {
    fontSize: 14,
  },
  addButtonText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
  },

  // Empty State
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xxxl,
  },
  emptyEmoji: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  emptyText: {
    fontSize: typography.fontSize.body,
    fontWeight: '600',
    color: colors.gray[700],
    marginBottom: spacing.xs,
  },
  emptySubtext: {
    fontSize: 12,
    color: colors.gray[500],
  },
});
