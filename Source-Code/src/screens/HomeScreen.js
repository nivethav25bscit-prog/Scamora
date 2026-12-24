import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import ScamoraButton from '../components/ScamoraButton';
import { useAuth } from '../context/AuthContext';
import { borderRadius, colors, spacing, typography } from '../theme/theme';

export default function HomeScreen() {
  const { user, logout } = useAuth();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.eyebrow}>SCAMORA AWARENESS HUB</Text>
          <Text style={styles.title}>
            Welcome{user?.name ? `, ${user.name}` : ''}
          </Text>
          <Text style={styles.body}>
            Explore legal definitions, your consumer rights, scam examples, and
            quick-reference guides.
          </Text>
        </View>

        <ScamoraButton
          title="Sign Out"
          variant="secondary"
          onPress={logout}
        />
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
    padding: spacing.md,
    justifyContent: 'space-between',
  },
  card: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginTop: spacing.md,
  },
  eyebrow: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
    letterSpacing: 1.4,
    marginBottom: spacing.sm,
  },
  title: {
    color: colors.white,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.sm,
  },
  body: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.md,
    lineHeight: 22,
  },
});
