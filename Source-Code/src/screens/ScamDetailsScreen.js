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
import { useProgress } from '../context/ProgressContext';
import scamCategories from '../data/scamCategories';
import { borderRadius, colors, shadows, spacing, typography } from '../theme/theme';

function SectionCard({ title, accentColor = colors.skyBlue, children }) {
  return (
    <View style={styles.sectionCard}>
      <Text style={[styles.sectionTitle, { color: accentColor }]}>{title}</Text>
      {children}
    </View>
  );
}

function BulletList({ items, bulletColor = colors.neonCyan }) {
  return (
    <View>
      {items.map((item, index) => (
        <View key={index} style={styles.bulletRow}>
          <Text style={[styles.bullet, { color: bulletColor }]}>•</Text>
          <Text style={styles.bulletText}>{item}</Text>
        </View>
      ))}
    </View>
  );
}

export default function ScamDetailsScreen({ route }) {
  const { category: paramCategory, categoryId } = route.params || {};
  const category =
    paramCategory ||
    scamCategories.find((item) => item.id === categoryId) ||
    null;

  if (!category) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyText}>Scam category not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { isTopicCompleted, toggleTopicCompleted } = useProgress();
  const accentColor = category.warningColor || colors.neonCyan;
  const bookmarkId = `cat-${category.id}`;
  const saved = isBookmarked(bookmarkId);
  const completed = isTopicCompleted(category.id);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Header */}
        <View style={styles.heroCard}>
          <View style={[styles.iconBox, { borderColor: accentColor }]}>
            <Text style={styles.icon}>{category.icon}</Text>
          </View>
          <Text style={styles.title}>{category.title}</Text>
          <View style={[styles.badge, { borderColor: accentColor }]}>
            <View style={[styles.badgeDot, { backgroundColor: accentColor }]} />
            <Text style={[styles.badgeText, { color: accentColor }]}>
              {category.warningLevel} Risk Level
            </Text>
          </View>
          <Text style={styles.description}>{category.description}</Text>

          <View style={styles.heroActionsRow}>
            <TouchableOpacity
              onPress={() =>
                toggleBookmark({
                  id: bookmarkId,
                  type: 'category',
                  categoryId: category.id,
                  icon: category.icon,
                  title: category.title,
                  description: category.description,
                })
              }
              style={[styles.bookmarkBtn, saved && styles.bookmarkBtnSaved]}
            >
              <Text
                style={[
                  styles.bookmarkBtnText,
                  saved && styles.bookmarkBtnTextSaved,
                ]}
              >
                {saved ? '★ Bookmarked' : '☆ Bookmark'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => toggleTopicCompleted(category.id)}
              style={[styles.completeBtn, completed && styles.completeBtnDone]}
            >
              <Text
                style={[
                  styles.completeBtnText,
                  completed && styles.completeBtnTextDone,
                ]}
              >
                {completed ? '✓ Completed' : 'Mark Completed'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Meaning */}
        {category.meaning ? (
          <SectionCard title="What It Means" accentColor={colors.neonCyan}>
            <Text style={styles.bodyText}>{category.meaning}</Text>
          </SectionCard>
        ) : null}

        {/* How It Works */}
        {Array.isArray(category.howItWorks) && category.howItWorks.length > 0 ? (
          <SectionCard title="How It Works" accentColor={colors.skyBlue}>
            {category.howItWorks.map((step, index) => (
              <View key={index} style={styles.stepRow}>
                <View style={styles.stepBadge}>
                  <Text style={styles.stepNumber}>{index + 1}</Text>
                </View>
                <Text style={styles.bulletText}>{step}</Text>
              </View>
            ))}
          </SectionCard>
        ) : null}

        {/* Common Warning Signs */}
        {Array.isArray(category.warningSigns) &&
        category.warningSigns.length > 0 ? (
          <SectionCard
            title="Common Warning Signs"
            accentColor={colors.warningYellow}
          >
            <BulletList
              items={category.warningSigns}
              bulletColor={colors.warningYellow}
            />
          </SectionCard>
        ) : null}

        {/* Prevention Methods */}
        {Array.isArray(category.preventionMethods) &&
        category.preventionMethods.length > 0 ? (
          <SectionCard
            title="Prevention Methods"
            accentColor={colors.emeraldGreen}
          >
            <BulletList
              items={category.preventionMethods}
              bulletColor={colors.emeraldGreen}
            />
          </SectionCard>
        ) : null}

        {/* Practical Example */}
        {category.practicalExample ? (
          <View style={styles.exampleCard}>
            <Text style={styles.exampleLabel}>PRACTICAL EXAMPLE</Text>
            <Text style={styles.bodyText}>{category.practicalExample}</Text>
          </View>
        ) : null}

        {/* Legal Tip */}
        {category.legalTip ? (
          <View style={styles.legalCard}>
            <Text style={styles.legalLabel}>LEGAL AWARENESS & RIGHTS</Text>
            <Text style={styles.bodyText}>{category.legalTip}</Text>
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
    padding: spacing.lg,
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
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    marginBottom: spacing.md,
  },
  badgeDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 6,
  },
  badgeText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 0.6,
  },
  description: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
    textAlign: 'center',
  },
  heroActionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  bookmarkBtn: {
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    borderColor: colors.electricBlue,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
  },
  bookmarkBtnSaved: {
    borderColor: colors.warningYellow,
    backgroundColor: 'rgba(255, 213, 79, 0.14)',
  },
  bookmarkBtnText: {
    color: colors.skyBlue,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },
  bookmarkBtnTextSaved: {
    color: colors.warningYellow,
  },
  completeBtn: {
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    borderColor: colors.neonCyan,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
  },
  completeBtnDone: {
    borderColor: colors.emeraldGreen,
    backgroundColor: 'rgba(0, 201, 139, 0.16)',
  },
  completeBtnText: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },
  completeBtnTextDone: {
    color: colors.emeraldGreen,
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
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.sm,
  },
  bodyText: {
    color: colors.white,
    fontSize: typography.fontSize.sm,
    lineHeight: 21,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  stepBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(8, 123, 194, 0.25)',
    borderWidth: 1,
    borderColor: colors.electricBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
    marginTop: 1,
  },
  stepNumber: {
    color: colors.skyBlue,
    fontSize: 11,
    fontWeight: typography.fontWeight.bold,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.xs + 2,
  },
  bullet: {
    fontSize: typography.fontSize.md,
    marginRight: spacing.sm,
    lineHeight: 20,
  },
  bulletText: {
    flex: 1,
    color: colors.white,
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
  },
  exampleCard: {
    backgroundColor: 'rgba(8, 123, 194, 0.14)',
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.electricBlue,
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  exampleLabel: {
    color: colors.skyBlue,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1.2,
    marginBottom: spacing.xs,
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
});
