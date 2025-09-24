export interface User {
  id: string;
  email: string;
  displayName: string;
  role: 'student' | 'educator' | 'admin';
  school?: string;
  grade?: string;
  points: number;
  level: number;
  badges: string[];
  createdAt: Date;
  lastActive: Date;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number; // in minutes
  imageUrl?: string;
  lessons: string[]; // lesson IDs
  createdBy: string; // educator ID
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  content: string;
  type: 'text' | 'video' | 'interactive' | 'quiz';
  order: number;
  points: number;
  estimatedTime: number;
  resources?: Resource[];
  quiz?: Quiz;
  isCompleted?: boolean;
}

export interface Quiz {
  id: string;
  lessonId: string;
  title: string;
  questions: Question[];
  passingScore: number;
  maxAttempts: number;
  timeLimit?: number; // in minutes
}

export interface Question {
  id: string;
  question: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer';
  options?: string[];
  correctAnswer: string | number;
  explanation?: string;
  points: number;
}

export interface UserProgress {
  id: string;
  userId: string;
  courseId: string;
  lessonId: string;
  completed: boolean;
  score?: number;
  attempts: number;
  timeSpent: number; // in minutes
  completedAt?: Date;
  lastAccessedAt: Date;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  iconUrl: string;
  type: 'badge' | 'certificate';
  criteria: string;
  points: number;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface UserAchievement {
  id: string;
  userId: string;
  achievementId: string;
  earnedAt: Date;
  criteria?: string;
}

export interface Leaderboard {
  id: string;
  userId: string;
  displayName: string;
  points: number;
  level: number;
  badges: number;
  school?: string;
  grade?: string;
  rank?: number;
}

export interface Resource {
  id: string;
  title: string;
  type: 'link' | 'document' | 'video' | 'image';
  url: string;
  description?: string;
}

export interface School {
  id: string;
  name: string;
  address: string;
  city: string;
  country: string;
  adminEmail: string;
  isVerified: boolean;
  createdAt: Date;
}

export interface Classroom {
  id: string;
  name: string;
  schoolId: string;
  educatorId: string;
  grade: string;
  subject: string;
  students: string[]; // user IDs
  courses: string[]; // course IDs
  isActive: boolean;
  createdAt: Date;
}