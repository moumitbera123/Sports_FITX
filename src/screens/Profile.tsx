import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from 'react-native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { BottomTabParamList } from '../constants/navigation';
import { colors, spacing, typography } from '../theme';
import { useAuthStore } from '../store';
import { Button } from '../components/Common';

type ProfileScreenProps = BottomTabScreenProps<BottomTabParamList, 'Profile'>;

const Profile: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const profileStats = [
    { label: 'Orders', value: '12', emoji: '📦' },
    { label: 'Saved', value: '34', emoji: '❤️' },
    { label: 'Points', value: '2,450', emoji: '⭐' },
  ];

  const menuItems = [
    { id: 1, icon: '📦', title: 'My Orders', subtitle: 'View your order history', screen: 'MyOrders' },
    { id: 2, icon: '❤️', title: 'Wishlist', subtitle: 'Your saved items', screen: 'Wishlist' },
    { id: 3, icon: '🎁', title: 'Promotions', subtitle: 'Current offers & deals', screen: 'Promotions' },
    { id: 4, icon: '🏪', title: 'Addresses', subtitle: 'Manage delivery addresses', screen: 'Addresses' },
    { id: 5, icon: '💳', title: 'Payment', subtitle: 'Manage payment methods', screen: 'Payment' },
    { id: 6, icon: '⚙️', title: 'Settings', subtitle: 'App preferences', screen: 'Settings' },
    { id: 7, icon: '📞', title: 'Support', subtitle: 'Help & customer service', screen: 'Support' },
    { id: 8, icon: 'ℹ️', title: 'About', subtitle: 'About Sports FitX', screen: 'About' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>
                {user?.name?.[0]?.toUpperCase() || 'U'}
              </Text>
            </View>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.editButtonIcon}>✎</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.userInfoContainer}>
            <Text style={styles.userName}>{user?.name || 'Guest User'}</Text>
            <Text style={styles.userPhone}>{user?.phoneNumber || '+1 (555) 000-0000'}</Text>
            {user?.authToken && (
              <View style={styles.verifiedBadge}>
                <Text style={styles.verifiedBadgeText}>✓ Verified</Text>
              </View>
            )}
          </View>
        </View>

        {/* Stats Section */}
        <View style={styles.statsContainer}>
          {profileStats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Text style={styles.statEmoji}>{stat.emoji}</Text>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Menu Section */}
        <View style={styles.menuSection}>
          <Text style={styles.menuTitle}>Settings & More</Text>

          <View style={styles.menuGrid}>
            {menuItems.map((item) => (
              <TouchableOpacity 
                key={item.id} 
                style={styles.menuItem}
                onPress={() => {
                  // Navigate to the respective screen
                  navigation.navigate(item.screen as any, { screen: item.screen });
                }}
              >
                <View style={styles.menuItemContent}>
                  <Text style={styles.menuItemIcon}>{item.icon}</Text>
                  <View style={styles.menuItemText}>
                    <Text style={styles.menuItemTitle}>{item.title}</Text>
                    <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
                  </View>
                </View>
                <Text style={styles.menuItemArrow}>→</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Logout Button */}
        <View style={styles.logoutContainer}>
          <Button
            label="Logout"
            variant="outlined"
            onPress={handleLogout}
            fullWidth
          />
          <Text style={styles.versionText}>App Version 1.0.0</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },

  // Profile Header
  profileHeader: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[100],
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: spacing.lg,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.white,
  },
  editButton: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editButtonIcon: {
    fontSize: 16,
    color: colors.primary,
    fontWeight: '700',
  },
  userInfoContainer: {
    flex: 1,
  },
  userName: {
    fontSize: typography.fontSize.h3,
    fontWeight: '700',
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  userPhone: {
    fontSize: typography.fontSize.body,
    color: colors.gray[600],
    marginBottom: spacing.sm,
  },
  verifiedBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 12,
    width: 100,
  },
  verifiedBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4CAF50',
  },

  // Stats
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    gap: spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray[100],
  },
  statEmoji: {
    fontSize: 28,
    marginBottom: spacing.xs,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 11,
    color: colors.gray[600],
    marginTop: spacing.xs,
  },

  // Menu
  menuSection: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  menuTitle: {
    fontSize: typography.fontSize.h4,
    fontWeight: '700',
    color: colors.gray[900],
    marginBottom: spacing.md,
  },
  menuGrid: {
    gap: spacing.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.gray[100],
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuItemIcon: {
    fontSize: 24,
    marginRight: spacing.md,
  },
  menuItemText: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  menuItemSubtitle: {
    fontSize: 12,
    color: colors.gray[500],
  },
  menuItemArrow: {
    fontSize: 18,
    color: colors.primary,
    fontWeight: '600',
    marginLeft: spacing.md,
  },

  // Logout
  logoutContainer: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  versionText: {
    fontSize: 12,
    color: colors.gray[400],
    textAlign: 'center',
    marginTop: spacing.md,
  },
});
