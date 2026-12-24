import React from 'react';
import { ActivityIndicator, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { colors, shadows, spacing, typography } from '../theme/theme';

export default function LoadingScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.shieldOuter}>
          <View style={styles.shieldInner}>
            <Text style={styles.shieldIcon}>🛡️</Text>
          </View>
        </View>

        <Text style={styles.brand}>SCAMORA</Text>
        <ActivityIndicator
          size="large"
          color={colors.neonCyan}
          style={styles.spinner}
        />
        <Text style={styles.statusText}>Restoring your secure session...</Text>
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
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  shieldOuter: {
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 1.5,
    borderColor: 'rgba(25, 217, 242, 0.45)',
    backgroundColor: 'rgba(8, 123, 194, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
    ...shadows.cyanGlow,
  },
  shieldInner: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: colors.emeraldGreen,
    backgroundColor: colors.deepNavy,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldIcon: {
    fontSize: 34,
  },
  brand: {
    color: colors.white,
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 5,
    marginBottom: spacing.lg,
  },
  spinner: {
    marginBottom: spacing.md,
  },
  statusText: {
    color: colors.skyBlue,
    fontSize: typography.fontSize.sm,
    letterSpacing: 0.4,
  },
});
