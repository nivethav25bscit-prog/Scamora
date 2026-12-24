import React from 'react';
import {
  Alert,
  Linking,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useBookmarks } from '../context/BookmarksContext';
import { borderRadius, colors, shadows, spacing, typography } from '../theme/theme';

const REPORTING_PORTALS = [
  {
    id: 'helpline-1930',
    title: 'National Cybercrime Helpline (1930)',
    subtitle: '24/7 toll-free helpline for reporting financial cyber fraud in India.',
    actionLabel: 'Call 1930',
    url: 'tel:1930',
    accent: colors.dangerRed,
  },
  {
    id: 'cybercrime-portal',
    title: 'National Cybercrime Reporting Portal',
    subtitle: 'Official Government of India portal to file online cyber complaints.',
    actionLabel: 'cybercrime.gov.in',
    url: 'https://cybercrime.gov.in',
    accent: colors.neonCyan,
  },
  {
    id: 'sanchar-saathi',
    title: 'Sanchar Saathi (DoT)',
    subtitle: 'Report suspected fraud calls/SMS (Chakshu) and check mobile connections.',
    actionLabel: 'sancharsaathi.gov.in',
    url: 'https://sancharsaathi.gov.in',
    accent: colors.emeraldGreen,
  },
];

const AWARENESS_RESOURCES = [
  {
    id: 'rbi-sachet',
    title: 'RBI Sachet & Financial Awareness',
    subtitle: 'Verify registered financial entities and report illegal deposit schemes.',
    actionLabel: 'sachet.rbi.org.in',
    url: 'https://sachet.rbi.org.in',
    accent: colors.skyBlue,
  },
  {
    id: 'cert-in',
    title: 'CERT-In Security Advisories',
    subtitle: 'Indian Computer Emergency Response Team alerts on phishing & malware.',
    actionLabel: 'cert-in.org.in',
    url: 'https://www.cert-in.org.in',
    accent: colors.warningYellow,
  },
  {
    id: 'cyber-swachhta',
    title: 'Cyber Swachhta Kendra',
    subtitle: 'Free botnet cleaning and malware awareness tools from MeitY.',
    actionLabel: 'csk.gov.in',
    url: 'https://www.csk.gov.in',
    accent: colors.emeraldGreen,
  },
];

const SAFETY_GUIDELINES = [
  'Never share OTPs, UPI PINs, CVVs, or passwords—even when callers claim to be bank or police officials.',
  'Always verify shortened links and lookalike domains by opening the official app or website directly.',
  'Enable Two-Factor Authentication (2FA) on your email, banking, and social media accounts.',
  'Download apps only from official app stores and avoid installing unknown APK files.',
  'Keep screenshots, UTR numbers, and chat logs ready if you ever need to file a complaint.',
];

async function openExternalUrl(url, fallbackTitle) {
  try {
    await Linking.openURL(url);
  } catch (_err) {
    Alert.alert(fallbackTitle, `Visit or dial: ${url}`);
  }
}

function ResourceLinkCard({ item }) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => openExternalUrl(item.url, item.title)}
      style={styles.linkCard}
    >
      <View style={styles.linkCardHeader}>
        <Text style={styles.linkTitle}>{item.title}</Text>
        <Text style={[styles.linkAction, { color: item.accent }]}>
          {item.actionLabel} →
        </Text>
      </View>
      <Text style={styles.linkSubtitle}>{item.subtitle}</Text>
    </TouchableOpacity>
  );
}

export default function ResourcesScreen() {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const saved = isBookmarked('article-safety-resources');

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.heroCard}>
          <View style={styles.heroTopRow}>
            <Text style={styles.heroEyebrow}>CONCISE REFERENCE</Text>
            <TouchableOpacity
              onPress={() =>
                toggleBookmark({
                  id: 'article-safety-resources',
                  type: 'article',
                  route: 'Resources',
                  icon: '📘',
                  title: 'Trusted Safety Resources & Portals',
                  description:
                    'Verified reporting portals (1930, cybercrime.gov.in), cybersecurity advisories, and everyday safety guidelines.',
                })
              }
            >
              <Text style={styles.saveLink}>
                {saved ? '★ Bookmarked' : '☆ Save Guide'}
              </Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.heroTitle}>Trusted Safety Resources</Text>
          <Text style={styles.heroSubtitle}>
            Verified reporting portals, official cybersecurity advisories, and
            everyday safety guidelines in one place.
          </Text>
        </View>

        {/* Section 1: Reporting Information */}
        <Text style={styles.sectionBadge}>SECTION 1 • REPORTING</Text>
        <Text style={styles.sectionTitle}>Official Reporting Portals</Text>
        {REPORTING_PORTALS.map((item) => (
          <ResourceLinkCard key={item.id} item={item} />
        ))}

        {/* Section 2: Trusted Awareness Resources */}
        <Text style={[styles.sectionBadge, styles.sectionSpacing]}>
          SECTION 2 • OFFICIAL LINKS
        </Text>
        <Text style={styles.sectionTitle}>Cybersecurity Awareness Hubs</Text>
        {AWARENESS_RESOURCES.map((item) => (
          <ResourceLinkCard key={item.id} item={item} />
        ))}

        {/* Section 3: Safety Guidelines */}
        <View style={styles.guidelinesCard}>
          <Text style={styles.guidelinesBadge}>SECTION 3 • QUICK RULES</Text>
          <Text style={styles.guidelinesTitle}>Essential Safety Guidelines</Text>
          {SAFETY_GUIDELINES.map((rule, index) => (
            <View key={index} style={styles.ruleRow}>
              <Text style={styles.ruleBullet}>•</Text>
              <Text style={styles.ruleText}>{rule}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.midnightBlack,
  },
  scrollContent: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  heroCard: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    ...shadows.md,
  },
  heroEyebrow: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1.3,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  saveLink: {
    color: colors.warningYellow,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
  heroTitle: {
    color: colors.white,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.xs,
  },
  heroSubtitle: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
  },
  sectionBadge: {
    color: colors.skyBlue,
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  sectionSpacing: {
    marginTop: spacing.md,
  },
  sectionTitle: {
    color: colors.white,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.sm,
  },
  linkCard: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm + 2,
    ...shadows.sm,
  },
  linkCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginBottom: 4,
  },
  linkTitle: {
    color: colors.white,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    flexShrink: 1,
  },
  linkAction: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
  linkSubtitle: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.xs,
    lineHeight: 18,
  },
  guidelinesCard: {
    backgroundColor: 'rgba(0, 201, 139, 0.10)',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.emeraldGreen,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  guidelinesBadge: {
    color: colors.emeraldGreen,
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  guidelinesTitle: {
    color: colors.white,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.sm,
  },
  ruleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  ruleBullet: {
    color: colors.emeraldGreen,
    fontSize: typography.fontSize.md,
    marginRight: spacing.sm,
    lineHeight: 19,
  },
  ruleText: {
    flex: 1,
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
    lineHeight: 19,
  },
});
