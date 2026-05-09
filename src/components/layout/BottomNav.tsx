import React from 'react';
import { useApp } from '../../context/AppContext';
import { AppScreen } from '../../types';

const HomeIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill={active ? '#6366f1' : 'none'} stroke={active ? '#6366f1' : '#9ca3af'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
    <polyline points="9,22 9,12 15,12 15,22" />
  </svg>
);

const PracticeIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#6366f1' : '#9ca3af'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12,6 12,12 16,14" />
  </svg>
);

const PlannerIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#6366f1' : '#9ca3af'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const LeaderboardIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#6366f1' : '#9ca3af'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" />
  </svg>
);

const ProfileIcon = ({ active }: { active: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#6366f1' : '#9ca3af'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const BottomNav: React.FC = () => {
  const { currentScreen, setCurrentScreen } = useApp();

  const navItems: { id: AppScreen; label: string; render: (active: boolean) => React.ReactNode }[] = [
    { id: 'home', label: 'Home', render: (a) => <HomeIcon active={a} /> },
    { id: 'practice', label: 'Practice', render: (a) => <PracticeIcon active={a} /> },
    { id: 'planner', label: 'Planner', render: (a) => <PlannerIcon active={a} /> },
    { id: 'leaderboard', label: 'Ranks', render: (a) => <LeaderboardIcon active={a} /> },
    { id: 'profile', label: 'Profile', render: (a) => <ProfileIcon active={a} /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 safe-area-bottom"
      style={{ boxShadow: '0 -4px 20px rgba(99,102,241,0.08)' }}>
      <div className="max-w-lg mx-auto">
        <div className="flex items-center justify-around px-2 py-2">
          {navItems.map(({ id, label, render }) => {
            const isActive = currentScreen === id;
            return (
              <button
                key={id}
                onClick={() => setCurrentScreen(id)}
                className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-2xl min-w-[60px] transition-all duration-200 ${
                  isActive ? 'bg-indigo-50' : 'hover:bg-gray-50'
                }`}
                style={{ minHeight: 56 }}
              >
                <div className={`transition-transform duration-200 ${isActive ? 'scale-110' : 'scale-100'}`}>
                  {render(isActive)}
                </div>
                <span className={`text-[10px] font-semibold transition-colors duration-200 ${
                  isActive ? 'text-indigo-600' : 'text-gray-400'
                }`}>
                  {label}
                </span>
                {isActive && (
                  <div className="w-1 h-1 rounded-full bg-indigo-500 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default BottomNav;
