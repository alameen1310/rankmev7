import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BADGES, ANALYTICS_DATA } from '../data/mockData';
import ProgressRing from '../components/ui/ProgressRing';

const ProfileScreen: React.FC = () => {
  const { user, setCurrentScreen, setIsAuthenticated } = useApp();
  const [activeTab, setActiveTab] = useState<'stats' | 'badges' | 'settings'>('stats');

  const xpProgress = ((user?.xp ?? 0) % 1000) / 10;

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentScreen('landing');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20">
      {/* Profile Header */}
      <div className="gradient-hero px-6 pt-12 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 80% 30%, #818cf8 0%, transparent 50%)' }} />
        <div className="flex justify-between items-start relative z-10">
          <h1 className="text-xl font-black text-white">My Profile</h1>
          <button
            onClick={() => setActiveTab('settings')}
            className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
            </svg>
          </button>
        </div>

        {/* Avatar and info */}
        <div className="flex items-center gap-4 mt-4 relative z-10">
          <div className="w-20 h-20 rounded-3xl bg-indigo-400 flex items-center justify-center text-white font-black text-3xl border-4 border-white/30">
            {user?.name?.[0] ?? 'A'}
          </div>
          <div>
            <h2 className="text-white font-black text-xl">{user?.name}</h2>
            <p className="text-indigo-300 text-sm">{user?.school}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="bg-amber-400/20 text-amber-300 text-xs font-bold px-2 py-0.5 rounded-full">
                Level {user?.level}
              </span>
              <span className="bg-white/10 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {user?.examType}
              </span>
              <span className="bg-white/10 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                📍 {user?.state}
              </span>
            </div>
          </div>
        </div>

        {/* XP bar */}
        <div className="mt-4 relative z-10">
          <div className="flex justify-between text-xs text-indigo-300 mb-1">
            <span>{user?.xp?.toLocaleString()} XP</span>
            <span>{1000 - ((user?.xp ?? 0) % 1000)} XP to Level {(user?.level ?? 14) + 1}</span>
          </div>
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full rounded-full" style={{ width: `${xpProgress}%`, background: 'linear-gradient(90deg, #fbbf24, #f59e0b)' }} />
          </div>
        </div>
      </div>

      {/* Stats cards overlay */}
      <div className="flex gap-3 px-4 -mt-10 mb-4 relative z-10">
        {[
          { label: 'Rank', value: `#${user?.rank}`, icon: '🏆' },
          { label: 'Streak', value: `${user?.streak}🔥`, icon: '' },
          { label: 'Accuracy', value: `${user?.accuracy}%`, icon: '🎯' },
          { label: 'Quizzes', value: user?.totalQuizzes ?? 0, icon: '' },
        ].map((stat, i) => (
          <div key={i} className="flex-1 bg-white rounded-2xl p-2.5 card-shadow text-center">
            <p className="font-black text-gray-900 text-sm">{stat.value}</p>
            <p className="text-gray-400 text-xs">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="bg-white mx-4 rounded-2xl p-1 flex mb-4 card-shadow">
        {(['stats', 'badges', 'settings'] as const).map(tab => (
          <button key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 rounded-xl text-xs font-bold capitalize transition-all ${
              activeTab === tab ? 'gradient-primary text-white shadow-sm' : 'text-gray-500'
            }`}>
            {tab === 'stats' ? '📊 Stats' : tab === 'badges' ? '🏅 Badges' : '⚙️ Settings'}
          </button>
        ))}
      </div>

      <div className="px-4 flex flex-col gap-4">
        {activeTab === 'stats' && (
          <>
            {/* Readiness */}
            <div className="bg-white rounded-2xl p-5 card-shadow">
              <h3 className="font-black text-gray-900 mb-4">Exam Readiness</h3>
              <div className="flex items-center gap-6">
                <ProgressRing value={ANALYTICS_DATA.readiness} size={80} strokeWidth={8} color="#6366f1" bgColor="#e0e7ff" />
                <div>
                  <p className="text-2xl font-black text-gray-900">
                    {ANALYTICS_DATA.predictedScore}<span className="text-sm text-gray-400">/400</span>
                  </p>
                  <p className="text-xs text-gray-400">Predicted JAMB score</p>
                  <p className="text-xs text-emerald-600 font-semibold mt-1">↑ +18 pts this month</p>
                </div>
              </div>
            </div>

            {/* Detailed stats */}
            <div className="bg-white rounded-2xl p-4 card-shadow">
              <h3 className="font-black text-gray-900 mb-3">Performance Details</h3>
              <div className="flex flex-col gap-3">
                {[
                  { label: 'Total Study Time', value: '30h 47m', icon: '⏱️', color: '#6366f1' },
                  { label: 'Questions Answered', value: '1,243', icon: '❓', color: '#10b981' },
                  { label: 'Correct Answers', value: '908', icon: '✅', color: '#10b981' },
                  { label: 'Overall Accuracy', value: `${user?.accuracy}%`, icon: '🎯', color: '#f59e0b' },
                  { label: 'Current Streak', value: `${user?.streak} days`, icon: '🔥', color: '#ef4444' },
                  { label: 'Member Since', value: 'Jan 10, 2024', icon: '📅', color: '#8b5cf6' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{item.icon}</span>
                      <span className="text-sm text-gray-600">{item.label}</span>
                    </div>
                    <span className="font-bold text-gray-900 text-sm">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Subject breakdown */}
            <div className="bg-white rounded-2xl p-4 card-shadow">
              <h3 className="font-black text-gray-900 mb-3">Subject Performance</h3>
              {ANALYTICS_DATA.subjectScores.map((s, i) => (
                <div key={i} className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600 font-medium">{s.subject}</span>
                    <span className="font-bold" style={{ color: s.color }}>{s.score}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${s.score}%`, background: s.color }} />
                  </div>
                </div>
              ))}
            </div>

            <button onClick={() => setCurrentScreen('analytics')}
              className="w-full py-3 rounded-2xl bg-indigo-600 text-white font-bold text-sm">
              View Full Analytics →
            </button>
          </>
        )}

        {activeTab === 'badges' && (
          <>
            <div className="bg-white rounded-2xl p-4 card-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-black text-gray-900">Achievements</h3>
                <span className="text-xs text-gray-500 font-semibold">
                  {BADGES.filter(b => b.earned).length}/{BADGES.length} earned
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {BADGES.map(badge => (
                  <div key={badge.id}
                    className={`p-4 rounded-2xl ${badge.earned ? 'bg-white border-2 border-indigo-100' : 'bg-gray-50 border-2 border-gray-100'}`}>
                    <div className={`text-3xl mb-2 ${!badge.earned ? 'grayscale opacity-40' : ''}`}>
                      {badge.icon}
                    </div>
                    <p className={`font-bold text-sm ${badge.earned ? 'text-gray-900' : 'text-gray-400'}`}>
                      {badge.name}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{badge.description}</p>
                    {badge.earned && badge.earnedDate && (
                      <p className="text-xs text-indigo-500 font-semibold mt-1">
                        ✓ {badge.earnedDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}
                      </p>
                    )}
                    {!badge.earned && (
                      <p className="text-xs text-gray-300 font-semibold mt-1">🔒 Locked</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'settings' && (
          <>
            <div className="bg-white rounded-2xl card-shadow overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-50">
                <h3 className="font-black text-gray-900">Account</h3>
              </div>
              {[
                { icon: '👤', label: 'Edit Profile', action: () => {} },
                { icon: '🎯', label: 'Change Exam Goal', action: () => {} },
                { icon: '📚', label: 'Manage Subjects', action: () => {} },
                { icon: '🔔', label: 'Notifications', action: () => {} },
              ].map((item, i) => (
                <button key={i} onClick={item.action}
                  className="w-full flex items-center gap-3 px-4 py-3.5 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
                  <span className="text-xl w-8">{item.icon}</span>
                  <span className="font-semibold text-gray-700 flex-1 text-left text-sm">{item.label}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="2">
                    <polyline points="9,18 15,12 9,6" />
                  </svg>
                </button>
              ))}
            </div>

            <div className="bg-white rounded-2xl card-shadow overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-50">
                <h3 className="font-black text-gray-900">Subscription</h3>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-bold text-gray-900">Free Plan</p>
                    <p className="text-xs text-gray-400">Limited features</p>
                  </div>
                  <span className="bg-gray-100 text-gray-600 text-xs font-bold px-3 py-1 rounded-full">Free</span>
                </div>
                <button className="w-full py-3 rounded-2xl font-bold text-white text-sm"
                  style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}>
                  ⚡ Upgrade to Premium
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl card-shadow overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-50">
                <h3 className="font-black text-gray-900">Preferences</h3>
              </div>
              {[
                { icon: '🌙', label: 'Dark Mode' },
                { icon: '🔔', label: 'Study Reminders' },
                { icon: '📊', label: 'Weekly Report' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 px-4 py-3.5 border-b border-gray-50 last:border-0">
                  <span className="text-xl w-8">{item.icon}</span>
                  <span className="font-semibold text-gray-700 flex-1 text-sm">{item.label}</span>
                  <div className="w-10 h-5 rounded-full bg-indigo-200 relative cursor-pointer">
                    <div className="w-4 h-4 rounded-full bg-indigo-600 absolute top-0.5 right-0.5 shadow-sm" />
                  </div>
                </div>
              ))}
            </div>

            <button onClick={handleLogout}
              className="w-full py-3 rounded-2xl border-2 border-red-200 text-red-600 font-bold text-sm">
              Sign Out
            </button>

            <p className="text-center text-gray-300 text-xs pb-2">RankMe v1.0.0 · Built for Nigerian Students</p>
          </>
        )}
      </div>
    </div>
  );
};

export default ProfileScreen;
