export enum LessonType {
  VIDEO = 'VIDEO',
  TEXT = 'TEXT',
  QUIZ = 'QUIZ'
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Lesson {
  id: string;
  title: string;
  type: LessonType;
  duration: string; // e.g., "10 min"
  content?: string; // HTML/Markdown text
  videoUrl?: string; // YouTube embed ID
  questions?: QuizQuestion[];
  points: number;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  modules: Module[];
  category: string;
  totalPoints: number;
}

export interface UserProgress {
  completedLessonIds: string[];
  courseProgress: Record<string, number>; // courseId -> percentage
  totalPoints: number;
  level: number;
  badges: string[];
}

export interface User {
  name: string;
  email: string;
  role: 'teacher' | 'admin';
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  minPoints: number;
}