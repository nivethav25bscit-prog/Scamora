import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { borderRadius, colors, shadows, spacing, typography } from '../theme/theme';

const FILTER_TABS = [
  'All',
  'Messages',
  'Fake Jobs',
  'Suspicious Links',
  'Payment Requests',
];

const SCAM_EXAMPLES = [
  {
    id: 'ex-msg-kyc',
    type: 'Messages',
    risk: 'Critical',
    riskColor: colors.dangerRed,
    title: 'Fake Bank KYC Suspension SMS',
    sample:
      '"Dear Customer, your bank account will be frozen in 2 hours due to pending KYC. Update immediately at http://sbi-kyc-help.xyz or call +91-98XXXXXX12."',
    warningSigns: [
      'Creates artificial panic with a 2-hour deadline.',
      'Uses an unofficial ".xyz" lookalike domain instead of the bank’s verified domain.',
      'Lists a personal 10-digit mobile number instead of an official toll-free helpline.',
    ],
    safeAction:
      'Never click links or call numbers in urgent SMS alerts. Open your official banking app directly to check your account status.',
  },
  {
    id: 'ex-job-task',
    type: 'Fake Jobs',
    risk: 'High',
    riskColor: colors.warningYellow,
    title: 'Telegram Work-From-Home Task Offer',
    sample:
      '"Earn ₹3,000–₹8,000 daily from home by liking YouTube videos! No experience needed. Join our VIP group and deposit ₹5,000 to unlock your ₹14,500 payout."',
    warningSigns: [
      'Promises unusually high pay for trivial tasks with zero interview.',
      'Moves communication exclusively to Telegram/WhatsApp groups.',
      'Demands an upfront "VIP deposit" before releasing supposed earnings.',
    ],
    safeAction:
      'Legitimate employers never ask you to deposit money to earn wages. Exit the group and block the sender.',
  },
  {
    id: 'ex-link-parcel',
    type: 'Suspicious Links',
    risk: 'Critical',
    riskColor: colors.dangerRed,
    title: 'Fake Courier Delivery & Fee Link',
    sample:
      '"IndiaPost: Your package could not be delivered due to an incomplete address. Confirm details and pay ₹25 redelivery fee at https://bit.ly/3xParcelUpdate"',
    warningSigns: [
      'Shortened URL ("bit.ly") hides the real destination website.',
      'Requests a small card or UPI payment ("₹25") to capture your full card/PIN details on a fake checkout page.',
      'Sent from a random mobile number or unknown email rather than an official courier sender ID.',
    ],
    safeAction:
      'Track parcels only on the official courier website or app using your original order tracking number.',
  },
  {
    id: 'ex-pay-qr',
    type: 'Payment Requests',
    risk: 'Critical',
    riskColor: colors.dangerRed,
    title: 'UPI QR Code "Receive Money" Trap',
    sample:
      '"I want to buy your laptop for ₹28,000. I am sending a QR code on WhatsApp—scan it and enter your UPI PIN to receive the advance payment."',
    warningSigns: [
      'Claims you must scan a QR code or enter your UPI PIN to RECEIVE funds.',
      'Pushes you to complete the scan quickly while staying on a voice call.',
      'Collect request or QR code actually initiates an outgoing debit from your bank.',
    ],
    safeAction:
      'Decline immediately. A UPI PIN is only ever used to send money, never to receive it.',
  },
  {
    id: 'ex-msg-friend',
    type: 'Messages',
    risk: 'High',
    riskColor: colors.warningYellow,
    title: 'Impersonated Friend Emergency Message',
    sample:
      '"Hey, my phone fell in water and I’m using a friend’s number. Stuck at the hospital—please UPI ₹6,500 to 99XXXXXX01@ybl right now, I’ll pay you back tonight!"',
    warningSigns: [
      'Urgent emotional plea combined with a new/unknown phone number or cloned social profile.',
      'Asks for money to be sent to an unfamiliar third-party UPI ID.',
      'Avoids answering a direct voice or video call.',
    ],
    safeAction:
      'Always call your friend’s original saved number or verify in person before transferring money.',
  },
  {
    id: 'ex-job-offer',
    type: 'Fake Jobs',
    risk: 'High',
    riskColor: colors.warningYellow,
    title: 'Fraudulent Corporate Offer Letter',
    sample:
      '"Congratulations! You are selected by GlobalTech HR (hr.globaltech.recruits@gmail.com). Pay ₹2,500 for background verification & laptop courier within 24 hours."',
    warningSigns: [
      'Uses a free "@gmail.com" address instead of an official corporate domain.',
      'Charges a background verification or equipment courier fee to the candidate.',
      'Sends a generic offer letter without any prior technical or HR interview.',
    ],
    safeAction:
      'Verify the role directly on the company’s official careers portal and never pay onboarding fees.',
  },
];

