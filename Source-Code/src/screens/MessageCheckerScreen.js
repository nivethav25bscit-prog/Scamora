import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import ScamoraButton from '../components/ScamoraButton';
import { borderRadius, colors, shadows, spacing, typography } from '../theme/theme';

const SAMPLE_MESSAGE =
  'URGENT: Your bank KYC is suspended! Click http://bit.ly/verify-kyc-now and share your OTP within 2 hours or your account will be blocked.';

const ANALYSIS_RULES = [
  {
    id: 'urgency',
    label: 'Urgency or Threatening Language',
    pattern:
      /\b(urgent|immediately|blocked|suspended|freeze|frozen|expire|within\s+\d+\s*(hour|hr|min)|act now|last warning)\b/i,
    detail:
      'Scammers create artificial panic to rush you into acting before verifying.',
    weight: 2,
  },
  {
    id: 'sensitive-data',
    label: 'Requests for OTP, PIN, CVV, or KYC',
    pattern: /\b(otp|pin|cvv|password|kyc|pan|aadhaar|card number|bank details)\b/i,
    detail:
      'Legitimate banks and services never ask you to share OTPs, PINs, or CVVs via messages or links.',
    weight: 3,
  },
  {
    id: 'suspicious-link',
    label: 'Shortened or Unfamiliar Link',
    pattern:
      /(https?:\/\/[^\s]+|bit\.ly|tinyurl|t\.co|\.[a-z0-9-]+\.(xyz|top|tk|ml|ga|cf|buzz|click))/i,
    detail:
      'Shortened URLs or unusual top-level domains (.xyz, .top, .tk) can hide phishing websites.',
    weight: 2,
  },
  {
    id: 'payment-lure',
    label: 'Prize, Refund, or Upfront Fee Claim',
    pattern:
      /\b(won|winner|lottery|prize|cashback|refund|claim|processing fee|deposit|vip task|guaranteed return)\b/i,
    detail:
      'Unsolicited prizes, fake refunds, or requests for upfront deposits are common fraud triggers.',
    weight: 2,
  },
  {
    id: 'remote-app',
    label: 'Screen-Sharing or APK Install Request',
    pattern: /\b(anydesk|teamviewer|quicksupport|apk|download app|screen share)\b/i,
    detail:
      'Remote-access apps and unverified APK files can give attackers full control of your device.',
    weight: 3,
  },
];

function analyzeMessage(text) {
  const trimmed = text.trim();
  const matchedIndicators = ANALYSIS_RULES.filter((rule) =>
    rule.pattern.test(trimmed)
  );
  const totalScore = matchedIndicators.reduce((sum, r) => sum + r.weight, 0);

  let riskLevel = 'Low';
  let riskColor = colors.emeraldGreen;
  let summary =
    'No common rule-based scam keywords were detected. Still verify the sender independently before trusting any request.';

  if (totalScore >= 5) {
    riskLevel = 'High';
    riskColor = colors.dangerRed;
    summary =
      'Multiple high-risk scam patterns detected. Do not click links, share OTPs, or send money.';
  } else if (totalScore >= 2) {
    riskLevel = 'Moderate';
    riskColor = colors.warningYellow;
    summary =
      'Some potential warning signs were found. Verify through official apps or known phone numbers before taking action.';
  }

  return {
    riskLevel,
    riskColor,
    indicators: matchedIndicators,
    summary,
  };
}

