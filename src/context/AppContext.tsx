import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AppScreen, UserProfile, ExamType, OnboardingStep } from '../types';

interface AppContextType {
  currentScreen: AppScreen;
  setCurrentScreen: (screen: AppScreen) => void;
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  onboardingStep: OnboardingStep;
  setOnboardingStep: (step: OnboardingStep) => void;
  onboardingData: OnboardingData;
  updateOnboardingData: (data: Partial<OnboardingData>) => void;
  activeQuizId: string | null;
  setActiveQuizId: (id: string | null) => void;
  activeSubjectId: string | null;
  setActiveSubjectId: (id: string | null) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export interface OnboardingData {
  examType: ExamType | null;
  targetScore: number;
  selectedSubjects: string[];
  studyHoursPerDay: number;
  confidenceLevels: Record<string, number>;
  state: string;
  school: string;
  name: string;
  email: string;
}

const defaultOnboardingData: OnboardingData = {
  examType: null,
  targetScore: 280,
  selectedSubjects: [],
  studyHoursPerDay: 3,
  confidenceLevels: {},
  state: '',
  school: '',
  name: '',
  email: '',
};

const mockUser: UserProfile = {
  id: 'me',
  name: 'Adaeze Obioma',
  email: 'adaeze@example.com',
  examType: 'JAMB',
  targetScore: 300,
  selectedSubjects: ['math', 'english', 'physics', 'chemistry'],
  studyHoursPerDay: 3,
  state: 'Delta',
  school: 'Community Secondary School',
  xp: 12650,
  level: 14,
  streak: 21,
  lastActive: new Date(),
  badges: [],
  rank: 6,
  totalQuizzes: 142,
  accuracy: 73,
  joinDate: new Date('2024-01-10'),
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('landing');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState<OnboardingStep>('welcome');
  const [onboardingData, setOnboardingData] = useState<OnboardingData>(defaultOnboardingData);
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [activeSubjectId, setActiveSubjectId] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState(false);

  const updateOnboardingData = (data: Partial<OnboardingData>) => {
    setOnboardingData(prev => ({ ...prev, ...data }));
  };

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const handleSetIsAuthenticated = (val: boolean) => {
    setIsAuthenticated(val);
    if (val) {
      setUser(mockUser);
    } else {
      setUser(null);
    }
  };

  return (
    <AppContext.Provider value={{
      currentScreen,
      setCurrentScreen,
      user,
      setUser,
      isAuthenticated,
      setIsAuthenticated: handleSetIsAuthenticated,
      onboardingStep,
      setOnboardingStep,
      onboardingData,
      updateOnboardingData,
      activeQuizId,
      setActiveQuizId,
      activeSubjectId,
      setActiveSubjectId,
      darkMode,
      toggleDarkMode,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
