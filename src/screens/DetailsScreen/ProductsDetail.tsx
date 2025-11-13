import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
  FlatList,
  Image,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../constants/navigation';
import { colors, spacing, typography } from '../../theme';

type Props = NativeStackScreenProps<RootStackParamList, 'ProductsDetail'>;

// Product database
const productsDatabase: Record<number, any> = {
  1: {
    id: 1,
    name: 'Pro Running Shoes',
    price: 120,
    originalPrice: 150,
    category: 'Running',
    emoji: '👟',
    rating: 4.8,
    reviewCount: 234,
    discount: 20,
    stock: 15,
    description: 'Premium running shoes designed for professional athletes. Features advanced cushioning technology for maximum comfort and support during long-distance runs. Perfect for both beginners and experienced runners.',
    features: [
      '✓ Advanced cushioning technology',
      '✓ Breathable mesh upper',
      '✓ Durable rubber sole',
      '✓ Lightweight design',
      '✓ Water-resistant material',
    ],
    images: ['👟', '🏃', '⚽'],
    productReviews: [
      { author: 'John Doe', rating: 5, comment: 'Best running shoes I ever bought!', date: '2 days ago' },
      { author: 'Sarah Smith', rating: 4.8, comment: 'Very comfortable and durable', date: '1 week ago' },
      { author: 'Mike Johnson', rating: 4.5, comment: 'Good quality, great value', date: '2 weeks ago' },
    ],
  },
  2: {
    id: 2,
    name: 'Sports T-Shirt',
    price: 30,
    originalPrice: 45,
    category: 'Running',
    emoji: '👕',
    rating: 4.5,
    reviewCount: 128,
    discount: 33,
    stock: 45,
    description: 'High-quality sports t-shirt made from breathable fabric. Perfect for any workout or casual wear. Designed to keep you cool and dry during intense physical activities.',
    features: [
      '✓ Breathable fabric',
      '✓ Quick-dry technology',
      '✓ Comfortable fit',
      '✓ Multiple colors available',
      '✓ Machine washable',
    ],
    images: ['👕', '🏃', '💪'],
    productReviews: [
      { author: 'Emma Wilson', rating: 5, comment: 'Perfect fit and quality!', date: '3 days ago' },
      { author: 'Alex Brown', rating: 4.5, comment: 'Great for workouts', date: '1 week ago' },
      { author: 'Lisa Garcia', rating: 4.3, comment: 'Good value for money', date: '10 days ago' },
    ],
  },
  3: {
    id: 3,
    name: 'Gym Bag',
    price: 60,
    originalPrice: 85,
    category: 'Gym',
    emoji: '🎒',
    rating: 4.7,
    reviewCount: 98,
    discount: 29,
    stock: 20,
    description: 'Spacious gym bag with multiple compartments. Perfect for carrying all your gym essentials including shoes, water bottles, and towels. Made from durable materials.',
    features: [
      '✓ Multiple compartments',
      '✓ Water-resistant material',
      '✓ Comfortable straps',
      '✓ Spacious interior',
      '✓ Side pockets for accessories',
    ],
    images: ['🎒', '💼', '🏋️'],
    productReviews: [
      { author: 'Tom Anderson', rating: 4.8, comment: 'Very spacious and durable!', date: '5 days ago' },
      { author: 'Nina Patel', rating: 4.6, comment: 'Great quality material', date: '2 weeks ago' },
      { author: 'David Lee', rating: 4.7, comment: 'Perfect for gym visits', date: '3 weeks ago' },
    ],
  },
  201: {
    id: 201,
    name: 'Premium FC Jersey',
    price: 55,
    originalPrice: 75,
    category: 'Sports Jersey',
    emoji: '👕',
    rating: 4.9,
    reviewCount: 289,
    discount: 27,
    stock: 30,
    description: 'Official Premium FC Jersey with authentic team colors. Made from premium fabric for comfort and durability. Perfect for fans and players alike.',
    features: [
      '✓ Official team colors',
      '✓ Breathable fabric',
      '✓ Embroidered logo',
      '✓ Comfortable fit',
      '✓ All sizes available',
    ],
    images: ['👕', '⚽', '🏆'],
    productReviews: [
      { author: 'Carlos Martinez', rating: 5, comment: 'Authentic quality!', date: '1 day ago' },
      { author: 'Sofia Lopez', rating: 4.9, comment: 'Love the color and fit', date: '4 days ago' },
      { author: 'Marco Rossi', rating: 4.8, comment: 'Great jersey', date: '1 week ago' },
    ],
  },
};