export default function ScamExamplesScreen() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredExamples = useMemo(() => {
    if (activeFilter === 'All') return SCAM_EXAMPLES;
    return SCAM_EXAMPLES.filter((item) => item.type === activeFilter);
  }, [activeFilter]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <Text style={styles.heroEyebrow}>EDUCATIONAL CASEBOOK</Text>
          <Text style={styles.heroTitle}>Real-Life Scam Examples</Text>
          <Text style={styles.heroSubtitle}>
            Study realistic fraudulent messages, fake job offers, suspicious
            links, and payment traps so you can spot red flags before acting.
          </Text>
        </View>

        {/* Filter Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveFilter(tab)}
                style={[
                  styles.filterChip,
                  isActive && styles.filterChipActive,
                ]}
              >
                <Text
                  style={[
                    styles.filterText,
                    isActive && styles.filterTextActive,
                  ]}
                >
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Examples List */}
        {filteredExamples.map((item) => (
          <View key={item.id} style={styles.exampleCard}>
            <View style={styles.cardHeader}>
              <View style={styles.typePill}>
                <Text style={styles.typeText}>{item.type.toUpperCase()}</Text>
              </View>
              <Text style={[styles.riskText, { color: item.riskColor }]}>
                {item.risk} Risk
              </Text>
            </View>

            <Text style={styles.cardTitle}>{item.title}</Text>

            <View style={styles.sampleBox}>
              <Text style={styles.sampleLabel}>SAMPLE SCAM MESSAGE</Text>
              <Text style={styles.sampleText}>{item.sample}</Text>
            </View>

            <Text style={styles.warningHeading}>Warning Signs to Spot</Text>
            {item.warningSigns.map((sign, idx) => (
              <View key={idx} style={styles.bulletRow}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.bulletText}>{sign}</Text>
              </View>
            ))}

            <View style={styles.safeBox}>
              <Text style={styles.safeLabel}>SAFE ACTION: </Text>
              <Text style={styles.safeText}>{item.safeAction}</Text>
            </View>
          </View>
        ))}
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
    color: colors.warningYellow,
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
  filterRow: {
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  filterChip: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
  },
  filterChipActive: {
    backgroundColor: colors.neonCyan,
    borderColor: colors.neonCyan,
  },
  filterText: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },
  filterTextActive: {
    color: colors.midnightBlack,
    fontWeight: typography.fontWeight.bold,
  },
  exampleCard: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  typePill: {
    backgroundColor: colors.midnightBlack,
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    borderColor: colors.electricBlue,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 3,
  },
  typeText: {
    color: colors.skyBlue,
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1,
  },
  riskText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
  cardTitle: {
    color: colors.white,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.sm,
  },
  sampleBox: {
    backgroundColor: 'rgba(5, 9, 13, 0.85)',
    borderRadius: borderRadius.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.dangerRed,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  sampleLabel: {
    color: colors.dangerRed,
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1,
    marginBottom: 4,
  },
  sampleText: {
    color: colors.white,
    fontSize: typography.fontSize.sm,
    fontStyle: 'italic',
    lineHeight: 20,
  },
  warningHeading: {
    color: colors.warningYellow,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.xs,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 5,
  },
  bullet: {
    color: colors.warningYellow,
    fontSize: typography.fontSize.md,
    marginRight: spacing.sm,
    lineHeight: 19,
  },
  bulletText: {
    flex: 1,
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
    lineHeight: 19,
  },
  safeBox: {
    backgroundColor: 'rgba(0, 201, 139, 0.12)',
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.emeraldGreen,
    padding: spacing.sm + 4,
    marginTop: spacing.sm,
  },
  safeLabel: {
    color: colors.emeraldGreen,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    marginBottom: 2,
  },
  safeText: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
    lineHeight: 18,
  },
});
