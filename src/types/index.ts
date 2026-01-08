// src/types/index.ts

export interface User {
  id: string;
  name: string;
  username: string;
  isPremium: boolean;
  avatar?: string;
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  moduleCount: number;
  videoCount: number;
  progress: number;
}

export interface Topic {
  id: string;
  title: string;
  subject: string;
  description: string;
  questionCount: number;
  estimatedTime: number;
  status: 'locked' | 'completed' | 'in-progress' | 'new';
  progress?: number;
  icon: string;
  color: string;
}

export interface Question {
  id: string;
  topicId: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  hint?: string;
}

export interface VideoContent {
  id: string;
  title: string;
  duration: string;
  thumbnail: string;
  url: string;
  instructor: string;
  views: number;
  rating: number;
  isPremium: boolean;
  locked: boolean;
}

export interface Tryout {
  id: string;
  title: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'upcoming' | 'ongoing' | 'completed' | 'registered';
  questionCount: number;
  duration: number;
  isOnline: boolean;
}

export interface TryoutResult {
  tryoutId: string;
  score: number;
  rank: number;
  accuracy: number;
  timeSpent: number;
  improvement: number;
  subjectScores: {
    subject: string;
    score: number;
    correctAnswers: number;
    totalQuestions: number;
  }[];
}

export interface LearningProgress {
  dailyGoal: number;
  questionsCompleted: number;
  videosWatched: number;
  streak: number;
  ranking: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  imageUri?: string;
}

export type RootStackParamList = {
  Onboarding: undefined;
  Main: undefined;
  Home: undefined;
  Belajar: undefined;
  Tryout: undefined;
  Progress: undefined;
  Profile: undefined;
  BankSoal: undefined;
  BankSoalContent: { categoryId: string };
  Materi: undefined;
  MateriContent: { subjectId: string };
  MateriContentPlay: { videoId: string };
  LatSoal: undefined;
  LatSoalPlay: { topicId: string; mode: string };
  TryoutContent: { tryoutId: string };
  TryoutPlay: { tryoutId: string };
  ChatAI: undefined;
  VoiceChat: undefined;
};