const ProductsDetail: React.FC<Props> = ({ navigation, route }) => {
  const productId = route.params?.productId ?? 1;
  const product = productsDatabase[productId] || productsDatabase[1];
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const handleImageChange = (index: number) => {
    setCurrentImageIndex(index);
  };

  const renderImageSlider = () => (
    <View style={styles.sliderContainer}>
      {/* Main Image Display */}
      <View style={styles.mainImageContainer}>
        <Text style={styles.mainImage}>{product.images[currentImageIndex]}</Text>
        {product.discount > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{product.discount}% OFF</Text>
          </View>
        )}
      </View>

      {/* Thumbnail Slider */}
      <View style={styles.thumbnailContainer}>
        <FlatList
          data={product.images}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={[
                styles.thumbnail,
                currentImageIndex === index && styles.thumbnailActive,
              ]}
              onPress={() => handleImageChange(index)}
            >
              <Text style={styles.thumbnailImage}>{item}</Text>
            </TouchableOpacity>
          )}
          keyExtractor={(_, index) => index.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.thumbnailScroll}
        />
      </View>

      {/* Image Indicators */}
      <View style={styles.indicatorContainer}>
        {product.images.map((_: any, index: number) => (
          <View
            key={index}
            style={[
              styles.indicator,
              currentImageIndex === index && styles.indicatorActive,
            ]}
          />
        ))}
      </View>
    </View>
  );

  const renderProductInfo = () => (
    <View style={styles.infoSection}>
      {/* Product Name */}
      <Text style={styles.productName}>{product.name}</Text>

      {/* Category */}
      <Text style={styles.category}>{product.category}</Text>

      {/* Rating and Reviews */}
      <View style={styles.ratingContainer}>
        <Text style={styles.starEmoji}>⭐</Text>
        <Text style={styles.rating}>{product.rating}</Text>
        <Text style={styles.reviews}>({product.reviewCount} reviews)</Text>
        <View style={styles.inStock}>
          <Text style={styles.inStockText}>In Stock: {product.stock}</Text>
        </View>
      </View>

      {/* Price Section */}
      <View style={styles.priceSection}>
        <View>
          <Text style={styles.currentPrice}>${product.price}</Text>
          <Text style={styles.originalPrice}>${product.originalPrice}</Text>
        </View>
        <View style={styles.savingBadge}>
          <Text style={styles.savingText}>Save ${product.originalPrice - product.price}</Text>
        </View>
      </View>

      {/* Description */}
      <View style={styles.descriptionSection}>
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>{product.description}</Text>
      </View>

      {/* Features Section */}
      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>Features</Text>
        {product.features.map((feature: string, index: number) => (
          <Text key={index} style={styles.feature}>
            {feature}
          </Text>
        ))}
      </View>

      {/* Quantity Selector */}
      <View style={styles.quantitySection}>
        <Text style={styles.sectionTitle}>Quantity</Text>
        <View style={styles.quantitySelector}>
          <TouchableOpacity
            style={styles.quantityBtn}
            onPress={() => quantity > 1 && setQuantity(quantity - 1)}
          >
            <Text style={styles.quantityBtnText}>−</Text>
          </TouchableOpacity>
          <Text style={styles.quantityValue}>{quantity}</Text>
          <TouchableOpacity
            style={styles.quantityBtn}
            onPress={() => quantity < product.stock && setQuantity(quantity + 1)}
          >
            <Text style={styles.quantityBtnText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderReviews = () => (
    <View style={styles.reviewsSection}>
      <Text style={styles.sectionTitle}>Customer Reviews</Text>
      {product.productReviews.map((review: any, index: number) => (
        <View key={index} style={styles.reviewCard}>
          <View style={styles.reviewHeader}>
            <Text style={styles.reviewAuthor}>{review.author}</Text>
            <Text style={styles.reviewDate}>{review.date}</Text>
          </View>
          <View style={styles.reviewRating}>
            <Text style={styles.reviewStars}>⭐ {review.rating}</Text>
          </View>
          <Text style={styles.reviewComment}>{review.comment}</Text>
        </View>
      ))}
    </View>
  );

  const totalPrice = (product.price * quantity).toFixed(2);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with Back Button */}
        <View style={styles.headerBar}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.headerIcon}>❤️</Text>
          </TouchableOpacity>
        </View>

        {/* Image Slider */}
        {renderImageSlider()}

        {/* Product Info */}
        {renderProductInfo()}

        {/* Reviews */}
        {renderReviews()}

        {/* Bottom Spacing */}
        <View style={{ height: spacing.xl }} />
      </ScrollView>

      {/* Sticky Buy Now Button */}
      <View style={styles.buySection}>
        <View style={styles.totalPriceBox}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalPrice}>${totalPrice}</Text>
        </View>
        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyButtonEmoji}>🛒</Text>
          <Text style={styles.buyButtonText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ProductsDetail;

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },

  // Header
  headerBar: {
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
  headerIcon: {
    fontSize: 24,
  },

  // Slider Section
  sliderContainer: {
    paddingVertical: spacing.lg,
    backgroundColor: colors.gray[50],
  },
  mainImageContainer: {
    width: width,
    height: 300,
    backgroundColor: colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  mainImage: {
    fontSize: 120,
  },
  discountBadge: {
    position: 'absolute',
    top: 20,
    right: 20,
    backgroundColor: colors.error,
    borderRadius: 10,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  discountText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 12,
  },
  thumbnailContainer: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  thumbnailScroll: {
    gap: spacing.sm,
  },
  thumbnail: {
    width: 70,
    height: 70,
    borderRadius: 10,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.gray[200],
  },
  thumbnailActive: {
    borderColor: colors.primary,
    backgroundColor: colors.gray[50],
  },
  thumbnailImage: {
    fontSize: 32,
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingBottom: spacing.md,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.gray[300],
  },
  indicatorActive: {
    backgroundColor: colors.primary,
    width: 24,
  },

  // Info Section
  infoSection: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  productName: {
    fontSize: typography.fontSize.h2,
    fontWeight: '700',
    color: colors.gray[900],
    marginBottom: spacing.sm,
  },
  category: {
    fontSize: 12,
    color: colors.gray[500],
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.md,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  starEmoji: {
    fontSize: 14,
  },
  rating: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.gray[900],
  },
  reviews: {
    fontSize: 12,
    color: colors.gray[500],
  },
  inStock: {
    marginLeft: 'auto',
    backgroundColor: colors.success + '20',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 6,
  },
  inStockText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.success,
  },

  // Price Section
  priceSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.gray[50],
    borderRadius: 12,
    marginBottom: spacing.lg,
  },
  currentPrice: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  originalPrice: {
    fontSize: 14,
    color: colors.gray[400],
    textDecorationLine: 'line-through',
  },
  savingBadge: {
    backgroundColor: colors.error + '20',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
  },
  savingText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.error,
  },

  // Description Section
  descriptionSection: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.fontSize.h3,
    fontWeight: '700',
    color: colors.gray[900],
    marginBottom: spacing.md,
  },
  description: {
    fontSize: typography.fontSize.body,
    color: colors.gray[600],
    lineHeight: 22,
  },

  // Features Section
  featuresSection: {
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    backgroundColor: colors.gray[50],
    borderRadius: 12,
  },
  feature: {
    fontSize: 13,
    color: colors.gray[700],
    marginBottom: spacing.sm,
    fontWeight: '500',
  },

  // Quantity Section
  quantitySection: {
    marginBottom: spacing.lg,
  },
  quantitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray[200],
    borderRadius: 10,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    backgroundColor: colors.white,
  },
  quantityBtn: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  quantityBtnText: {
    fontSize: 24,
    color: colors.primary,
    fontWeight: '700',
  },
  quantityValue: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
    color: colors.gray[900],
  },

  // Reviews Section
  reviewsSection: {
    marginVertical: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  reviewCard: {
    backgroundColor: colors.gray[50],
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  reviewAuthor: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.gray[900],
  },
  reviewDate: {
    fontSize: 11,
    color: colors.gray[500],
  },
  reviewRating: {
    marginBottom: spacing.sm,
  },
  reviewStars: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
  },
  reviewComment: {
    fontSize: 13,
    color: colors.gray[600],
    lineHeight: 18,
  },

  // Buy Section (Sticky Bottom)
  buySection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.gray[100],
    gap: spacing.md,
  },
  totalPriceBox: {
    flex: 1,
  },
  totalLabel: {
    fontSize: 11,
    color: colors.gray[500],
    marginBottom: spacing.xs,
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.primary,
  },
  buyButton: {
    flex: 1.5,
    flexDirection: 'row',
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.sm,
    elevation: 5,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buyButtonEmoji: {
    fontSize: 18,
  },
  buyButtonText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 14,
  },
});
