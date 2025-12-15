import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { UserProgress, LessonProgress, ResponseTier } from '../types';

interface ProgressContextType {
  progress: UserProgress;
  updateLessonProgress: (lessonId: string, scenarioId: string, responseTier: ResponseTier) => void;
  markLessonComplete: (lessonId: string) => void;
  resetProgress: () => void;
}

const initialProgress: UserProgress = {
  lessonsProgress: {},
  totalLessonsCompleted: 0,
  currentStreak: 0,
  longestStreak: 0,
  totalStars: 0,
  lastActiveDate: undefined,
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

interface ProgressProviderProps {
  children: ReactNode;
}

export function ProgressProvider({ children }: ProgressProviderProps) {
  const [progress, setProgress] = useState<UserProgress>(initialProgress);

  const updateLessonProgress = useCallback(
    (lessonId: string, scenarioId: string, responseTier: ResponseTier) => {
      setProgress((prev) => {
        const existingProgress = prev.lessonsProgress[lessonId] || {
          lessonId,
          completedScenarios: [],
          bestResponses: 0,
          okayResponses: 0,
          notRecommendedResponses: 0,
          isCompleted: false,
        };

        // Don't count if scenario already completed
        if (existingProgress.completedScenarios.includes(scenarioId)) {
          return prev;
        }

        const updatedLessonProgress: LessonProgress = {
          ...existingProgress,
          completedScenarios: [...existingProgress.completedScenarios, scenarioId],
          bestResponses:
            existingProgress.bestResponses + (responseTier === 'best' ? 1 : 0),
          okayResponses:
            existingProgress.okayResponses + (responseTier === 'okay' ? 1 : 0),
          notRecommendedResponses:
            existingProgress.notRecommendedResponses +
            (responseTier === 'not_recommended' ? 1 : 0),
          lastPlayedAt: new Date(),
        };

        // Calculate stars earned (best = 3 stars, okay = 1 star, not recommended = 0)
        const starsEarned = responseTier === 'best' ? 3 : responseTier === 'okay' ? 1 : 0;

        return {
          ...prev,
          lessonsProgress: {
            ...prev.lessonsProgress,
            [lessonId]: updatedLessonProgress,
          },
          totalStars: prev.totalStars + starsEarned,
          lastActiveDate: new Date(),
        };
      });
    },
    []
  );

  const markLessonComplete = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const existingProgress = prev.lessonsProgress[lessonId];
      if (!existingProgress || existingProgress.isCompleted) {
        return prev;
      }

      return {
        ...prev,
        lessonsProgress: {
          ...prev.lessonsProgress,
          [lessonId]: {
            ...existingProgress,
            isCompleted: true,
          },
        },
        totalLessonsCompleted: prev.totalLessonsCompleted + 1,
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(initialProgress);
  }, []);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        updateLessonProgress,
        markLessonComplete,
        resetProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextType {
  const context = useContext(ProgressContext);
  if (context === undefined) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}
