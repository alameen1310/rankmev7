import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SUBJECTS, ANALYTICS_DATA, STUDY_PLAN_TASKS } from '../data/mockData';
import ProgressRing from '../components/ui/ProgressRing';

const HomeScreen: React.FC = () => {
  const { user, setCurrentScreen, setActiveSubjectId } = useApp();
  const [greeting] = useState(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  });

  const todayTasks = STUDY_PLAN_TASKS.slice(0, 4);
  const completedTasks = todayTasks.filter(t => t.completed).length;
  const todayProgress = (completedTasks / todayTasks.length) * 100;

  const recommendedSubjects = SUBJECTS.filter(s =>
    user?.selectedSubjects.includes(s.id)
  ).slice(0, 3);

  const weakTopics = SUBJECTS.flatMap(s => s.topics)
    .filter(t => t.mastery < 50)
    .sort((a, b) => a.mastery - b.mastery)
    .slice(0, 3);

  const xpToNextLevel = 1000 - (user?.xp ?? 0) % 1000;
  const xpProgress = ((user?.xp ?? 0) % 1000) / 10;

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="gradient-hero px-6 pt-12 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, #818cf8 0%, transparent 50%)' }} />

        <div className="flex items-center justify-between mb-5 relative z-10">
          <div>
            <p className="text-indigo-300 text-sm font-medium">{greeting} 👋</p>
            <h1 className="text-white font-black text-xl">{user?.name?.split(' ')[0] ?? 'Student'}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentScreen('ai-coach')}
              className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center"
            >
              <span className="text-lg">🤖</span>
            </button>
            <button onClick={() => setCurrentScreen('profile')}>
              <div className="w-10 h-10 rounded-full bg-indigo-400 flex items-center justify-center text-white font-bold text-sm border-2 border-white/30">
                {user?.name?.[0] ?? 'A'}
              </div>
            </button>
          </div>
        </div>

        {/* Streak + XP Bar */}
        <div className="flex items-center gap-3 mb-4 relative z-10">
          <div className="flex items-center gap-1.5 bg-white/15 rounded-full px-3 py-1.5">
            <span className="text-amber-400 text-sm">🔥</span>
            <span className="text-white font-bold text-sm">{user?.streak ?? 0} day streak</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white/15 rounded-full px-3 py-1.5">
            <span className="text-yellow-300 text-sm">⚡</span>
            <span className="text-white font-bold text-sm">{user?.xp?.toLocaleString()} XP</span>
          </div>
          <div className="flex items-center gap-1.5 bg-white/15 rounded-full px-3 py-1.5">
            <span className="text-white font-bold text-sm">Rank #{user?.rank}</span>
          </div>
        </div>

        {/* XP Progress */}
        <div className="relative z-10">
          <div className="flex justify-between text-xs text-indigo-300 mb-1">
            <span>Level {user?.level}</span>
            <span>{xpToNextLevel} XP to Level {(user?.level ?? 14) + 1}</span>
          </div>
          <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${xpProgress}%`, background: 'linear-gradient(90deg, #fbbf24, #f59e0b)' }}
            />
          </div>
        </div>
      </div>

      {/* Cards area - pulls up over hero */}
      <div className="flex flex-col gap-4 px-4 -mt-8 relative z-10">

        {/* Today's Goal Card */}
        <div className="bg-white rounded-3xl p-5 card-shadow">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-black text-gray-900">Today's Goals</h2>
              <p className="text-gray-400 text-xs">{completedTasks}/{todayTasks.length} tasks done</p>
            </div>
            <ProgressRing
              value={todayProgress}
              size={60}
              strokeWidth={6}
              color="#6366f1"
              bgColor="#e0e7ff"
            />
          </div>

          <div className="flex flex-col gap-2">
            {todayTasks.map(task => {
              const subject = SUBJECTS.find(s => s.id === task.subjectId);
              return (
                <div key={task.id} className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                  task.completed ? 'bg-gray-50 opacity-70' : 'bg-indigo-50'
                }`}>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    task.completed ? 'border-emerald-500 bg-emerald-500' : 'border-indigo-300'
                  }`}>
                    {task.completed && (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                        <polyline points="20,6 9,17 4,12" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold truncate ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                      {task.title}
                    </p>
                    <p className="text-xs text-gray-400">{task.duration} min • {subject?.name || task.type}</p>
                  </div>
                  <span className="text-lg">{subject?.icon || (task.type === 'mock' ? '📝' : '📖')}</span>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => setCurrentScreen('planner')}
            className="w-full mt-3 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold"
          >
            View Full Planner →
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Questions', value: user?.totalQuizzes ? user.totalQuizzes * 8 : 1243, icon: '❓', color: '#6366f1', bg: '#eef2ff' },
            { label: 'Accuracy', value: `${user?.accuracy}%`, icon: '🎯', color: '#10b981', bg: '#ecfdf5' },
            { label: 'Study Time', value: '30.8h', icon: '⏱️', color: '#f59e0b', bg: '#fffbeb' },
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-3 card-shadow text-center">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center mx-auto mb-2"
                style={{ background: stat.bg }}>
                <span className="text-base">{stat.icon}</span>
              </div>
              <p className="font-black text-gray-900 text-base">{stat.value}</p>
              <p className="text-xs text-gray-400 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* JAMB Readiness */}
        <div className="bg-white rounded-3xl p-5 card-shadow">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-black text-gray-900">{user?.examType ?? 'JAMB'} Readiness</h2>
              <p className="text-gray-400 text-xs">Based on your performance</p>
            </div>
            <button onClick={() => setCurrentScreen('analytics')} className="text-indigo-600 text-xs font-semibold">
              Full Report →
            </button>
          </div>

          <div className="flex items-center gap-4">
            <ProgressRing
              value={ANALYTICS_DATA.readiness}
              size={80}
              strokeWidth={8}
              color="#6366f1"
              bgColor="#e0e7ff"
            />
            <div className="flex-1">
              <div className="text-2xl font-black text-gray-900 mb-0.5">
                {ANALYTICS_DATA.predictedScore}<span className="text-base text-gray-400">/400</span>
              </div>
              <p className="text-gray-500 text-xs mb-2">Predicted JAMB Score</p>
              <div className="flex items-center gap-1">
                <span className="text-emerald-500 text-xs">↑</span>
                <span className="text-emerald-600 text-xs font-semibold">+12 pts since last week</span>
              </div>
            </div>
          </div>

          {/* Subject scores */}
          <div className="flex flex-col gap-2 mt-4">
            {ANALYTICS_DATA.subjectScores.slice(0, 3).map((s, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xs text-gray-500 w-16 truncate">{s.subject}</span>
                <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${s.score}%`, background: s.color, transition: 'width 0.8s ease' }}
                  />
                </div>
                <span className="text-xs font-bold text-gray-700 w-8 text-right">{s.score}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Practice */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-black text-gray-900">Quick Practice</h2>
            <button onClick={() => setCurrentScreen('practice')} className="text-indigo-600 text-xs font-semibold">See all →</button>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            {recommendedSubjects.map(subject => (
              <button
                key={subject.id}
                onClick={() => { setActiveSubjectId(subject.id); setCurrentScreen('practice'); }}
                className="flex-shrink-0 bg-white rounded-2xl p-4 card-shadow w-36 text-left active:scale-95 transition-transform"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-2 text-2xl"
                  style={{ background: subject.bgColor }}>
                  {subject.icon}
                </div>
                <p className="font-bold text-gray-900 text-sm">{subject.name}</p>
                <div className="flex items-center gap-1 mt-1">
                  <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{
                      width: `${subject.topics.reduce((a, t) => a + t.mastery, 0) / subject.topics.length}%`,
                      background: subject.color
                    }} />
                  </div>
                  <span className="text-xs text-gray-500">
                    {Math.round(subject.topics.reduce((a, t) => a + t.mastery, 0) / subject.topics.length)}%
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Weak Topics */}
        <div className="bg-white rounded-3xl p-5 card-shadow">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-black text-gray-900">Needs Attention 🔴</h2>
              <p className="text-gray-400 text-xs">Topics with lowest mastery</p>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {weakTopics.map(topic => {
              const subject = SUBJECTS.find(s => s.id === topic.subjectId);
              return (
                <button
                  key={topic.id}
                  onClick={() => { setActiveSubjectId(topic.subjectId); setCurrentScreen('practice'); }}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-red-50 hover:bg-red-100 transition-colors text-left"
                >
                  <span className="text-xl">{subject?.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-800">{topic.name}</p>
                    <p className="text-xs text-gray-500">{subject?.name}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs font-bold text-red-600">{topic.mastery}%</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
                      <polyline points="9,18 15,12 9,6" />
                    </svg>
                  </div>
                </button>
              );
            })}
          </div>
          <button
            onClick={() => setCurrentScreen('practice')}
            className="w-full mt-3 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold"
          >
            Start Recovery Session 🎯
          </button>
        </div>

        {/* AI Coach CTA */}
        <button
          onClick={() => setCurrentScreen('ai-coach')}
          className="w-full rounded-3xl p-5 text-left relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #1e1b4b, #4338ca)' }}
        >
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-6xl opacity-20">🤖</div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl">🤖</span>
              <span className="text-xs font-semibold text-indigo-300 bg-indigo-500/30 px-2 py-0.5 rounded-full">AI Powered</span>
            </div>
            <h3 className="text-white font-black text-base mb-1">Chat with your AI Study Coach</h3>
            <p className="text-indigo-300 text-xs">Get personalized advice, topic explanations, and study strategies</p>
            <div className="flex items-center gap-1 mt-3">
              <span className="text-indigo-300 text-xs font-semibold">Start chatting</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#a5b4fc" strokeWidth="2">
                <polyline points="9,18 15,12 9,6" />
              </svg>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};

export default HomeScreen;
