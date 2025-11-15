import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Switch,
  Dimensions,
} from 'react-native';
import { colors, spacing, typography } from '../../theme';

const { width } = Dimensions.get('window');

const Settings: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [notifications, setNotifications] = React.useState(true);
  const [darkMode, setDarkMode] = React.useState(false);
  const [newsletter, setNewsletter] = React.useState(true);

  const settingsGroups = [
    {
      title: 'Notifications',
      items: [
        {
          id: 1,
          label: 'Order Updates',
          description: 'Get notified about order status',
          value: notifications,
          onChange: setNotifications,
        },
        {
          id: 2,
          label: 'Newsletter',
          description: 'Weekly deals and promotions',
          value: newsletter,
          onChange: setNewsletter,
        },
      ],
    },
    {
      title: 'Display',
      items: [
        {
          id: 3,
          label: 'Dark Mode',
          description: 'Easier on the eyes',
          value: darkMode,
          onChange: setDarkMode,
        },
      ],
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollView}>
        <View style={styles.content}>
          {settingsGroups.map((group) => (
            <View key={group.title} style={styles.settingsGroup}>
              <Text style={styles.groupTitle}>{group.title}</Text>

              {group.items.map((item) => (
                <View key={item.id} style={styles.settingItem}>
                  <View style={styles.settingInfo}>
                    <Text style={styles.settingLabel}>{item.label}</Text>
                    <Text style={styles.settingDescription}>{item.description}</Text>
                  </View>
                  <Switch
                    value={item.value}
                    onValueChange={item.onChange}
                    trackColor={{ false: '#767577', true: colors.primary + '50' }}
                    thumbColor={item.value ? colors.primary : '#f4f3f4'}
                  />
                </View>
              ))}
            </View>
          ))}

          <View style={styles.settingsGroup}>
            <Text style={styles.groupTitle}>Account</Text>
            <TouchableOpacity style={styles.menuOption}>
              <Text style={styles.menuOptionText}>Change Password</Text>
              <Text style={styles.menuOptionArrow}>→</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuOption}>
              <Text style={styles.menuOptionText}>Privacy Policy</Text>
              <Text style={styles.menuOptionArrow}>→</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuOption}>
              <Text style={styles.menuOptionText}>Terms & Conditions</Text>
              <Text style={styles.menuOptionArrow}>→</Text>
            </TouchableOpacity>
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
  settingsGroup: {
    marginBottom: spacing.xl,
  },
  groupTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.gray[900],
    marginBottom: spacing.md,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.gray[100],
  },
  settingInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  settingDescription: {
    fontSize: 12,
    color: colors.gray[500],
  },
  menuOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.gray[100],
  },
  menuOptionText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.gray[900],
  },
  menuOptionArrow: {
    fontSize: 18,
    color: colors.primary,
    fontWeight: '600',
  },
});

export default Settings;
