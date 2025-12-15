// Response tier for lesson choices
export type ResponseTier = 'best' | 'okay' | 'not_recommended';

// A single choice option in a scenario
export interface Choice {
  id: string;
  text: string;
  tier: ResponseTier;
  feedback: string;
}

// A scenario within a lesson
export interface Scenario {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  choices: Choice[];
}

// A complete lesson
export interface Lesson {
  id: string;
  title: string;
  description: string;
  category: LessonCategory;
  scenarios: Scenario[];
  isCompleted: boolean;
  isLocked: boolean;
}

// Categories of social skills lessons
export type LessonCategory =
  | 'conversation'
  | 'making_friends'
  | 'conflict_resolution'
  | 'empathy'
  | 'sharing';

// User's progress on a single lesson
export interface LessonProgress {
  lessonId: string;
  completedScenarios: string[];
  bestResponses: number;
  okayResponses: number;
  notRecommendedResponses: number;
  isCompleted: boolean;
  lastPlayedAt?: Date;
}

// Overall user progress
export interface UserProgress {
  lessonsProgress: Record<string, LessonProgress>;
  totalLessonsCompleted: number;
  currentStreak: number;
  longestStreak: number;
  totalStars: number;
  lastActiveDate?: Date;
}

// Navigation types
export type RootTabParamList = {
  Home: undefined;
  Lessons: undefined;
  Progress: undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  MainTabs: undefined;
  LessonPlayer: { lessonId: string };
};
