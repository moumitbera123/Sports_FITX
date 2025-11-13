// src/screens/Categories.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  FlatList,
} from 'react-native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomTabParamList, RootStackParamList } from '../constants/navigation';
import { colors, spacing, typography } from '../theme';

type CategoriesScreenProps = BottomTabScreenProps<BottomTabParamList, 'Products'>;

const Categories: React.FC<CategoriesScreenProps> = ({ navigation }) => {
  const rootNavigation = navigation.getParent<
    NativeStackNavigationProp<RootStackParamList>
  >();

  const categories = [
    {
      id: 1,
      name: 'Running',
      emoji: '🏃',
      color: '#FF6B35',
      description: 'Premium running shoes and gear',
      productCount: 45,
    },
    {
      id: 2,
      name: 'Gym & Fitness',
      emoji: '🏋️',
      color: '#FF9500',
      description: 'Weights, equipment, and accessories',
      productCount: 62,
    },
    {
      id: 3,
      name: 'Yoga & Pilates',
      emoji: '🧘',
      color: '#5AC8FA',
      description: 'Mats, blocks, and yoga apparel',
      productCount: 28,
    },
    {
      id: 4,
      name: 'Soccer',
      emoji: '⚽',
      color: '#34C759',
      description: 'Balls, cleats, and jerseys',
      productCount: 35,
    },
    {
      id: 5,
      name: 'Basketball',
      emoji: '🏀',
      color: '#FF3B30',
      description: 'Basketball gear and shoes',
      productCount: 38,
    },
    {
      id: 6,
      name: 'Swimming',
      emoji: '🏊',
      color: '#00B4DB',
      description: 'Swimwear and pool equipment',
      productCount: 22,
    },
    {
      id: 7,
      name: 'Cycling',
      emoji: '🚴',
      color: '#FF2D55',
      description: 'Bikes and cycling accessories',
      productCount: 31,
    },
    {
      id: 8,
      name: 'Sports Apparel',
      emoji: '👕',
      color: '#5856D6',
      description: 'T-shirts, shorts, and clothing',
      productCount: 120,
    },
  ];

  const handleCategoryPress = (categoryName: string) => {
    rootNavigation?.navigate('ProductsDetail', {
      productId: 1,
      categoryName,
    });
  };

  const renderCategoryCard = ({ item }: { item: typeof categories[0] }) => (
    <TouchableOpacity
      style={styles.categoryCard}
      onPress={() => handleCategoryPress(item.name)}
    >
      <View style={[styles.categoryHeader, { backgroundColor: item.color + '15' }]}>
        <Text style={styles.categoryEmoji}>{item.emoji}</Text>
      </View>
      <Text style={styles.categoryTitle}>{item.name}</Text>
      <Text style={styles.categoryDescription}>{item.description}</Text>
      <View style={styles.categoryFooter}>
        <Text style={styles.productCount}>{item.productCount} Products</Text>
        <Text style={styles.arrow}>→</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>All Categories</Text>
        <Text style={styles.headerSubtitle}>Browse all sports categories</Text>
      </View>

      <FlatList
        data={categories}
        renderItem={renderCategoryCard}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        scrollEnabled={true}
        contentContainerStyle={styles.gridContainer}
        showsVerticalScrollIndicator={false}
      />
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
  header: {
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
  gridContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  categoryCard: {
    width: cardWidth,
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.gray[100],
  },
  categoryHeader: {
    height: 80,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  categoryEmoji: {
    fontSize: 40,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  categoryDescription: {
    fontSize: 11,
    color: colors.gray[500],
    marginBottom: spacing.sm,
    lineHeight: 16,
  },
  categoryFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.gray[200],
  },
  productCount: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.primary,
  },
  arrow: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '700',
  },
});

export default Categories;
