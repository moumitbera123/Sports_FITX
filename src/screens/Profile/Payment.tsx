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

const Payment: React.FC<{ navigation: any }> = ({ navigation }) => {
  const paymentMethods = [
    {
      id: 1,
      type: 'Credit Card',
      last4: '4242',
      holder: 'John Doe',
      expiry: '12/26',
      default: true,
      icon: '💳',
    },
    {
      id: 2,
      type: 'Debit Card',
      last4: '5555',
      holder: 'John Doe',
      expiry: '08/25',
      default: false,
      icon: '🏦',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment Methods</Text>
        <TouchableOpacity>
          <Text style={styles.addButton}>+ Add</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.subtitle}>Manage your payment methods</Text>

          {paymentMethods.map((method) => (
            <TouchableOpacity key={method.id} style={styles.paymentCard}>
              <View style={styles.paymentContent}>
                <Text style={styles.paymentIcon}>{method.icon}</Text>
                <View style={styles.paymentInfo}>
                  <View style={styles.paymentHeader}>
                    <Text style={styles.paymentType}>{method.type}</Text>
                    {method.default && (
                      <View style={styles.defaultBadge}>
                        <Text style={styles.defaultBadgeText}>Default</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.cardHolder}>{method.holder}</Text>
                  <View style={styles.cardDetails}>
                    <Text style={styles.cardLast4}>•••• {method.last4}</Text>
                    <Text style={styles.cardExpiry}>Expires {method.expiry}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.paymentActions}>
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionButtonText}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionButtonText}>Delete</Text>
                </TouchableOpacity>
              </View>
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
  addButton: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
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
  paymentCard: {
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.gray[100],
  },
  paymentContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  paymentIcon: {
    fontSize: 32,
    marginRight: spacing.md,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
    gap: spacing.sm,
  },
  paymentType: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.gray[900],
  },
  defaultBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 6,
  },
  defaultBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#4CAF50',
  },
  cardHolder: {
    fontSize: 12,
    color: colors.gray[600],
    marginBottom: spacing.xs,
  },
  cardDetails: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  cardLast4: {
    fontSize: 11,
    color: colors.gray[500],
  },
  cardExpiry: {
    fontSize: 11,
    color: colors.gray[500],
  },
  paymentActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.primary + '15',
    borderRadius: 8,
  },
  actionButtonText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.primary,
    textAlign: 'center',
  },
});

export default Payment;
