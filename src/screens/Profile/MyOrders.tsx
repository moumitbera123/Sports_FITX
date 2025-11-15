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

const MyOrders: React.FC<{ navigation: any }> = ({ navigation }) => {
  const orders = [
    {
      id: 1,
      orderNumber: '#ORD-2025-001',
      date: '15 Nov 2025',
      total: '$289.99',
      status: 'Delivered',
      items: 3,
      emoji: '📦',
    },
    {
      id: 2,
      orderNumber: '#ORD-2025-002',
      date: '12 Nov 2025',
      total: '$149.50',
      status: 'In Transit',
      items: 2,
      emoji: '🚚',
    },
    {
      id: 3,
      orderNumber: '#ORD-2025-003',
      date: '10 Nov 2025',
      total: '$450.00',
      status: 'Processing',
      items: 5,
      emoji: '⏳',
    },
    {
      id: 4,
      orderNumber: '#ORD-2024-001',
      date: '05 Nov 2025',
      total: '$99.99',
      status: 'Delivered',
      items: 1,
      emoji: '✓',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return '#4CAF50';
      case 'In Transit':
        return '#FF9800';
      case 'Processing':
        return '#2196F3';
      default:
        return colors.gray[500];
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Orders</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        <View style={styles.content}>
          <Text style={styles.subtitle}>Your order history</Text>

          {orders.map((order) => (
            <TouchableOpacity key={order.id} style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <Text style={styles.orderNumber}>{order.orderNumber}</Text>
                <Text style={[styles.orderStatus, { color: getStatusColor(order.status) }]}>
                  {order.status}
                </Text>
              </View>

              <View style={styles.orderDetails}>
                <View>
                  <Text style={styles.orderDate}>{order.date}</Text>
                  <Text style={styles.orderItems}>{order.items} items</Text>
                </View>
                <Text style={styles.orderTotal}>{order.total}</Text>
              </View>

              <View style={styles.orderFooter}>
                <Text style={styles.orderEmoji}>{order.emoji}</Text>
                <TouchableOpacity style={styles.viewButton}>
                  <Text style={styles.viewButtonText}>View Details →</Text>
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
  content: {
    padding: spacing.lg,
    paddingTop: spacing.xl,
  },
  subtitle: {
    fontSize: 14,
    color: colors.gray[500],
    marginBottom: spacing.lg,
  },
  orderCard: {
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.gray[100],
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  orderNumber: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.gray[900],
  },
  orderStatus: {
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 6,
    backgroundColor: 'rgba(0,0,0,0.05)',
  },
  orderDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  orderDate: {
    fontSize: 12,
    color: colors.gray[600],
    marginBottom: spacing.xs,
  },
  orderItems: {
    fontSize: 12,
    color: colors.gray[500],
  },
  orderTotal: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
  },
  orderFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  orderEmoji: {
    fontSize: 24,
  },
  viewButton: {
    flex: 1,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.primary + '15',
    borderRadius: 8,
  },
  viewButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
    textAlign: 'center',
  },
});

export default MyOrders;
