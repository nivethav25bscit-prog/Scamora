import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import ScamoraButton from '../components/ScamoraButton';
import ScamoraInput from '../components/ScamoraInput';
import { useAuth } from '../context/AuthContext';
import { useBookmarks } from '../context/BookmarksContext';
import { useLanguage } from '../context/LanguageContext';
import { useProgress } from '../context/ProgressContext';
import { borderRadius, colors, shadows, spacing, typography } from '../theme/theme';
import {
  disableDailyReminder,
  enableDailyReminder,
  getReminderSettings,
} from '../utils/notifications';
import { validateEmail, validateName } from '../utils/validation';

export default function ProfileScreen({ navigation }) {
  const { user, updateProfile, logout } = useAuth();
  const { bookmarks } = useBookmarks();
  const { language, setLanguage, t, availableLanguages } = useLanguage();
  const {
    completedCount,
    totalTopics,
    quizAttempts,
    bestScore,
    lastScore,
    totalQuestions,
    bestAccuracyPercent,
  } = useProgress();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');
  const [reminderEnabled, setReminderEnabled] = useState(false);
  const [reminderStatus, setReminderStatus] = useState('');

  useEffect(() => {
    setName(user?.name || '');
    setEmail(user?.email || '');
  }, [user]);

  useEffect(() => {
    getReminderSettings().then((settings) => {
      setReminderEnabled(settings.enabled);
    });
  }, []);

  const handleToggleReminder = async (nextValue) => {
    setReminderStatus('');
    if (nextValue) {
      const res = await enableDailyReminder({ hour: 9, minute: 0 });
      if (res.success) {
        setReminderEnabled(true);
        setReminderStatus('Daily 9:00 AM scam-awareness reminder enabled.');
      } else {
        setReminderEnabled(false);
        setReminderStatus(res.error || 'Unable to enable reminders.');
      }
    } else {
      await disableDailyReminder();
      setReminderEnabled(false);
      setReminderStatus('Daily reminders turned off.');
    }
  };

  const initials = (user?.name || 'G')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('');

  const bestAccuracy = bestAccuracyPercent;

  const handleSaveProfile = async () => {
    setStatusMessage('');
    const nextErrors = {};
    const nameErr = validateName(name);
    const emailErr = validateEmail(email);
    if (nameErr) nextErrors.name = nameErr;
    if (emailErr) nextErrors.email = emailErr;
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    const result = await updateProfile({ name, email });
    if (result.success) {
      setIsEditing(false);
      setStatusMessage('Profile updated successfully.');
    } else {
      setErrors({ form: result.error });
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initials || 'U'}</Text>
          </View>
          <Text style={styles.userName}>{user?.name || 'Scamora User'}</Text>
          <Text style={styles.userEmail}>{user?.email || 'Not signed in'}</Text>

          <TouchableOpacity
            onPress={() => {
              setIsEditing((prev) => !prev);
              setErrors({});
              setStatusMessage('');
            }}
            style={styles.editToggleBtn}
          >
            <Text style={styles.editToggleText}>
              {isEditing ? 'Cancel Editing' : 'Edit Profile'}
            </Text>
          </TouchableOpacity>
        </View>

        {statusMessage ? (
          <View style={styles.successBox}>
            <Text style={styles.successText}>{statusMessage}</Text>
          </View>
        ) : null}

        {/* Edit Profile Form */}
        {isEditing ? (
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>Edit Profile Details</Text>
            <ScamoraInput
              label="Full Name"
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
              error={errors.name}
            />
            <ScamoraInput
              label="Email Address"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              returnKeyType="done"
              onSubmitEditing={handleSaveProfile}
              error={errors.email}
            />
            {errors.form ? (
              <Text style={styles.formError}>{errors.form}</Text>
            ) : null}
            <ScamoraButton
              title="Save Changes"
              variant="primary"
              onPress={handleSaveProfile}
            />
          </View>
        ) : null}

        {/* Learning Statistics */}
        <Text style={styles.heading}>Learning Statistics</Text>
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: colors.neonCyan }]}>
              {completedCount}/{totalTopics}
            </Text>
            <Text style={styles.statLabel}>Topics Done</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: colors.warningYellow }]}>
              {bookmarks.length}
            </Text>
            <Text style={styles.statLabel}>Bookmarks</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: colors.emeraldGreen }]}>
              {quizAttempts}
            </Text>
            <Text style={styles.statLabel}>Quizzes Taken</Text>
          </View>
        </View>

        {/* Quiz Scores Card */}
        <View style={styles.sectionCard}>
          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>Quiz Performance</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Quiz')}>
              <Text style={styles.linkText}>Take Quiz →</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.scoreRow}>
            <View style={styles.scoreBlock}>
              <Text style={styles.scoreLabel}>Best Score</Text>
              <Text style={styles.scoreValue}>
                {bestScore} / {totalQuestions}
              </Text>
            </View>
            <View style={styles.scoreBlock}>
              <Text style={styles.scoreLabel}>Best Accuracy</Text>
              <Text style={styles.scoreValue}>{bestAccuracy}%</Text>
            </View>
            <View style={styles.scoreBlock}>
              <Text style={styles.scoreLabel}>Last Score</Text>
              <Text style={styles.scoreValue}>
                {lastScore !== null
                  ? `${lastScore} / ${totalQuestions}`
                  : '—'}
              </Text>
            </View>
          </View>
        </View>

        {/* Bookmarked Content Preview */}
        <View style={styles.sectionCard}>
          <View style={styles.rowBetween}>
            <Text style={styles.sectionTitle}>Bookmarked Content</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Bookmarks')}>
              <Text style={styles.linkText}>View All →</Text>
            </TouchableOpacity>
          </View>
          {bookmarks.length === 0 ? (
            <Text style={styles.emptyText}>
              No items bookmarked yet. Save scam categories, safety tips, or
              guides for quick review.
            </Text>
          ) : (
            bookmarks.slice(0, 3).map((item) => (
              <View key={item.id} style={styles.bookmarkRow}>
                <Text style={styles.bookmarkTitle} numberOfLines={1}>
                  {item.icon ? `${item.icon} ` : '🔖 '}
                  {item.title}
                </Text>
                <Text style={styles.bookmarkType}>
                  {(item.type || 'saved').toUpperCase()}
                </Text>
              </View>
            ))
          )}
        </View>

        {/* Language Preference */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>{t('languageLabel')}</Text>
          <Text style={styles.langSub}>{t('selectLanguage')}</Text>
          <View style={styles.langBtnRow}>
            {availableLanguages.map((lang) => {
              const active = language === lang.code;
              return (
                <TouchableOpacity
                  key={lang.code}
                  onPress={() => setLanguage(lang.code)}
                  style={[styles.langBtn, active && styles.langBtnActive]}
                >
                  <Text
                    style={[
                      styles.langBtnText,
                      active && styles.langBtnTextActive,
                    ]}
                  >
                    {lang.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Daily Scam-Awareness Reminders */}
        <View style={styles.sectionCard}>
          <View style={styles.rowBetween}>
            <View style={styles.reminderTextWrap}>
              <Text style={styles.sectionTitle}>Daily Safety Reminders</Text>
              <Text style={styles.langSub}>
                Optional 9:00 AM daily scam-awareness tip (requires permission)
              </Text>
            </View>
            <Switch
              value={reminderEnabled}
              onValueChange={handleToggleReminder}
              trackColor={{
                false: colors.midnightBlack,
                true: colors.emeraldGreen,
              }}
              thumbColor={colors.white}
              accessibilityLabel="Toggle daily scam-awareness reminders"
            />
          </View>
          {reminderStatus ? (
            <Text style={styles.reminderStatusText}>{reminderStatus}</Text>
          ) : null}
        </View>

        {/* Logout */}
        <ScamoraButton
          title={t('logout')}
          variant="secondary"
          onPress={logout}
          style={styles.logoutBtn}
        />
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
    maxWidth: 720,
    width: '100%',
    alignSelf: 'center',
  },
  profileCard: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
    ...shadows.md,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: 'rgba(25, 217, 242, 0.14)',
    borderWidth: 2,
    borderColor: colors.neonCyan,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  avatarText: {
    color: colors.neonCyan,
    fontSize: 28,
    fontWeight: typography.fontWeight.bold,
  },
  userName: {
    color: colors.white,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    marginBottom: 2,
  },
  userEmail: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
    marginBottom: spacing.md,
  },
  editToggleBtn: {
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    borderColor: colors.electricBlue,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
  },
  editToggleText: {
    color: colors.skyBlue,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },
  successBox: {
    backgroundColor: 'rgba(0, 201, 139, 0.14)',
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.emeraldGreen,
    padding: spacing.sm + 2,
    marginBottom: spacing.md,
  },
  successText: {
    color: colors.emeraldGreen,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
    textAlign: 'center',
  },
  formError: {
    color: colors.dangerRed,
    fontSize: typography.fontSize.xs,
    marginBottom: spacing.sm,
  },
  heading: {
    color: colors.white,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.sm,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.md,
    alignItems: 'center',
    ...shadows.sm,
  },
  statValue: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    marginBottom: 2,
  },
  statLabel: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.xs,
  },
  sectionCard: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.sm,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    color: colors.white,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
  },
  linkText: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },
  scoreRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: spacing.xs,
  },
  scoreBlock: {
    flex: 1,
    alignItems: 'center',
  },
  scoreLabel: {
    color: colors.textMuted,
    fontSize: typography.fontSize.xs,
    marginBottom: 4,
  },
  scoreValue: {
    color: colors.emeraldGreen,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
  },
  bookmarkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  bookmarkTitle: {
    flex: 1,
    color: colors.white,
    fontSize: typography.fontSize.sm,
    paddingRight: spacing.sm,
  },
  bookmarkType: {
    color: colors.skyBlue,
    fontSize: 10,
    fontWeight: typography.fontWeight.bold,
  },
  logoutBtn: {
    marginTop: spacing.xs,
  },
  langSub: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.xs,
    marginTop: 2,
    marginBottom: spacing.sm,
  },
  langBtnRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  langBtn: {
    flex: 1,
    backgroundColor: colors.midnightBlack,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: 10,
    alignItems: 'center',
  },
  langBtnActive: {
    backgroundColor: colors.neonCyan,
    borderColor: colors.neonCyan,
  },
  langBtnText: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
  },
  langBtnTextActive: {
    color: colors.midnightBlack,
    fontWeight: typography.fontWeight.bold,
  },
  reminderTextWrap: {
    flex: 1,
    paddingRight: spacing.md,
  },
  reminderStatusText: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.xs,
    marginTop: spacing.xs,
  },
});
