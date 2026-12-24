import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useBookmarks } from '../context/BookmarksContext';
import { borderRadius, colors, shadows, spacing, typography } from '../theme/theme';

export default function ScamCategoryCard({ category, onPress }) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const accentColor = category.warningColor || colors.neonCyan;
  const bookmarkId = `cat-${category.id}`;
  const saved = isBookmarked(bookmarkId);

  const handleToggleBookmark = () => {
    toggleBookmark({
      id: bookmarkId,
      type: 'category',
      categoryId: category.id,
      icon: category.icon,
      title: category.title,
      description: category.description,
    });
  };

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => onPress?.(category)}
      style={styles.card}
    >
      <View style={styles.topRow}>
        <View style={[styles.iconBox, { borderColor: accentColor }]}>
          <Text style={styles.icon}>{category.icon}</Text>
        </View>

        <View style={styles.headerMeta}>
          <Text style={styles.title} numberOfLines={1}>
            {category.title}
          </Text>
          <View
            style={[
              styles.warningPill,
              {
                borderColor: accentColor,
                backgroundColor: 'rgba(5, 9, 13, 0.75)',
              },
            ]}
          >
            <View
              style={[styles.warningDot, { backgroundColor: accentColor }]}
            />
            <Text style={[styles.warningText, { color: accentColor }]}>
              {category.warningLevel} Risk
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={handleToggleBookmark}
          style={styles.bookmarkBtn}
          accessibilityLabel={saved ? 'Remove bookmark' : 'Save bookmark'}
        >
          <Text style={[styles.bookmarkIcon, saved && styles.bookmarkSaved]}>
            {saved ? '★' : '☆'}
          </Text>
        </TouchableOpacity>
        <Text style={styles.chevron}>›</Text>
      </View>

      <Text style={styles.description} numberOfLines={2}>
        {category.description}
      </Text>

      <View style={styles.footerRow}>
        <Text style={styles.footerLink}>Explore legal guidance →</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm + 4,
    ...shadows.sm,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: borderRadius.md,
    backgroundColor: colors.midnightBlack,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  icon: {
    fontSize: 22,
  },
  headerMeta: {
    flex: 1,
  },
  title: {
    color: colors.white,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    marginBottom: 4,
  },
  warningPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  warningDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 5,
  },
  warningText: {
    fontSize: 11,
    fontWeight: typography.fontWeight.semibold,
  },
  chevron: {
    color: colors.skyBlue,
    fontSize: 24,
    fontWeight: typography.fontWeight.bold,
    paddingLeft: spacing.xs,
  },
  bookmarkBtn: {
    padding: 4,
    marginLeft: spacing.xs,
  },
  bookmarkIcon: {
    color: colors.textMuted,
    fontSize: 20,
  },
  bookmarkSaved: {
    color: colors.warningYellow,
  },
  description: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
    marginBottom: spacing.sm,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  footerLink: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },
});
