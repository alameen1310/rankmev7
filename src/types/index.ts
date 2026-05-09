export type ExamType = 'JAMB' | 'WAEC' | 'Post-UTME' | 'NECO' | 'GCE';

export interface Subject {
  id: string;
  name: string;
  icon: string;
  color: string;
  bgColor: string;
  topics: Topic[];
}

export interface Topic {
  id: string;
  name: string;
  subjectId: string;
  mastery: number; // 0-100
  totalQuestions: number;
  attempted: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  examType: ExamType;
  targetScore: number;
  selectedSubjects: string[];
  studyHoursPerDay: number;
  state: string;
  school: string;
  xp: number;
  level: number;
  streak: number;
  lastActive: Date;
  badges: Badge[];
  rank: number;
  totalQuizzes: number;
  accuracy: number;
  joinDate: Date;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  earned: boolean;
  earnedDate?: Date;
}

export interface QuizQuestion {
  id: string;
  subjectId: string;
  topicId: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  year?: number;
  source?: string;
}

export interface QuizSession {
  id: string;
  subjectId: string;
  topicId?: string;
  mode: 'practice' | 'exam' | 'speed' | 'weakness';
  questions: QuizQuestion[];
  answers: (number | null)[];
  startTime: Date;
  endTime?: Date;
  score?: number;
  timeLimit?: number;
}

export interface StudyPlan {
  id: string;
  userId: string;
  week: number;
  days: StudyDay[];
}

export interface StudyDay {
  date: string;
  tasks: StudyTask[];
  completed: boolean;
}

export interface StudyTask {
  id: string;
  type: 'quiz' | 'revision' | 'mock' | 'rest';
  subjectId?: string;
  topicId?: string;
  duration: number; // minutes
  completed: boolean;
  title: string;
  description: string;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  school: string;
  state: string;
  xp: number;
  accuracy: number;
  streak: number;
  avatar?: string;
  change: number; // rank change
}

export interface Analytics {
  subjectScores: { subject: string; score: number; color: string }[];
  weeklyActivity: { day: string; minutes: number; questions: number }[];
  topicMastery: { topic: string; subject: string; mastery: number }[];
  scoreHistory: { date: string; score: number }[];
  readiness: number;
  predictedScore: number;
  totalStudyTime: number;
  questionsAnswered: number;
  accuracy: number;
  streakDays: number;
}

export type AppScreen = 
  | 'landing'
  | 'auth-login'
  | 'auth-signup'
  | 'onboarding'
  | 'home'
  | 'practice'
  | 'quiz'
  | 'planner'
  | 'leaderboard'
  | 'profile'
  | 'analytics'
  | 'ai-coach';

export type OnboardingStep = 
  | 'welcome'
  | 'exam-type'
  | 'target-score'
  | 'subjects'
  | 'study-hours'
  | 'confidence'
  | 'diagnostic'
  | 'complete';