export default function MessageCheckerScreen() {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleAnalyze = () => {
    if (!inputText.trim()) {
      setError('Please paste an SMS, email, or link to analyze.');
      setResult(null);
      return;
    }
    setError('');
    setResult(analyzeMessage(inputText));
  };

  const handleClear = () => {
    setInputText('');
    setResult(null);
    setError('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.heroCard}>
            <Text style={styles.heroEyebrow}>RULE-BASED ANALYZER</Text>
            <Text style={styles.heroTitle}>Suspicious Message Checker</Text>
            <Text style={styles.heroSubtitle}>
              Paste an SMS, email, or link below to check for common scam
              warning indicators.
            </Text>
          </View>

          {/* Input Card */}
          <View style={styles.inputCard}>
            <View style={styles.inputHeader}>
              <Text style={styles.inputLabel}>Message, Email, or URL</Text>
              <TouchableOpacity
                onPress={() => {
                  setInputText(SAMPLE_MESSAGE);
                  setError('');
                }}
              >
                <Text style={styles.sampleLink}>Try Sample</Text>
              </TouchableOpacity>
            </View>

            <TextInput
              value={inputText}
              onChangeText={(val) => {
                setInputText(val);
                if (error) setError('');
              }}
              placeholder="Paste suspicious SMS, email text, or link here..."
              placeholderTextColor={colors.textMuted}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              style={styles.textArea}
            />

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <View style={styles.btnRow}>
              <View style={styles.btnFlex}>
                <ScamoraButton
                  title="Analyze Message"
                  variant="primary"
                  onPress={handleAnalyze}
                />
              </View>
              {inputText ? (
                <TouchableOpacity onPress={handleClear} style={styles.clearBtn}>
                  <Text style={styles.clearBtnText}>Clear</Text>
                </TouchableOpacity>
              ) : null}
            </View>
          </View>

          {/* Analysis Results */}
          {result ? (
            <View style={styles.resultCard}>
              <View style={styles.resultHeader}>
                <Text style={styles.resultTitle}>Analysis Result</Text>
                <View
                  style={[
                    styles.riskBadge,
                    { borderColor: result.riskColor },
                  ]}
                >
                  <Text
                    style={[styles.riskBadgeText, { color: result.riskColor }]}
                  >
                    {result.riskLevel} Risk
                  </Text>
                </View>
              </View>

              <Text style={styles.resultSummary}>{result.summary}</Text>

              {result.indicators.length > 0 ? (
                <View style={styles.indicatorsList}>
                  <Text style={styles.indicatorsHeading}>
                    Detected Risk Indicators ({result.indicators.length})
                  </Text>
                  {result.indicators.map((item) => (
                    <View key={item.id} style={styles.indicatorItem}>
                      <Text style={styles.indicatorTitle}>• {item.label}</Text>
                      <Text style={styles.indicatorDetail}>{item.detail}</Text>
                    </View>
                  ))}
                </View>
              ) : null}
            </View>
          ) : null}

          {/* Disclaimer */}
          <View style={styles.disclaimerCard}>
            <Text style={styles.disclaimerTitle}>IMPORTANT LIMITATION</Text>
            <Text style={styles.disclaimerText}>
              This tool uses basic rule-based keyword and link pattern checks
              for educational awareness only. Results cannot guarantee scam
              detection—new or disguised scams may still show Low Risk, and
              legitimate alerts may trigger warnings. Always verify directly
              through official apps or helplines.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.midnightBlack,
  },
  flex: {
    flex: 1,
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
  inputCard: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  inputHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  inputLabel: {
    color: colors.skyBlue,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
  },
  sampleLink: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },
  textArea: {
    backgroundColor: colors.midnightBlack,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.white,
    fontSize: typography.fontSize.sm,
    padding: spacing.md,
    minHeight: 120,
    marginBottom: spacing.md,
  },
  errorText: {
    color: colors.dangerRed,
    fontSize: typography.fontSize.xs,
    marginBottom: spacing.sm,
  },
  btnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  btnFlex: {
    flex: 1,
  },
  clearBtn: {
    height: 54,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.midnightBlack,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearBtnText: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
  },
  resultCard: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  resultTitle: {
    color: colors.white,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
  },
  riskBadge: {
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
  },
  riskBadgeText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
  resultSummary: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  indicatorsList: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  indicatorsHeading: {
    color: colors.warningYellow,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.sm,
  },
  indicatorItem: {
    marginBottom: spacing.sm,
  },
  indicatorTitle: {
    color: colors.white,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: 2,
  },
  indicatorDetail: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.xs,
    lineHeight: 18,
    paddingLeft: spacing.md,
  },
  disclaimerCard: {
    backgroundColor: 'rgba(255, 213, 79, 0.10)',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 213, 79, 0.45)',
    padding: spacing.md,
  },
  disclaimerTitle: {
    color: colors.warningYellow,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1.1,
    marginBottom: 4,
  },
  disclaimerText: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.xs,
    lineHeight: 18,
  },
});
