import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import BottomNav from './components/layout/BottomNav';

// Screens
import LandingScreen from './screens/LandingScreen';
import AuthScreen from './screens/AuthScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import PracticeScreen from './screens/PracticeScreen';
import QuizScreen from './screens/QuizScreen';
import PlannerScreen from './screens/PlannerScreen';
import LeaderboardScreen from './screens/LeaderboardScreen';
import ProfileScreen from './screens/ProfileScreen';
import AnalyticsScreen from './screens/AnalyticsScreen';
import AICoachScreen from './screens/AICoachScreen';

const SCREENS_WITH_NAV = ['home', 'practice', 'planner', 'leaderboard', 'profile', 'analytics'];
const SCREENS_WITHOUT_BACK = ['landing', 'auth-login', 'auth-signup', 'onboarding', 'quiz', 'ai-coach'];

const AppContent: React.FC = () => {
  const { currentScreen, isAuthenticated } = useApp();

  const showNav = SCREENS_WITH_NAV.includes(currentScreen) && isAuthenticated;

  const renderScreen = () => {
    switch (currentScreen) {
      case 'landing':
        return <LandingScreen />;
      case 'auth-login':
      case 'auth-signup':
        return <AuthScreen />;
      case 'onboarding':
        return <OnboardingScreen />;
      case 'home':
        return <HomeScreen />;
      case 'practice':
        return <PracticeScreen />;
      case 'quiz':
        return <QuizScreen />;
      case 'planner':
        return <PlannerScreen />;
      case 'leaderboard':
        return <LeaderboardScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'analytics':
        return <AnalyticsScreen />;
      case 'ai-coach':
        return <AICoachScreen />;
      default:
        return <LandingScreen />;
    }
  };

  return (
    <div className="min-h-screen max-w-lg mx-auto relative bg-gray-50">
      <div className="min-h-screen overflow-y-auto">
        {renderScreen()}
      </div>
      {showNav && <BottomNav />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
