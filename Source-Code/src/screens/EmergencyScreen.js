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
import { borderRadius, colors, shadows, spacing, typography } from '../theme/theme';

const FINANCIAL_FRAUD_STEPS = [
  'Call 1930 immediately (within the golden hour) to help freeze the fraudster’s bank or UPI account.',
  'Contact your bank’s 24/7 fraud helpline right away to block your debit/credit card, UPI, and net-banking.',
  'Note the Transaction ID / UTR number, exact amount, date, time, and recipient UPI ID or account number.',
  'Submit a detailed complaint on cybercrime.gov.in under "Report Financial Fraud" and keep the acknowledgement number.',
];

const ACCOUNT_COMPROMISE_STEPS = [
  'Change passwords immediately from a clean, trusted device—starting with your primary email and banking apps.',
  'Log out of all active sessions and enable app-based Two-Factor Authentication (2FA).',
  'Uninstall any recently installed APK files or remote-access apps (such as AnyDesk or TeamViewer).',
  'Alert your contacts if your WhatsApp, Instagram, or email was hijacked so they ignore scam messages.',
];

const IDENTITY_THEFT_STEPS = [
  'Lock your Aadhaar biometrics through the official UIDAI portal or mAadhaar app if ID misuse is suspected.',
  'If your mobile SIM suddenly loses signal (possible SIM swap), contact your telecom operator immediately to block the SIM.',
  'Check your credit report for unauthorized loans or credit inquiries and raise disputes with the credit bureau.',
  'File a cybercrime complaint at cybercrime.gov.in and retain copies of all forged or misused document alerts.',
];

const EVIDENCE_CHECKLIST = [
  'Screenshots of SMS, WhatsApp/Telegram chats, emails, and fake websites or profiles',
  'Bank statements, UTR / transaction reference numbers, and payment app receipts',
  'Scammer phone numbers, UPI IDs, URLs, and call recordings or logs',
];

function EmergencySection({ badge, title, accentColor, steps }) {
  return (
    <View style={styles.sectionCard}>
      <Text style={[styles.sectionBadge, { color: accentColor }]}>{badge}</Text>
      <Text style={styles.sectionTitle}>{title}</Text>
      {steps.map((step, index) => (
        <View key={index} style={styles.stepRow}>
          <View style={[styles.stepCircle, { borderColor: accentColor }]}>
            <Text style={[styles.stepNum, { color: accentColor }]}>
              {index + 1}
            </Text>
          </View>
          <Text style={styles.stepText}>{step}</Text>
        </View>
      ))}
    </View>
  );
}

export default function EmergencyScreen() {
  const handleCallHelpline = async () => {
    const url = 'tel:1930';
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert(
          'National Cybercrime Helpline',
          'Dial 1930 from your phone dialer to report financial cyber fraud.'
        );
      }
    } catch (_err) {
      Alert.alert(
        'National Cybercrime Helpline',
        'Dial 1930 from your phone dialer to report financial cyber fraud.'
      );
    }
  };

  const handleOpenPortal = async () => {
    const url = 'https://cybercrime.gov.in';
    try {
      await Linking.openURL(url);
    } catch (_err) {
      Alert.alert(
        'Official Reporting Portal',
        'Visit https://cybercrime.gov.in in your browser to file a cybercrime report.'
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Emergency Hero */}
        <View style={styles.heroCard}>
          <Text style={styles.heroEyebrow}>IMMEDIATE RESPONSE</Text>
          <Text style={styles.heroTitle}>Emergency Scam Assistance</Text>
          <Text style={styles.heroSubtitle}>
            Act fast if you suspect financial fraud, account compromise, or
            identity theft. Every minute counts when freezing stolen funds.
          </Text>
        </View>

        {/* India Cybercrime Helpline 1930 + Portal */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleCallHelpline}
            style={styles.callCard}
          >
            <Text style={styles.actionEyebrow}>INDIA HELPLINE</Text>
            <Text style={styles.callNumber}>1930</Text>
            <Text style={styles.actionSub}>24/7 Cyber Fraud Helpline</Text>
            <Text style={styles.actionCta}>Tap to Call →</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={handleOpenPortal}
            style={styles.portalCard}
          >
            <Text style={styles.portalEyebrow}>OFFICIAL PORTAL</Text>
            <Text style={styles.portalUrl}>cybercrime.gov.in</Text>
            <Text style={styles.actionSub}>National Cybercrime Reporting</Text>
            <Text style={styles.portalCta}>Open Portal →</Text>
          </TouchableOpacity>
        </View>

        <EmergencySection
          badge="SCENARIO 1"
          title="Suspected Financial Fraud"
          accentColor={colors.dangerRed}
          steps={FINANCIAL_FRAUD_STEPS}
        />

        <EmergencySection
          badge="SCENARIO 2"
          title="Account Compromise"
          accentColor={colors.warningYellow}
          steps={ACCOUNT_COMPROMISE_STEPS}
        />

        <EmergencySection
          badge="SCENARIO 3"
          title="Identity Theft"
          accentColor={colors.neonCyan}
          steps={IDENTITY_THEFT_STEPS}
        />

        {/* Evidence Checklist */}
        <View style={styles.evidenceCard}>
          <Text style={styles.evidenceTitle}>EVIDENCE TO PRESERVE</Text>
          {EVIDENCE_CHECKLIST.map((item, idx) => (
            <View key={idx} style={styles.bulletRow}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.bulletText}>{item}</Text>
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
    backgroundColor: 'rgba(255, 100, 124, 0.12)',
    borderRadius: borderRadius.lg,
    borderWidth: 1.2,
    borderColor: colors.dangerRed,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  heroEyebrow: {
    color: colors.dangerRed,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1.3,
    marginBottom: spacing.xs,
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
  actionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  callCard: {
    flex: 1,
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1.5,
    borderColor: colors.dangerRed,
    padding: spacing.md,
    ...shadows.sm,
  },
  portalCard: {
    flex: 1,
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1.5,
    borderColor: colors.neonCyan,
    padding: spacing.md,
    ...shadows.sm,
  },
  actionEyebrow: {
    color: colors.dangerRed,
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1.1,
    marginBottom: 4,
  },
  portalEyebrow: {
    color: colors.neonCyan,
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1.1,
    marginBottom: 4,
  },
  callNumber: {
    color: colors.white,
    fontSize: 28,
    fontWeight: typography.fontWeight.bold,
    marginBottom: 2,
  },
  portalUrl: {
    color: colors.white,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    marginBottom: 6,
    marginTop: 6,
  },
  actionSub: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.xs,
    marginBottom: spacing.sm,
  },
  actionCta: {
    color: colors.dangerRed,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
  portalCta: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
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
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm + 2,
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
  stepText: {
    flex: 1,
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
  },
  evidenceCard: {
    backgroundColor: 'rgba(0, 201, 139, 0.12)',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.emeraldGreen,
    padding: spacing.md,
  },
  evidenceTitle: {
    color: colors.emeraldGreen,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1.2,
    marginBottom: spacing.sm,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 5,
  },
  bullet: {
    color: colors.emeraldGreen,
    fontSize: typography.fontSize.md,
    marginRight: spacing.sm,
    lineHeight: 19,
  },
  bulletText: {
    flex: 1,
    color: colors.white,
    fontSize: typography.fontSize.sm,
    lineHeight: 19,
  },
});
