import React, { useMemo, useState } from 'react';
import {
  FlatList,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import AnimatedFadeIn from '../components/AnimatedFadeIn';
import { useBookmarks } from '../context/BookmarksContext';
import { borderRadius, colors, shadows, spacing, typography } from '../theme/theme';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'category', label: 'Categories' },
  { id: 'tip', label: 'Safety Tips' },
  { id: 'article', label: 'Articles' },
];

export default function BookmarksScreen({ navigation }) {
  const { bookmarks, removeBookmark, clearBookmarks } = useBookmarks();
  const [filter, setFilter] = useState('all');

  const filteredBookmarks = useMemo(() => {
    if (filter === 'all') return bookmarks;
    return bookmarks.filter((item) => item.type === filter);
  }, [bookmarks, filter]);

  const handleOpenItem = (item) => {
    if (item.type === 'category' && item.categoryId) {
      navigation.navigate('ScamDetails', { categoryId: item.categoryId });
    } else if (item.route) {
      navigation.navigate(item.route);
    }
  };

  const getTypeBadge = (type) => {
    switch (type) {
      case 'category':
        return { label: 'SCAM CATEGORY', color: colors.neonCyan };
      case 'tip':
        return { label: 'SAFETY TIP', color: colors.warningYellow };
      case 'article':
      default:
        return { label: 'ARTICLE', color: colors.emeraldGreen };
    }
  };

  const renderItem = ({ item }) => {
    const badge = getTypeBadge(item.type);
    const canNavigate =
      (item.type === 'category' && item.categoryId) || Boolean(item.route);

    return (
      <TouchableOpacity
        activeOpacity={canNavigate ? 0.85 : 1}
        onPress={() => handleOpenItem(item)}
        style={styles.card}
      >
        <View style={styles.cardTop}>
          <View style={[styles.typePill, { borderColor: badge.color }]}>
            <Text style={[styles.typeText, { color: badge.color }]}>
              {badge.label}
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => removeBookmark(item.id)}
            style={styles.removeBtn}
          >
            <Text style={styles.removeText}>Remove</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.cardTitle}>
          {item.icon ? `${item.icon} ` : ''}
          {item.title}
        </Text>

        {item.description ? (
          <Text style={styles.cardDesc} numberOfLines={3}>
            {item.description}
          </Text>
        ) : null}

        {canNavigate ? (
          <Text style={styles.openHint}>Tap to view →</Text>
        ) : null}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.eyebrow}>SAVED LIBRARY</Text>
            <Text style={styles.title}>Your Bookmarks</Text>
          </View>
          {bookmarks.length > 0 ? (
            <TouchableOpacity onPress={clearBookmarks} style={styles.clearBtn}>
              <Text style={styles.clearText}>Clear All</Text>
            </TouchableOpacity>
          ) : null}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.id;
            return (
              <TouchableOpacity
                key={opt.id}
                onPress={() => setFilter(opt.id)}
                style={[styles.filterChip, active && styles.filterChipActive]}
              >
                <Text
                  style={[styles.filterText, active && styles.filterTextActive]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <FlatList
          data={filteredBookmarks}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <AnimatedFadeIn style={styles.emptyCard}>
              <Text style={styles.emptyIcon}>🔖</Text>
              <Text style={styles.emptyTitle}>No Saved Bookmarks Yet</Text>
              <Text style={styles.emptySubtitle}>
                Tap the bookmark icon on any scam category, safety tip, or
                educational guide to save it here for quick offline access.
              </Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('Home')}
                style={styles.exploreBtn}
              >
                <Text style={styles.exploreBtnText}>Explore Dashboard</Text>
              </TouchableOpacity>
            </AnimatedFadeIn>
          }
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
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  eyebrow: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1.3,
    marginBottom: 2,
  },
  title: {
    color: colors.white,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
  },
  clearBtn: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.dangerRed,
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: 6,
  },
  clearText: {
    color: colors.dangerRed,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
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
  listContent: {
    paddingBottom: spacing.xl,
    flexGrow: 1,
  },
  card: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.sm + 4,
    ...shadows.sm,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  typePill: {
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 2,
  },
  typeText: {
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 0.8,
  },
  removeBtn: {
    paddingVertical: 2,
    paddingHorizontal: spacing.xs,
  },
  removeText: {
    color: colors.dangerRed,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },
  cardTitle: {
    color: colors.white,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    marginBottom: 4,
  },
  cardDesc: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
    marginBottom: spacing.xs,
  },
  openHint: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
    marginTop: 4,
  },
  emptyCard: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  emptyIcon: {
    fontSize: 36,
    marginBottom: spacing.sm,
  },
  emptyTitle: {
    color: colors.white,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.xs,
  },
  emptySubtitle: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  exploreBtn: {
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    borderColor: colors.neonCyan,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
  },
  exploreBtnText: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
});
