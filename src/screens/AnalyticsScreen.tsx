import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ANALYTICS_DATA } from '../data/mockData';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import ProgressRing from '../components/ui/ProgressRing';

const AnalyticsScreen: React.FC = () => {
  const { setCurrentScreen } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'subjects' | 'activity'>('overview');

  const data = ANALYTICS_DATA;

  const radarData = data.subjectScores.map(s => ({
    subject: s.subject,
    score: s.score,
    fullMark: 100,
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white rounded-xl p-3 shadow-lg border border-gray-100">
          <p className="text-xs font-bold text-gray-700 mb-1">{label}</p>
          {payload.map((p: any, i: number) => (
            <p key={i} className="text-xs" style={{ color: p.color }}>
              {p.name}: {p.value}{p.name === 'score' ? '%' : ' min'}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentScreen('home')} className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2">
              <polyline points="15,18 9,12 15,6" />
            </svg>
          </button>
          <div>
            <h1 className="text-xl font-black text-gray-900">Analytics</h1>
            <p className="text-gray-400 text-xs">Your performance insights</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mt-4 bg-gray-100 rounded-2xl p-1">
          {(['overview', 'subjects', 'activity'] as const).map(tab => (
            <button key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 rounded-xl text-xs font-bold capitalize transition-all ${
                activeTab === tab ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500'
              }`}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4 flex flex-col gap-4">
        {activeTab === 'overview' && (
          <>
            {/* Readiness Meter */}
            <div className="bg-white rounded-3xl p-5 card-shadow">
              <h3 className="font-black text-gray-900 mb-4">Exam Readiness</h3>
              <div className="flex items-center gap-6">
                <ProgressRing
                  value={data.readiness}
                  size={90}
                  strokeWidth={10}
                  color={data.readiness >= 70 ? '#10b981' : data.readiness >= 50 ? '#f59e0b' : '#ef4444'}
                  bgColor={data.readiness >= 70 ? '#d1fae5' : data.readiness >= 50 ? '#fef3c7' : '#fee2e2'}
                  label="Readiness"
                />
                <div className="flex-1">
                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Predicted Score</span>
                    </div>
                    <div className="text-3xl font-black text-gray-900">{data.predictedScore}<span className="text-base text-gray-400">/400</span></div>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-emerald-500 text-xs">↑</span>
                      <span className="text-emerald-600 text-xs font-semibold">+18 pts this month</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <span className="bg-emerald-100 text-emerald-700 text-xs font-semibold px-2 py-1 rounded-full">
                      🎯 On track
                    </span>
                    <span className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-2 py-1 rounded-full">
                      Target: 300
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Questions Answered', value: data.questionsAnswered.toLocaleString(), icon: '❓', color: '#6366f1', bg: '#eef2ff' },
                { label: 'Overall Accuracy', value: `${data.accuracy}%`, icon: '🎯', color: '#10b981', bg: '#ecfdf5' },
                { label: 'Study Streak', value: `${data.streakDays} days`, icon: '🔥', color: '#f59e0b', bg: '#fffbeb' },
                { label: 'Study Hours', value: `${Math.round(data.totalStudyTime / 60)}h`, icon: '⏱️', color: '#8b5cf6', bg: '#f5f3ff' },
              ].map((stat, i) => (
                <div key={i} className="bg-white rounded-2xl p-4 card-shadow flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                    style={{ background: stat.bg }}>
                    {stat.icon}
                  </div>
                  <div>
                    <p className="font-black text-gray-900 text-base">{stat.value}</p>
                    <p className="text-xs text-gray-400 leading-tight">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Score History */}
            <div className="bg-white rounded-3xl p-5 card-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-black text-gray-900">Score Trend</h3>
                <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-1 rounded-full">↑ +37 pts</span>
              </div>
              <ResponsiveContainer width="100%" height={160}>
                <AreaChart data={data.scoreHistory} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                  <defs>
                    <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="date" tick={{ fontSize: 9, fill: '#9ca3af' }} interval={2} />
                  <YAxis tick={{ fontSize: 9, fill: '#9ca3af' }} domain={[40, 90]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2} fill="url(#scoreGrad)" name="score" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Radar Chart */}
            <div className="bg-white rounded-3xl p-5 card-shadow">
              <h3 className="font-black text-gray-900 mb-4">Subject Balance</h3>
              <ResponsiveContainer width="100%" height={200}>
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                  <PolarGrid stroke="#e5e7eb" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#6b7280' }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Score" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.25} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {activeTab === 'subjects' && (
          <>
            {/* Subject Performance */}
            <div className="bg-white rounded-3xl p-5 card-shadow">
              <h3 className="font-black text-gray-900 mb-4">Subject Scores</h3>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={data.subjectScores} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="subject" tick={{ fontSize: 9, fill: '#9ca3af' }} />
                  <YAxis tick={{ fontSize: 9, fill: '#9ca3af' }} domain={[0, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="score" name="score" radius={[8, 8, 0, 0]}>
                    {data.subjectScores.map((entry, index) => (
                      <rect key={index} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Topic mastery heatmap */}
            <div className="bg-white rounded-3xl p-5 card-shadow">
              <h3 className="font-black text-gray-900 mb-4">Topic Mastery Map</h3>
              <div className="flex flex-col gap-2">
                {data.topicMastery.map((item, i) => {
                  const color = item.mastery >= 80 ? '#10b981' : item.mastery >= 60 ? '#f59e0b' : item.mastery >= 40 ? '#f97316' : '#ef4444';
                  return (
                    <div key={i}>
                      <div className="flex items-center justify-between mb-1">
                        <div>
                          <span className="text-sm font-semibold text-gray-800">{item.topic}</span>
                          <span className="text-xs text-gray-400 ml-2">{item.subject}</span>
                        </div>
                        <span className="text-sm font-black" style={{ color }}>{item.mastery}%</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${item.mastery}%`, background: color }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* AI Recommendations */}
            <div className="bg-indigo-50 rounded-3xl p-5 border border-indigo-100">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl">🤖</span>
                <h3 className="font-black text-indigo-900">AI Recommendations</h3>
              </div>
              <div className="flex flex-col gap-2">
                {[
                  { icon: '🎯', text: 'Prioritize Calculus — it has the highest question frequency in JAMB' },
                  { icon: '📚', text: 'Review Organic Chemistry fundamentals before attempting advanced topics' },
                  { icon: '⚡', text: 'Your English Comprehension is strong — spend less time there' },
                ].map((rec, i) => (
                  <div key={i} className="flex items-start gap-2 p-3 bg-white rounded-2xl">
                    <span className="text-base flex-shrink-0">{rec.icon}</span>
                    <p className="text-xs text-gray-700 leading-relaxed">{rec.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === 'activity' && (
          <>
            {/* Weekly Activity */}
            <div className="bg-white rounded-3xl p-5 card-shadow">
              <h3 className="font-black text-gray-900 mb-4">Weekly Study Activity</h3>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={data.weeklyActivity} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#9ca3af' }} />
                  <YAxis tick={{ fontSize: 9, fill: '#9ca3af' }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="minutes" fill="#6366f1" name="minutes" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Questions per day */}
            <div className="bg-white rounded-3xl p-5 card-shadow">
              <h3 className="font-black text-gray-900 mb-4">Questions Attempted</h3>
              <ResponsiveContainer width="100%" height={130}>
                <AreaChart data={data.weeklyActivity} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                  <defs>
                    <linearGradient id="qGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                  <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#9ca3af' }} />
                  <YAxis tick={{ fontSize: 9, fill: '#9ca3af' }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="questions" stroke="#10b981" fill="url(#qGrad)" name="questions" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Streak calendar (simple visual) */}
            <div className="bg-white rounded-3xl p-5 card-shadow">
              <h3 className="font-black text-gray-900 mb-2">Study Consistency</h3>
              <p className="text-gray-400 text-xs mb-4">Last 28 days</p>
              <div className="grid grid-cols-7 gap-1.5">
                {Array.from({ length: 28 }).map((_, i) => {
                  const intensity = Math.random();
                  const opacity = intensity < 0.2 ? 0 : intensity < 0.5 ? 0.3 : intensity < 0.8 ? 0.6 : 1;
                  return (
                    <div key={i} className="aspect-square rounded-md"
                      style={{ background: `rgba(99, 102, 241, ${opacity})`, minHeight: 16 }} />
                  );
                })}
              </div>
              <div className="flex items-center gap-2 mt-3 justify-end">
                <span className="text-xs text-gray-400">Less</span>
                {[0.1, 0.3, 0.6, 1].map((o, i) => (
                  <div key={i} className="w-3 h-3 rounded-sm"
                    style={{ background: `rgba(99, 102, 241, ${o})` }} />
                ))}
                <span className="text-xs text-gray-400">More</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AnalyticsScreen;
