import React, { useMemo, useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { borderRadius, colors, shadows, spacing, typography } from '../theme/theme';

const AWARENESS_STATS = [
  {
    id: 'topics',
    value: '6',
    label: 'Legal Topics',
    accent: colors.neonCyan,
  },
  {
    id: 'prevention',
    value: '85%',
    label: 'Preventable',
    accent: colors.emeraldGreen,
  },
  {
    id: 'helpline',
    value: '24/7',
    label: 'Help Access',
    accent: colors.skyBlue,
  },
];

const CATEGORY_SHORTCUTS = [
  {
    id: 'definitions',
    title: 'Definitions',
    subtitle: 'Phishing, spoofing & fraud terms',
    icon: '📘',
    accent: colors.neonCyan,
  },
  {
    id: 'rights',
    title: 'Your Rights',
    subtitle: 'Consumer & cyber victim laws',
    icon: '⚖️',
    accent: colors.emeraldGreen,
  },
  {
    id: 'responsibilities',
    title: 'Responsibilities',
    subtitle: 'Safe reporting & digital duties',
    icon: '🛡️',
    accent: colors.skyBlue,
  },
  {
    id: 'examples',
    title: 'Scam Examples',
    subtitle: 'OTP, UPI & impersonation cases',
    icon: '🔍',
    accent: colors.warningYellow,
  },
  {
    id: 'quiz',
    title: 'Concept Quiz',
    subtitle: 'Test your scam awareness',
    icon: '🧠',
    accent: colors.electricBlue,
  },
  {
    id: 'reference',
    title: 'Quick Reference',
    subtitle: 'Concise action checklist',
    icon: '📋',
    accent: colors.neonCyan,
  },
];

export default function HomeScreen() {
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return CATEGORY_SHORTCUTS;
    return CATEGORY_SHORTCUTS.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleEmergencyHelp = () => {
    Alert.alert(
      'Emergency Scam Response',
      '1. Call your bank immediately to freeze cards or UPI.\n' +
        '2. Dial the National Cybercrime Helpline (1930) or file at cybercrime.gov.in.\n' +
        '3. Save screenshots, call logs, and transaction IDs as legal evidence.',
      [{ text: 'Understood', style: 'default' }]
    );
  };

  const handleCategoryPress = (category) => {
    Alert.alert(category.title, category.subtitle);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Header */}
        <View style={styles.headerRow}>
          <View style={styles.headerTextWrap}>
            <View style={styles.statusPill}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>CYBER DEFENSE ACTIVE</Text>
            </View>
            <Text style={styles.welcomeTitle}>
              Welcome, {user?.name ? user.name : 'Guardian'}
            </Text>
            <Text style={styles.welcomeSubtitle}>
              Stay Alert. Stay Safe. Stop Scams.
            </Text>
          </View>

          <TouchableOpacity
            onPress={logout}
            style={styles.logoutBtn}
            accessibilityLabel="Sign out"
          >
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View
          style={[
            styles.searchContainer,
            searchFocused && styles.searchFocused,
          ]}
        >
          <Text style={styles.searchIcon}>🔎</Text>
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search legal topics, rights, scam types..."
            placeholderTextColor={colors.textMuted}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            style={styles.searchInput}
            returnKeyType="search"
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Text style={styles.clearText}>Clear</Text>
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Scam Awareness Statistics */}
        <Text style={styles.sectionTitle}>Scam Awareness Snapshot</Text>
        <View style={styles.statsRow}>
          {AWARENESS_STATS.map((stat) => (
            <View key={stat.id} style={styles.statCard}>
              <Text style={[styles.statValue, { color: stat.accent }]}>
                {stat.value}
              </Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Daily Safety Tip */}
        <View style={styles.tipCard}>
          <View style={styles.tipHeader}>
            <Text style={styles.tipBadge}>DAILY SAFETY TIP</Text>
            <Text style={styles.tipIcon}>⚡</Text>
          </View>
          <Text style={styles.tipBody}>
            Never share OTPs, banking PINs, or screen-sharing codes—even with
            callers claiming to be bank staff, police, or government officials.
          </Text>
        </View>

        {/* Category Shortcuts */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Awareness Categories</Text>
          <Text style={styles.sectionCount}>
            {filteredCategories.length} of {CATEGORY_SHORTCUTS.length}
          </Text>
        </View>

        {filteredCategories.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>
              No awareness categories match &quot;{searchQuery}&quot;.
            </Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {filteredCategories.map((item) => (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.85}
                onPress={() => handleCategoryPress(item)}
                style={styles.categoryCard}
              >
                <View
                  style={[
                    styles.categoryIconBox,
                    { borderColor: item.accent },
                  ]}
                >
                  <Text style={styles.categoryIcon}>{item.icon}</Text>
                </View>
                <Text style={styles.categoryTitle}>{item.title}</Text>
                <Text style={styles.categorySubtitle}>{item.subtitle}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Emergency Help Button */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleEmergencyHelp}
          style={styles.emergencyBtn}
        >
          <Text style={styles.emergencyIcon}>🚨</Text>
          <View style={styles.emergencyTextWrap}>
            <Text style={styles.emergencyTitle}>
              Emergency Help — Report a Scam
            </Text>
            <Text style={styles.emergencySubtitle}>
              Immediate legal steps, helpline 1930 & evidence checklist
            </Text>
          </View>
        </TouchableOpacity>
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  headerTextWrap: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  statusPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    borderColor: 'rgba(25, 217, 242, 0.35)',
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: 4,
    marginBottom: spacing.sm,
  },
  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.emeraldGreen,
    marginRight: 6,
  },
  statusText: {
    color: colors.neonCyan,
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1.2,
  },
  welcomeTitle: {
    color: colors.white,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    marginBottom: 2,
  },
  welcomeSubtitle: {
    color: colors.skyBlue,
    fontSize: typography.fontSize.sm,
  },
  logoutBtn: {
    backgroundColor: colors.deepNavy,
    borderWidth: 1,
    borderColor: colors.electricBlue,
    borderRadius: borderRadius.sm,
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.sm,
  },
  logoutText: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  searchFocused: {
    borderColor: colors.neonCyan,
    borderWidth: 1.5,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: spacing.sm,
  },
  searchInput: {
    flex: 1,
    color: colors.white,
    fontSize: typography.fontSize.sm,
    paddingVertical: 13,
  },
  clearText: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
    paddingLeft: spacing.sm,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    color: colors.white,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.sm,
  },
  sectionCount: {
    color: colors.textMuted,
    fontSize: typography.fontSize.xs,
    marginBottom: spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    alignItems: 'center',
    ...shadows.sm,
  },
  statValue: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    marginBottom: 4,
  },
  statLabel: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.xs,
    textAlign: 'center',
  },
  tipCard: {
    backgroundColor: 'rgba(6, 27, 43, 0.9)',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 213, 79, 0.45)',
    padding: spacing.md,
    marginBottom: spacing.lg,
    ...shadows.md,
  },
  tipHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  tipBadge: {
    color: colors.warningYellow,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1.2,
  },
  tipIcon: {
    fontSize: 16,
  },
  tipBody: {
    color: colors.white,
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  categoryCard: {
    width: '48.5%',
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm + 4,
    ...shadows.sm,
  },
  categoryIconBox: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.midnightBlack,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  categoryIcon: {
    fontSize: 20,
  },
  categoryTitle: {
    color: colors.white,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: 4,
  },
  categorySubtitle: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.xs,
    lineHeight: 16,
  },
  emptyCard: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
  },
  emergencyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 100, 124, 0.16)',
    borderRadius: borderRadius.lg,
    borderWidth: 1.5,
    borderColor: colors.dangerRed,
    padding: spacing.md,
    ...shadows.md,
  },
  emergencyIcon: {
    fontSize: 26,
    marginRight: spacing.md,
  },
  emergencyTextWrap: {
    flex: 1,
  },
  emergencyTitle: {
    color: colors.dangerRed,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    marginBottom: 2,
  },
  emergencySubtitle: {
    color: colors.white,
    fontSize: typography.fontSize.xs,
  },
});
