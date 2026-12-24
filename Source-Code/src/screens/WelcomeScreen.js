import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import ScamoraButton from '../components/ScamoraButton';
import { borderRadius, colors, shadows, spacing, typography } from '../theme/theme';

export default function WelcomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.badge}>
          <View style={styles.badgeDot} />
          <Text style={styles.badgeText}>LEGAL & SCAM AWARENESS</Text>
        </View>

        <View style={styles.heroSection}>
          <View style={styles.shieldOuter}>
            <View style={styles.shieldInner}>
              <Text style={styles.shieldIcon}>🛡️</Text>
            </View>
          </View>

          <Text style={styles.brand}>SCAMORA</Text>
          <Text style={styles.tagline}>Stay Alert. Stay Safe. Stop Scams.</Text>
          <Text style={styles.subtitle}>
            Understand your legal rights, spot digital fraud early, and access
            trusted awareness guidance anytime.
          </Text>
        </View>

        <View style={styles.actions}>
          <ScamoraButton
            title="Login"
            variant="primary"
            onPress={() => navigation.navigate('Login')}
            style={styles.loginBtn}
          />
          <ScamoraButton
            title="Register"
            variant="secondary"
            onPress={() => navigation.navigate('Register')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.midnightBlack,
  },
  container: {
    flex: 1,
    backgroundColor: colors.midnightBlack,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    justifyContent: 'space-between',
  },
  badge: {
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    borderColor: 'rgba(25, 217, 242, 0.35)',
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  badgeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.emeraldGreen,
    marginRight: spacing.sm,
  },
  badgeText: {
    color: colors.skyBlue,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
    letterSpacing: 1.4,
  },
  heroSection: {
    alignItems: 'center',
  },
  shieldOuter: {
    width: 170,
    height: 170,
    borderRadius: 85,
    borderWidth: 1.5,
    borderColor: 'rgba(25, 217, 242, 0.45)',
    backgroundColor: 'rgba(8, 123, 194, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    ...shadows.cyanGlow,
  },
  shieldInner: {
    width: 118,
    height: 118,
    borderRadius: 59,
    borderWidth: 2,
    borderColor: colors.emeraldGreen,
    backgroundColor: colors.deepNavy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldIcon: {
    fontSize: 48,
  },
  brand: {
    color: colors.white,
    fontSize: 36,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 6,
    marginBottom: spacing.sm,
  },
  tagline: {
    color: colors.skyBlue,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.medium,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
    textAlign: 'center',
    lineHeight: 21,
    paddingHorizontal: spacing.md,
  },
  actions: {
    gap: spacing.md,
  },
  loginBtn: {
    marginBottom: spacing.sm,
  },
});
