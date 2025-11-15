import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Linking,
  Dimensions,
} from 'react-native';
import { colors, spacing, typography } from '../../theme';

const { width } = Dimensions.get('window');

const Support: React.FC<{ navigation: any }> = ({ navigation }) => {
  const supportChannels = [
    {
      id: 1,
      title: 'Email Support',
      description: 'support@sportsfitx.com',
      emoji: '📧',
      action: () => Linking.openURL('mailto:support@sportsfitx.com'),
    },
    {
      id: 2,
      title: 'Live Chat',
      description: 'Chat with our team',
      emoji: '💬',
      action: () => {},
    },
    {
      id: 3,
      title: 'Phone Support',
      description: '+1 (800) 123-4567',
      emoji: '📞',
      action: () => Linking.openURL('tel:+18001234567'),
    },
    {
      id: 4,
      title: 'FAQ',
      description: 'Common questions & answers',
      emoji: '❓',
      action: () => {},
    },
  ];

  const faqs = [
    {
      id: 1,
      question: 'How do I track my order?',
      answer: 'You can track your order from My Orders section using your order number.',
    },
    {
      id: 2,
      question: 'What is your return policy?',
      answer: '30 days return policy on all unused items with original packaging.',
    },
    {
      id: 3,
      question: 'Do you offer international shipping?',
      answer: 'Yes, we ship to most countries. Shipping charges apply based on location.',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backButton}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Support</Text>
        <View style={{ width: 50 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} >
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>Get in Touch</Text>
          <Text style={styles.sectionSubtitle}>How can we help you?</Text>

          {supportChannels.map((channel) => (
            <TouchableOpacity
              key={channel.id}
              style={styles.channelCard}
              onPress={channel.action}
            >
              <Text style={styles.channelEmoji}>{channel.emoji}</Text>
              <View style={styles.channelInfo}>
                <Text style={styles.channelTitle}>{channel.title}</Text>
                <Text style={styles.channelDesc}>{channel.description}</Text>
              </View>
              <Text style={styles.channelArrow}>→</Text>
            </TouchableOpacity>
          ))}

          <Text style={[styles.sectionTitle, { marginTop: spacing.xl }]}>
            Frequently Asked Questions
          </Text>

          {faqs.map((faq) => (
            <View key={faq.id} style={styles.faqCard}>
              <Text style={styles.faqQuestion}>Q: {faq.question}</Text>
              <Text style={styles.faqAnswer}>A: {faq.answer}</Text>
            </View>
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.gray[900],
    marginBottom: spacing.sm,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: colors.gray[500],
    marginBottom: spacing.lg,
  },
  channelCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.gray[100],
  },
  channelEmoji: {
    fontSize: 28,
    marginRight: spacing.md,
  },
  channelInfo: {
    flex: 1,
  },
  channelTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  channelDesc: {
    fontSize: 12,
    color: colors.gray[500],
  },
  channelArrow: {
    fontSize: 18,
    color: colors.primary,
    fontWeight: '600',
  },
  faqCard: {
    backgroundColor: colors.primary + '10',
    borderRadius: 12,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.primary + '20',
  },
  faqQuestion: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.gray[900],
    marginBottom: spacing.md,
  },
  faqAnswer: {
    fontSize: 12,
    color: colors.gray[600],
    lineHeight: 18,
  },
});

export default Support;
