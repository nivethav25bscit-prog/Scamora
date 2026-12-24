import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { borderRadius, colors, shadows, spacing, typography } from '../theme/theme';

export default function ScamDetailScreen({ route }) {
  const { category } = route.params || {};

  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyText}>Category details unavailable.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const accentColor = category.warningColor || colors.neonCyan;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroCard}>
          <View style={[styles.iconBox, { borderColor: accentColor }]}>
            <Text style={styles.icon}>{category.icon}</Text>
          </View>
          <Text style={styles.title}>{category.title}</Text>
          <View style={[styles.badge, { borderColor: accentColor }]}>
            <Text style={[styles.badgeText, { color: accentColor }]}>
              {category.warningLevel} Risk Level
            </Text>
          </View>
          <Text style={styles.description}>{category.description}</Text>
        </View>

        {Array.isArray(category.examples) && category.examples.length > 0 ? (
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Common Scam Tactics</Text>
            {category.examples.map((example, index) => (
              <View key={index} style={styles.bulletRow}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.bulletText}>{example}</Text>
              </View>
            ))}
          </View>
        ) : null}

        {category.legalTip ? (
          <View style={styles.legalCard}>
            <Text style={styles.legalLabel}>LEGAL AWARENESS & RIGHTS</Text>
            <Text style={styles.legalText}>{category.legalTip}</Text>
          </View>
        ) : null}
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
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.md,
  },
  heroCard: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
    ...shadows.md,
  },
  iconBox: {
    width: 68,
    height: 68,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.midnightBlack,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  icon: {
    fontSize: 34,
  },
  title: {
    color: colors.white,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  badge: {
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    marginBottom: spacing.md,
  },
  badgeText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 0.6,
  },
  description: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.md,
    lineHeight: 22,
    textAlign: 'center',
  },
  sectionCard: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  sectionTitle: {
    color: colors.skyBlue,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.sm,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.xs + 2,
  },
  bullet: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.md,
    marginRight: spacing.sm,
  },
  bulletText: {
    flex: 1,
    color: colors.white,
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
  },
  legalCard: {
    backgroundColor: 'rgba(0, 201, 139, 0.12)',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.emeraldGreen,
    padding: spacing.md,
  },
  legalLabel: {
    color: colors.emeraldGreen,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1.2,
    marginBottom: spacing.xs,
  },
  legalText: {
    color: colors.white,
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
  },
});
