import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { colors, spacing, typography } from '../../theme';

const About: React.FC<{ navigation: any }> = ({ navigation }) => {
  const aboutItems = [
    {
      id: 1,
      title: 'About Sports FitX',
      description:
        'Sports FitX is your ultimate destination for premium fitness gear and sports equipment. We offer a curated selection of high-quality products for athletes and fitness enthusiasts of all levels.',
    },
    {
      id: 2,
      title: 'Our Mission',
      description:
        'To empower people to achieve their fitness goals by providing access to the best sports equipment and gear at competitive prices.',
    },
    {
      id: 3,
      title: 'Our Vision',
      description:
        'To become the leading online platform for sports and fitness products, trusted by millions of customers worldwide.',
    },
  ];

  const features = [
    { emoji: '⚡', title: 'Fast Delivery', desc: '2-3 days delivery' },
    { emoji: '💚', title: 'Quality Products', desc: 'Premium brands only' },
    { emoji: '🔒', title: 'Secure Payment', desc: 'Safe & encrypted' },
    { emoji: '♻️', title: 'Easy Returns', desc: '30 days return policy' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          {/* Logo Section */}
          <View style={styles.logoSection}>
            <Text style={styles.appLogo}>🏃‍♂️</Text>
            <Text style={styles.appName}>Sports FitX</Text>
            <Text style={styles.appVersion}>Version 1.0.0</Text>
          </View>

          {/* About Content */}
          {aboutItems.map((item) => (
            <View key={item.id} style={styles.aboutCard}>
              <Text style={styles.aboutTitle}>{item.title}</Text>
              <Text style={styles.aboutDescription}>{item.description}</Text>
            </View>
          ))}

          {/* Features */}
          <View style={styles.featuresSection}>
            <Text style={styles.featuresSectionTitle}>Why Choose Us</Text>
            <View style={styles.featuresGrid}>
              {features.map((feature, index) => (
                <View key={index} style={styles.featureItem}>
                  <Text style={styles.featureEmoji}>{feature.emoji}</Text>
                  <Text style={styles.featureTitle}>{feature.title}</Text>
                  <Text style={styles.featureDesc}>{feature.desc}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Footer Info */}
          <View style={styles.footerInfo}>
            <TouchableOpacity style={styles.infoLink}>
              <Text style={styles.infoLinkText}>Privacy Policy</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.infoLink}>
              <Text style={styles.infoLinkText}>Terms & Conditions</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.infoLink}>
              <Text style={styles.infoLinkText}>Contact Us</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.copyright}>
            © 2025 Sports FitX. All rights reserved.
          </Text>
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
  },
  logoSection: {
    alignItems: 'center',
    marginVertical: spacing.xl,
  },
  appLogo: {
    fontSize: 48,
    marginBottom: spacing.md,
  },
  appName: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  appVersion: {
    fontSize: 12,
    color: colors.gray[500],
  },
  aboutCard: {
    backgroundColor: colors.primary + '10',
    borderRadius: 12,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.primary + '20',
  },
  aboutTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.gray[900],
    marginBottom: spacing.sm,
  },
  aboutDescription: {
    fontSize: 12,
    color: colors.gray[600],
    lineHeight: 18,
  },
  featuresSection: {
    marginVertical: spacing.xl,
  },
  featuresSectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.gray[900],
    marginBottom: spacing.lg,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  featureItem: {
    width: '48%',
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray[100],
  },
  featureEmoji: {
    fontSize: 28,
    marginBottom: spacing.sm,
  },
  featureTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.gray[900],
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  featureDesc: {
    fontSize: 10,
    color: colors.gray[500],
    textAlign: 'center',
  },
  footerInfo: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.lg,
    marginVertical: spacing.xl,
    paddingVertical: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.gray[100],
  },
  infoLink: {
    paddingHorizontal: spacing.sm,
  },
  infoLinkText: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
  },
  copyright: {
    fontSize: 11,
    color: colors.gray[400],
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
});

export default About;
