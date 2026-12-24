import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import scamCategories from '../data/scamCategories';

const PROGRESS_STORAGE_KEY = '@scamora_learning_progress';
const QUIZ_STATS_KEY = '@scamora_quiz_stats';

const DEFAULT_PROGRESS = {
  completedTopics: [],
  quizAttempts: 0,
  bestScore: 0,
  lastScore: null,
  totalQuestions: 20,
};

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(DEFAULT_PROGRESS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadProgress() {
      try {
        const [rawProgress, rawQuiz] = await Promise.all([
          AsyncStorage.getItem(PROGRESS_STORAGE_KEY),
          AsyncStorage.getItem(QUIZ_STATS_KEY),
        ]);

        let next = { ...DEFAULT_PROGRESS };
        if (rawProgress) {
          const parsed = JSON.parse(rawProgress);
          if (parsed && typeof parsed === 'object') {
            next = {
              ...next,
              ...parsed,
              completedTopics: Array.isArray(parsed.completedTopics)
                ? parsed.completedTopics
                : [],
            };
          }
        }
        if (rawQuiz && next.quizAttempts === 0) {
          const q = JSON.parse(rawQuiz);
          if (q && typeof q === 'object') {
            next.quizAttempts = q.attempts || 0;
            next.bestScore = q.bestScore || 0;
            next.lastScore = q.lastScore ?? null;
            next.totalQuestions = q.totalQuestions || 20;
          }
        }

        if (isMounted) {
          setProgress(next);
        }
      } catch (_err) {
        // Fallback to default progress
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadProgress();
    return () => {
      isMounted = false;
    };
  }, []);

  async function saveProgress(next) {
    setProgress(next);
    try {
      await AsyncStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
    } catch (_err) {
      // Keep in-memory state if storage write fails
    }
  }

  function isTopicCompleted(categoryId) {
    return progress.completedTopics.includes(categoryId);
  }

  async function toggleTopicCompleted(categoryId) {
    if (!categoryId) return;
    const exists = isTopicCompleted(categoryId);
    const nextTopics = exists
      ? progress.completedTopics.filter((id) => id !== categoryId)
      : [...progress.completedTopics, categoryId];
    await saveProgress({
      ...progress,
      completedTopics: nextTopics,
    });
  }

  async function recordQuizResult({ score, totalQuestions }) {
    const next = {
      ...progress,
      quizAttempts: (progress.quizAttempts || 0) + 1,
      bestScore: Math.max(progress.bestScore || 0, score),
      lastScore: score,
      totalQuestions: totalQuestions || progress.totalQuestions || 20,
    };
    await saveProgress(next);
    try {
      await AsyncStorage.setItem(
        QUIZ_STATS_KEY,
        JSON.stringify({
          attempts: next.quizAttempts,
          bestScore: next.bestScore,
          lastScore: next.lastScore,
          totalQuestions: next.totalQuestions,
          updatedAt: new Date().toISOString(),
        })
      );
    } catch (_err) {
      // Non-blocking
    }
  }

  const totalTopics = scamCategories.length;
  const completedCount = progress.completedTopics.length;
  const topicCompletionPercent =
    totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;
  const bestAccuracyPercent =
    progress.totalQuestions > 0
      ? Math.round((progress.bestScore / progress.totalQuestions) * 100)
      : 0;
  const overallProgressPercent = Math.round(
    topicCompletionPercent * 0.6 + bestAccuracyPercent * 0.4
  );

  return (
    <ProgressContext.Provider
      value={{
        completedTopics: progress.completedTopics,
        completedCount,
        totalTopics,
        quizAttempts: progress.quizAttempts,
        bestScore: progress.bestScore,
        lastScore: progress.lastScore,
        totalQuestions: progress.totalQuestions,
        topicCompletionPercent,
        bestAccuracyPercent,
        overallProgressPercent,
        isLoading,
        isTopicCompleted,
        toggleTopicCompleted,
        recordQuizResult,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return ctx;
}

export default ProgressContext;
