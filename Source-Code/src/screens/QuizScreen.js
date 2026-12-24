import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import ScamoraButton from '../components/ScamoraButton';
import quizQuestions from '../data/quizQuestions';
import { borderRadius, colors, shadows, spacing, typography } from '../theme/theme';

const QUIZ_STATS_KEY = '@scamora_quiz_stats';
const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export default function QuizScreen({ navigation }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const totalQuestions = quizQuestions.length;
  const currentQuestion = quizQuestions[currentIndex];
  const hasAnswered = selectedIndex !== null;
  const isLastQuestion = currentIndex === totalQuestions - 1;
  const progressPercent = ((currentIndex + 1) / totalQuestions) * 100;

  const handleSelectOption = (optionIndex) => {
    if (hasAnswered) return;
    setSelectedIndex(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const saveQuizResult = async (finalScore) => {
    try {
      const raw = await AsyncStorage.getItem(QUIZ_STATS_KEY);
      const prev = raw ? JSON.parse(raw) : { attempts: 0, bestScore: 0 };
      const nextStats = {
        attempts: (prev.attempts || 0) + 1,
        bestScore: Math.max(prev.bestScore || 0, finalScore),
        lastScore: finalScore,
        totalQuestions,
        updatedAt: new Date().toISOString(),
      };
      await AsyncStorage.setItem(QUIZ_STATS_KEY, JSON.stringify(nextStats));
    } catch (_err) {
      // Non-blocking stats save
    }
  };

  const handleNext = () => {
    if (!hasAnswered) return;
    if (isLastQuestion) {
      saveQuizResult(score);
      setIsFinished(true);
    } else {
      setCurrentIndex((prev) => prev + 1);
      setSelectedIndex(null);
    }
  };

  const handleRetry = () => {
    setCurrentIndex(0);
    setSelectedIndex(null);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    const percentage = Math.round((score / totalQuestions) * 100);
    const isHigh = percentage >= 80;
    const isMedium = percentage >= 50 && percentage < 80;
    const badgeColor = isHigh
      ? colors.emeraldGreen
      : isMedium
      ? colors.warningYellow
      : colors.dangerRed;
    const rankTitle = isHigh
      ? 'Cyber Guardian'
      : isMedium
      ? 'Alert Defender'
      : 'Keep Practicing';

    return (
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.resultContent}>
          <View style={styles.resultCard}>
            <Text style={styles.resultEyebrow}>QUIZ COMPLETE</Text>
            <Text style={[styles.resultScore, { color: badgeColor }]}>
              {score} / {totalQuestions}
            </Text>
            <Text style={styles.resultPercent}>{percentage}% Accuracy</Text>

            <View style={[styles.rankPill, { borderColor: badgeColor }]}>
              <Text style={[styles.rankText, { color: badgeColor }]}>
                {rankTitle}
              </Text>
            </View>

            <Text style={styles.resultMessage}>
              {isHigh
                ? 'Excellent work! You have strong awareness of digital scams and your legal rights.'
                : isMedium
                ? 'Good foundation! Review the missed scam tactics to sharpen your defense.'
                : 'Review the Scam Categories and Rights & Responsibilities to strengthen your protection.'}
            </Text>
          </View>

          <ScamoraButton
            title="Retry Quiz"
            variant="primary"
            onPress={handleRetry}
            style={styles.retryBtn}
          />

          <ScamoraButton
            title="Back to Dashboard"
            variant="secondary"
            onPress={() => navigation.navigate('Home')}
          />
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Progress Header */}
        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>
            Question {currentIndex + 1} of {totalQuestions}
          </Text>
          <Text style={styles.scoreLabel}>Score: {score}</Text>
        </View>

        <View style={styles.progressTrack}>
          <View
            style={[styles.progressFill, { width: `${progressPercent}%` }]}
          />
        </View>

        {/* Category Badge */}
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>
            {currentQuestion.category.toUpperCase()}
          </Text>
        </View>

        {/* Question Card */}
        <View style={styles.questionCard}>
          <Text style={styles.questionText}>{currentQuestion.question}</Text>
        </View>

        {/* Options */}
        <View style={styles.optionsList}>
          {currentQuestion.options.map((option, index) => {
            const isCorrect = index === currentQuestion.correctIndex;
            const isSelected = index === selectedIndex;

            let borderColor = colors.border;
            let backgroundColor = colors.deepNavy;
            let labelColor = colors.skyBlue;

            if (hasAnswered) {
              if (isCorrect) {
                borderColor = colors.emeraldGreen;
                backgroundColor = 'rgba(0, 201, 139, 0.14)';
                labelColor = colors.emeraldGreen;
              } else if (isSelected) {
                borderColor = colors.dangerRed;
                backgroundColor = 'rgba(255, 100, 124, 0.14)';
                labelColor = colors.dangerRed;
              }
            }

            return (
              <TouchableOpacity
                key={index}
                activeOpacity={hasAnswered ? 1 : 0.85}
                onPress={() => handleSelectOption(index)}
                disabled={hasAnswered}
                style={[
                  styles.optionBtn,
                  { borderColor, backgroundColor },
                ]}
              >
                <View style={[styles.optionBadge, { borderColor: labelColor }]}>
                  <Text style={[styles.optionLabel, { color: labelColor }]}>
                    {OPTION_LABELS[index]}
                  </Text>
                </View>
                <Text style={styles.optionText}>{option}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Explanation after answering */}
        {hasAnswered ? (
          <View
            style={[
              styles.explanationCard,
              {
                borderColor:
                  selectedIndex === currentQuestion.correctIndex
                    ? colors.emeraldGreen
                    : colors.dangerRed,
              },
            ]}
          >
            <Text
              style={[
                styles.explanationTitle,
                {
                  color:
                    selectedIndex === currentQuestion.correctIndex
                      ? colors.emeraldGreen
                      : colors.dangerRed,
                },
              ]}
            >
              {selectedIndex === currentQuestion.correctIndex
                ? 'Correct!'
                : 'Not Quite'}
            </Text>
            <Text style={styles.explanationText}>
              {currentQuestion.explanation}
            </Text>

            <ScamoraButton
              title={isLastQuestion ? 'See Results' : 'Next Question'}
              variant="primary"
              onPress={handleNext}
              style={styles.nextBtn}
            />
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
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs + 2,
  },
  progressLabel: {
    color: colors.skyBlue,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
  },
  scoreLabel: {
    color: colors.emeraldGreen,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
  },
  progressTrack: {
    height: 8,
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.pill,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.neonCyan,
    borderRadius: borderRadius.pill,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    borderColor: 'rgba(25, 217, 242, 0.35)',
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    marginBottom: spacing.md,
  },
  categoryText: {
    color: colors.neonCyan,
    fontSize: 11,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1.1,
  },
  questionCard: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  questionText: {
    color: colors.white,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    lineHeight: 26,
  },
  optionsList: {
    marginBottom: spacing.md,
  },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.md,
    borderWidth: 1.2,
    padding: spacing.md,
    marginBottom: spacing.sm + 2,
  },
  optionBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  optionLabel: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
  },
  optionText: {
    flex: 1,
    color: colors.white,
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
  },
  explanationCard: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.lg,
    borderWidth: 1.2,
    padding: spacing.md,
    ...shadows.sm,
  },
  explanationTitle: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.xs,
  },
  explanationText: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  nextBtn: {
    marginTop: spacing.xs,
  },
  resultContent: {
    flexGrow: 1,
    padding: spacing.md,
    justifyContent: 'center',
  },
  resultCard: {
    backgroundColor: colors.deepNavy,
    borderRadius: borderRadius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    alignItems: 'center',
    marginBottom: spacing.xl,
    ...shadows.md,
  },
  resultEyebrow: {
    color: colors.neonCyan,
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1.4,
    marginBottom: spacing.md,
  },
  resultScore: {
    fontSize: 44,
    fontWeight: typography.fontWeight.bold,
    marginBottom: 4,
  },
  resultPercent: {
    color: colors.skyBlue,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing.md,
  },
  rankPill: {
    borderRadius: borderRadius.pill,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
    marginBottom: spacing.md,
  },
  rankText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 0.8,
  },
  resultMessage: {
    color: colors.textSecondary,
    fontSize: typography.fontSize.sm,
    textAlign: 'center',
    lineHeight: 21,
  },
  retryBtn: {
    marginBottom: spacing.md,
  },
});
