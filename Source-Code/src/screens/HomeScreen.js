import React, { useMemo, useState } from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import AnimatedFadeIn from '../components/AnimatedFadeIn';
import ScamCategoryCard from '../components/ScamCategoryCard';
import { useAuth } from '../context/AuthContext';
import { useBookmarks } from '../context/BookmarksContext';
import { useLanguage } from '../context/LanguageContext';
import { useProgress } from '../context/ProgressContext';
import scamCategories from '../data/scamCategories';
import { borderRadius, colors, shadows, spacing, typography } from '../theme/theme';
import { searchCategoriesAndResources } from '../utils/search';

const AWARENESS_STATS = [
  {
    id: 'topics',
    value: String(scamCategories.length),
    label: 'Scam Guides',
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

export default function HomeScreen({ navigation }) {
  const { user, logout } = useAuth();
  const { bookmarks, isBookmarked, toggleBookmark } = useBookmarks();
  const { language, setLanguage, t, availableLanguages } = useLanguage();
  const {
    completedCount,
    totalTopics,
    quizAttempts,
    bestScore,
    totalQuestions,
    topicCompletionPercent,
    bestAccuracyPercent,
    overallProgressPercent,
  } = useProgress();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const dailyTipSaved = isBookmarked('tip-daily-otp');

  const { categories: filteredCategories, resources: matchingResources } =
    useMemo(() => searchCategoriesAndResources(searchQuery), [searchQuery]);

  const handleEmergencyHelp = () => {
    navigation.navigate('Emergency');
  };

  const renderHeader = () => (
    <AnimatedFadeIn>
      {/* Welcome Header */}
      <View style={styles.headerRow}>
        <View style={styles.headerTextWrap}>
          <View style={styles.statusPill}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>{t('cyberDefenseActive')}</Text>
          </View>
          <Text style={styles.welcomeTitle}>
            {t('welcomeUser', {
              name: user?.name ? user.name : t('guardian'),
            })}
          </Text>
          <Text style={styles.welcomeSubtitle}>{t('tagline')}</Text>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Profile')}
            style={styles.profileBtn}
            accessibilityLabel="Open profile"
          >
            <Text style={styles.profileBtnText}>{t('profile')}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={logout}
            style={styles.logoutBtn}
            accessibilityLabel="Sign out"
          >
            <Text style={styles.logoutText}>{t('signOut')}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Language Switcher */}
      <View style={styles.langRow}>
        <Text style={styles.langRowLabel}>{t('languageLabel')}:</Text>
        <View style={styles.langChipsWrap}>
          {availableLanguages.map((lang) => {
            const active = language === lang.code;
            return (
              <TouchableOpacity
                key={lang.code}
                onPress={() => setLanguage(lang.code)}
                style={[styles.langChip, active && styles.langChipActive]}
              >
                <Text
                  style={[
                    styles.langChipText,
                    active && styles.langChipTextActive,
                  ]}
                >
                  {lang.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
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
          placeholder={t('searchPlaceholder')}
          placeholderTextColor={colors.textMuted}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          style={styles.searchInput}
          returnKeyType="search"
        />
        {searchQuery ? (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Text style={styles.clearText}>{t('clear')}</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Matching Educational Resources when searching */}
      {searchQuery.trim().length > 0 && matchingResources.length > 0 ? (
        <View style={styles.searchResourcesBox}>
          <Text style={styles.sectionTitle}>
            {t('matchingResourcesHeading')} ({matchingResources.length})
          </Text>
          {matchingResources.map((res) => (
            <TouchableOpacity
              key={res.id}
              activeOpacity={0.85}
              onPress={() => navigation.navigate(res.route)}
              style={styles.searchResourceCard}
            >
              <Text style={styles.searchResourceIcon}>{res.icon}</Text>
              <View style={styles.rightsShortcutTextWrap}>
                <Text style={styles.searchResourceTitle}>{res.title}</Text>
                <Text style={styles.rightsShortcutSubtitle} numberOfLines={2}>
                  {res.description}
                </Text>
              </View>
              <Text style={styles.rightsChevron}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : null}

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

      {/* Learning Progress Card */}
      <View style={styles.progressCard}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressTitle}>Your Learning Progress</Text>
          <Text style={styles.progressOverall}>
            {overallProgressPercent}% Complete
          </Text>
        </View>

        <View style={styles.progressRow}>
          <View style={styles.progressLabelRow}>
            <Text style={styles.progressMetricLabel}>
              Topics Completed ({completedCount}/{totalTopics})
            </Text>
            <Text style={styles.progressMetricValue}>
              {topicCompletionPercent}%
            </Text>
          </View>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${topicCompletionPercent}%`,
                  backgroundColor: colors.neonCyan,
                },
              ]}
            />
          </View>
        </View>

        <View style={styles.progressRow}>
          <View style={styles.progressLabelRow}>
            <Text style={styles.progressMetricLabel}>
              Best Quiz Score ({bestScore}/{totalQuestions} • {quizAttempts}{' '}
              {quizAttempts === 1 ? 'attempt' : 'attempts'})
            </Text>
            <Text style={[styles.progressMetricValue, { color: colors.emeraldGreen }]}>
              {bestAccuracyPercent}%
            </Text>
          </View>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${bestAccuracyPercent}%`,
                  backgroundColor: colors.emeraldGreen,
                },
              ]}
            />
          </View>
        </View>
      </View>

      {/* Daily Safety Tip */}
      <View style={styles.tipCard}>
        <View style={styles.tipHeader}>
          <Text style={styles.tipBadge}>DAILY SAFETY TIP</Text>
          <TouchableOpacity
            onPress={() =>
              toggleBookmark({
                id: 'tip-daily-otp',
                type: 'tip',
                icon: '⚡',
                title: 'Never Share OTPs, PINs, or Screen-Sharing Codes',
                description:
                  'Never share OTPs, banking PINs, or screen-sharing codes—even with callers claiming to be bank staff, police, or government officials.',
              })
            }
          >
            <Text style={styles.tipSaveText}>
              {dailyTipSaved ? '★ Saved' : '☆ Save Tip'}
            </Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.tipBody}>
          Never share OTPs, banking PINs, or screen-sharing codes—even with
          callers claiming to be bank staff, police, or government officials.
        </Text>
      </View>

      {/* Rights & Responsibilities Shortcut */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => navigation.navigate('Rights')}
        style={styles.rightsShortcut}
      >
        <Text style={styles.rightsShortcutIcon}>⚖️</Text>
        <View style={styles.rightsShortcutTextWrap}>
          <Text style={styles.rightsShortcutTitle}>
            Rights &amp; Responsibilities
          </Text>
          <Text style={styles.rightsShortcutSubtitle}>
            Digital safety rights, privacy habits &amp; scam response steps
          </Text>
        </View>
        <Text style={styles.rightsChevron}>›</Text>
      </TouchableOpacity>

      {/* Interactive Quiz Shortcut */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => navigation.navigate('Quiz')}
        style={styles.quizShortcut}
      >
        <Text style={styles.rightsShortcutIcon}>🧠</Text>
        <View style={styles.rightsShortcutTextWrap}>
          <Text style={styles.quizShortcutTitle}>Scam Awareness Quiz</Text>
          <Text style={styles.rightsShortcutSubtitle}>
            Test your knowledge across 20 real-world scenarios
          </Text>
        </View>
        <Text style={styles.quizChevron}>›</Text>
      </TouchableOpacity>

      {/* Real-Life Examples Shortcut */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => navigation.navigate('ScamExamples')}
        style={styles.examplesShortcut}
      >
        <Text style={styles.rightsShortcutIcon}>🔍</Text>
        <View style={styles.rightsShortcutTextWrap}>
          <Text style={styles.examplesShortcutTitle}>
            Real-Life Scam Examples
          </Text>
          <Text style={styles.rightsShortcutSubtitle}>
            Spot red flags in messages, job offers, links &amp; payment traps
          </Text>
        </View>
        <Text style={styles.examplesChevron}>›</Text>
      </TouchableOpacity>

      {/* Suspicious Message Checker Shortcut */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => navigation.navigate('MessageChecker')}
        style={styles.checkerShortcut}
      >
        <Text style={styles.rightsShortcutIcon}>🛡️</Text>
        <View style={styles.rightsShortcutTextWrap}>
          <Text style={styles.checkerShortcutTitle}>
            Suspicious Message Checker
          </Text>
          <Text style={styles.rightsShortcutSubtitle}>
            Paste SMS, emails, or links for rule-based risk indicators
          </Text>
        </View>
        <Text style={styles.checkerChevron}>›</Text>
      </TouchableOpacity>

      {/* Safety Resources Shortcut */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => navigation.navigate('Resources')}
        style={styles.resourcesShortcut}
      >
        <Text style={styles.rightsShortcutIcon}>📘</Text>
        <View style={styles.rightsShortcutTextWrap}>
          <Text style={styles.resourcesShortcutTitle}>
            Trusted Safety Resources
          </Text>
          <Text style={styles.rightsShortcutSubtitle}>
            Official reporting portals, advisories &amp; quick safety rules
          </Text>
        </View>
        <Text style={styles.resourcesChevron}>›</Text>
      </TouchableOpacity>

      {/* Bookmarks Shortcut */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => navigation.navigate('Bookmarks')}
        style={styles.bookmarksShortcut}
      >
        <Text style={styles.rightsShortcutIcon}>🔖</Text>
        <View style={styles.rightsShortcutTextWrap}>
          <Text style={styles.bookmarksShortcutTitle}>
            Saved Bookmarks ({bookmarks.length})
          </Text>
          <Text style={styles.rightsShortcutSubtitle}>
            Access your bookmarked scam categories, safety tips &amp; guides
          </Text>
        </View>
        <Text style={styles.bookmarksChevron}>›</Text>
      </TouchableOpacity>

      {/* Category List Heading */}
      <View style={styles.sectionHeaderRow}>
        <Text style={styles.sectionTitle}>{t('scamCategoriesHeading')}</Text>
        <Text style={styles.sectionCount}>
          {filteredCategories.length} of {scamCategories.length}
        </Text>
      </View>
    </AnimatedFadeIn>
  );

  const renderFooter = () => (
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
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={filteredCategories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ScamCategoryCard
            category={item}
            onPress={(selected) =>
              navigation.navigate('ScamDetails', { category: selected })
            }
          />
        )}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          matchingResources.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyText}>
                {t('noSearchMatches', { query: searchQuery })}
              </Text>
              {searchQuery ? (
                <TouchableOpacity
                  onPress={() => setSearchQuery('')}
                  style={styles.resetSearchBtn}
                >
                  <Text style={styles.resetSearchText}>{t('clear')}</Text>
                </TouchableOpacity>
              ) : null}
            </View>
          ) : null
        }
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.midnightBlack,
  },
  listContent: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
    maxWidth: 720,
    width: '100%',
    alignSelf: 'center',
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
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
  },
  profileBtn: {
    backgroundColor: 'rgba(0, 201, 139, 0.14)',
    borderWidth: 1,
    borderColor: colors.emeraldGreen,
    borderRadius: borderRadius.sm,
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.sm,
  },
  profileBtnText: {
    color: colors.emeraldGreen,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },
  langRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  langRowLabel: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },
  langChipsWrap: {
    flexDirection: 'row',
    gap: spacing.xs + 2,
  },
  langChip: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 4,
  },
  langChipActive: {
    backgroundColor: colors.neonCyan,
    borderColor: colors.neonCyan,
  },
  langChipText: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: typography.fontWeight.semibold,
  },
  langChipTextActive: {
    color: colors.midnightBlack,
    fontWeight: typography.fontWeight.bold,
  },
  searchResourcesBox: {
    marginBottom: spacing.md,
  },
  searchResourceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.electricBlue,
    padding: spacing.sm + 4,
    marginBottom: spacing.sm,
  },
  searchResourceIcon: {
    fontSize: 20,
    marginRight: spacing.sm + 4,
  },
  searchResourceTitle: {
    color: colors.skyBlue,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
    marginBottom: 2,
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
  progressCard: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.lg,
    ...shadows.sm,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  progressTitle: {
    color: colors.white,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
  },
  progressOverall: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
  progressRow: {
    marginBottom: spacing.sm + 2,
  },
  progressLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  progressMetricLabel: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.xs,
  },
  progressMetricValue: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
  progressTrack: {
    height: 7,
    backgroundColor: colors.midnightBlack,
    borderRadius: borderRadius.pill,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: borderRadius.pill,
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
  tipSaveText: {
    color: colors.warningYellow,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
  tipBody: {
    color: colors.white,
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
  },
  rightsShortcut: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 201, 139, 0.12)',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.emeraldGreen,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  rightsShortcutIcon: {
    fontSize: 22,
    marginRight: spacing.md,
  },
  rightsShortcutTextWrap: {
    flex: 1,
  },
  rightsShortcutTitle: {
    color: colors.emeraldGreen,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    marginBottom: 2,
  },
  rightsShortcutSubtitle: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.xs,
  },
  rightsChevron: {
    color: colors.emeraldGreen,
    fontSize: 24,
    fontWeight: typography.fontWeight.bold,
    paddingLeft: spacing.sm,
  },
  quizShortcut: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(25, 217, 242, 0.10)',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.neonCyan,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  quizShortcutTitle: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    marginBottom: 2,
  },
  quizChevron: {
    color: colors.neonCyan,
    fontSize: 24,
    fontWeight: typography.fontWeight.bold,
    paddingLeft: spacing.sm,
  },
  examplesShortcut: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 213, 79, 0.10)',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.warningYellow,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  examplesShortcutTitle: {
    color: colors.warningYellow,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    marginBottom: 2,
  },
  examplesChevron: {
    color: colors.warningYellow,
    fontSize: 24,
    fontWeight: typography.fontWeight.bold,
    paddingLeft: spacing.sm,
  },
  checkerShortcut: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(8, 123, 194, 0.14)',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.electricBlue,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  checkerShortcutTitle: {
    color: colors.skyBlue,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    marginBottom: 2,
  },
  checkerChevron: {
    color: colors.skyBlue,
    fontSize: 24,
    fontWeight: typography.fontWeight.bold,
    paddingLeft: spacing.sm,
  },
  resourcesShortcut: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(6, 27, 43, 0.9)',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  resourcesShortcutTitle: {
    color: colors.white,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    marginBottom: 2,
  },
  resourcesChevron: {
    color: colors.skyBlue,
    fontSize: 24,
    fontWeight: typography.fontWeight.bold,
    paddingLeft: spacing.sm,
  },
  bookmarksShortcut: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 213, 79, 0.08)',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 213, 79, 0.45)',
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  bookmarksShortcutTitle: {
    color: colors.warningYellow,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    marginBottom: 2,
  },
  bookmarksChevron: {
    color: colors.warningYellow,
    fontSize: 24,
    fontWeight: typography.fontWeight.bold,
    paddingLeft: spacing.sm,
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
    textAlign: 'center',
  },
  resetSearchBtn: {
    marginTop: spacing.sm,
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    borderColor: colors.neonCyan,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
  },
  resetSearchText: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },
  emergencyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 100, 124, 0.16)',
    borderRadius: borderRadius.lg,
    borderWidth: 1.5,
    borderColor: colors.dangerRed,
    padding: spacing.md,
    marginTop: spacing.xs,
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
