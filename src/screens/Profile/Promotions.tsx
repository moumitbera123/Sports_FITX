import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { colors, spacing, typography } from '../../theme';

const { width } = Dimensions.get('window');

const Promotions: React.FC<{ navigation: any }> = ({ navigation }) => {
  const promotions = [
    {
      id: 1,
      title: 'Summer Sale',
      discount: 'Up to 50% OFF',
      emoji: '🎉',
      validity: 'Valid till 30 Nov',
      code: 'SUMMER50',
    },
    {
      id: 2,
      title: 'New Member',
      discount: '$20 Discount',
      emoji: '🎁',
      validity: 'One time only',
      code: 'WELCOME20',
    },
    {
      id: 3,
      title: 'Fitness Week',
      discount: '30% OFF',
      emoji: '💪',
      validity: 'Valid till 25 Nov',
      code: 'FIT30',
    },
    {
      id: 4,
      title: 'Free Shipping',
      discount: 'Orders above $50',
      emoji: '🚚',
      validity: 'Valid till 30 Nov',
      code: 'SHIP50',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Promotions</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.subtitle}>Active offers & deals for you</Text>

          {promotions.map((promo) => (
            <TouchableOpacity key={promo.id} style={styles.promoCard}>
              <View style={styles.promoLeft}>
                <Text style={styles.promoEmoji}>{promo.emoji}</Text>
              </View>

              <View style={styles.promoMiddle}>
                <Text style={styles.promoTitle}>{promo.title}</Text>
                <Text style={styles.promoDiscount}>{promo.discount}</Text>
                <Text style={styles.promoValidity}>{promo.validity}</Text>
              </View>

              <TouchableOpacity style={styles.copyButton}>
                <Text style={styles.copyButtonText}>{promo.code}</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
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
  promoCard: {
    backgroundColor: colors.primary + '15',
    borderRadius: 12,
    padding: spacing.lg,
    marginBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.primary + '30',
  },
  promoLeft: {
    marginRight: spacing.md,
  },
  promoEmoji: {
    fontSize: 32,
  },
  promoMiddle: {
    flex: 1,
  },
  promoTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  promoDiscount: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  promoValidity: {
    fontSize: 11,
    color: colors.gray[500],
  },
  copyButton: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginLeft: spacing.md,
  },
  copyButtonText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.white,
  },
});

export default Promotions;
