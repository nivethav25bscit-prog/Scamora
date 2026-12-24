import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useBookmarks } from '../context/BookmarksContext';
import { borderRadius, colors, shadows, spacing, typography } from '../theme/theme';

const DIGITAL_RIGHTS = [
  'Right to Clear Information: You have the right to know who you are paying, what you are buying, and the full terms before any transaction.',
  'Right to Dispute Fraud: If money is taken without your permission, you have the right to report it to your bank and request an investigation.',
  'Right to Privacy: Companies and apps must protect your personal data and should not collect or share it without your consent.',
  'Right to Legal Help: You have the right to file a cybercrime complaint and seek help from consumer protection authorities.',
];

const PRIVACY_RESPONSIBILITIES = [
  'Keep OTPs, PINs, CVVs, and passwords strictly private—never share them with anyone, even callers claiming to be bank staff.',
  'Share government ID copies only with trusted, verified services and mask sensitive digits when possible.',
  'Check app permissions before installing and remove apps you do not recognize or trust.',
  'Think before posting personal details like your phone number, address, or travel plans publicly online.',
];

const SAFE_PRACTICES = [
  'Turn on two-factor authentication (2FA) for email, banking, and social media accounts.',
  'Double-check website addresses and sender details before clicking links or entering login info.',
  'Avoid using public Wi-Fi for banking or shopping; use mobile data or a trusted private network.',
  'Verify urgent money requests from friends or family by calling their known phone number first.',
  'Keep your phone operating system and banking apps updated to fix security gaps.',
];

const SCAM_RESPONSE_STEPS = [
  'Stop Immediately: End the call or chat and do not send any more money, OTPs, or personal details.',
  'Secure Your Accounts: Call your bank or payment app helpline right away to freeze your card, UPI, or account.',
  'Save All Evidence: Take screenshots of chats, scammer phone numbers, UPI IDs, links, and transaction receipts.',
  'Report the Scam: Call the National Cybercrime Helpline (1930) or submit a report at cybercrime.gov.in as soon as possible.',
  'Update Passwords: Change passwords on any account that may have been exposed and warn friends if your social profile was copied.',
];

function SectionBlock({ badge, title, accentColor, items, numbered = false }) {
  return (
    <View style={styles.sectionCard}>
      <Text style={[styles.sectionBadge, { color: accentColor }]}>{badge}</Text>
      <Text style={styles.sectionTitle}>{title}</Text>

      {items.map((text, index) => (
        <View key={index} style={styles.itemRow}>
          {numbered ? (
            <View style={[styles.stepCircle, { borderColor: accentColor }]}>
              <Text style={[styles.stepNum, { color: accentColor }]}>
                {index + 1}
              </Text>
            </View>
          ) : (
            <Text style={[styles.bullet, { color: accentColor }]}>•</Text>
          )}
          <Text style={styles.itemText}>{text}</Text>
        </View>
      ))}
    </View>
  );
}

export default function RightsScreen() {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const saved = isBookmarked('article-rights-guide');

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <View style={styles.heroTopRow}>
            <Text style={styles.heroEyebrow}>LEGAL &amp; DIGITAL AWARENESS</Text>
            <TouchableOpacity
              onPress={() =>
                toggleBookmark({
                  id: 'article-rights-guide',
                  type: 'article',
                  route: 'Rights',
                  icon: '⚖️',
                  title: 'Digital Safety Rights & Responsibilities',
                  description:
                    'Basic digital safety rights, privacy responsibilities, safe online practices, and steps when encountering scams.',
                })
              }
            >
              <Text style={styles.saveLink}>
                {saved ? '★ Bookmarked' : '☆ Save Guide'}
              </Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.heroTitle}>Rights & Responsibilities</Text>
          <Text style={styles.heroSubtitle}>
            Simple, practical rules to protect your digital safety, understand
            your rights, and respond fast if you encounter a scam.
          </Text>
        </View>

        <SectionBlock
          badge="SECTION 1"
          title="Basic Digital Safety Rights"
          accentColor={colors.emeraldGreen}
          items={DIGITAL_RIGHTS}
        />

        <SectionBlock
          badge="SECTION 2"
          title="Your Privacy Responsibilities"
          accentColor={colors.neonCyan}
          items={PRIVACY_RESPONSIBILITIES}
        />

        <SectionBlock
          badge="SECTION 3"
          title="Safe Online Practices"
          accentColor={colors.skyBlue}
          items={SAFE_PRACTICES}
        />

        <SectionBlock
          badge="SECTION 4"
          title="Steps When Encountering a Scam"
          accentColor={colors.dangerRed}
          items={SCAM_RESPONSE_STEPS}
          numbered
        />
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
    marginBottom: spacing.md,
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
  sectionCard: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  sectionBadge: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1.2,
    marginBottom: 4,
  },
  sectionTitle: {
    color: colors.white,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.md,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm + 2,
  },
  bullet: {
    fontSize: typography.fontSize.md,
    marginRight: spacing.sm,
    lineHeight: 20,
  },
  stepCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: colors.midnightBlack,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
    marginTop: 1,
  },
  stepNum: {
    fontSize: 11,
    fontWeight: typography.fontWeight.bold,
  },
  itemText: {
    flex: 1,
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
  },
});
