import React, { useState } from 'react';
import { LEADERBOARD_DATA } from '../data/mockData';

type FilterType = 'national' | 'state' | 'friends';

const LeaderboardScreen: React.FC = () => {
  const [filter, setFilter] = useState<FilterType>('national');
  const [activeExam, setActiveExam] = useState('JAMB');

  const currentUserRank = 6;
  const myEntry = LEADERBOARD_DATA.find(e => e.userId === 'me');

  const getRankBadge = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return rank.toString();
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return '#fbbf24';
    if (rank === 2) return '#9ca3af';
    if (rank === 3) return '#f97316';
    return '#6366f1';
  };

  const topThree = LEADERBOARD_DATA.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="gradient-hero px-6 pt-12 pb-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 70% 30%, #818cf8 0%, transparent 50%)' }} />
        <h1 className="text-xl font-black text-white mb-1 relative z-10">Leaderboard 🏆</h1>
        <p className="text-indigo-300 text-sm relative z-10">Compete with students nationwide</p>

        {/* Exam filter */}
        <div className="flex gap-2 mt-4 relative z-10">
          {['JAMB', 'WAEC', 'Post-UTME'].map(exam => (
            <button key={exam}
              onClick={() => setActiveExam(exam)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeExam === exam ? 'bg-white text-indigo-700' : 'bg-white/20 text-white'
              }`}>
              {exam}
            </button>
          ))}
        </div>

        {/* My rank card */}
        {myEntry && (
          <div className="mt-4 bg-white/15 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-full bg-indigo-400 flex items-center justify-center text-white font-bold flex-shrink-0">
              A
            </div>
            <div className="flex-1">
              <p className="text-white font-bold text-sm">Your Rank</p>
              <p className="text-indigo-300 text-xs">{myEntry.xp.toLocaleString()} XP • {myEntry.accuracy}% accuracy</p>
            </div>
            <div className="text-center">
              <p className="text-white font-black text-2xl">#{currentUserRank}</p>
              <div className="flex items-center gap-0.5">
                <span className="text-emerald-400 text-xs">↑</span>
                <span className="text-emerald-400 text-xs font-semibold">+3</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Filter tabs */}
      <div className="bg-white px-4 py-3 border-b border-gray-100">
        <div className="flex bg-gray-100 rounded-2xl p-1">
          {(['national', 'state', 'friends'] as FilterType[]).map(f => (
            <button key={f}
              onClick={() => setFilter(f)}
              className={`flex-1 py-2 rounded-xl text-xs font-bold capitalize transition-all ${
                filter === f ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500'
              }`}>
              {f === 'national' ? '🇳🇬 National' : f === 'state' ? '📍 State' : '👥 Friends'}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-4 flex flex-col gap-4">
        {/* Top 3 Podium */}
        <div className="bg-white rounded-3xl p-5 card-shadow">
          <h3 className="font-black text-gray-900 mb-4 text-center">Top Performers</h3>
          <div className="flex items-end justify-center gap-4">
            {/* 2nd place */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold text-lg mb-2 border-2 border-gray-300">
                {topThree[1]?.name[0]}
              </div>
              <div className="w-20 h-16 rounded-t-2xl flex flex-col items-center justify-center" style={{ background: '#e5e7eb' }}>
                <span className="text-2xl">🥈</span>
                <span className="text-xs font-bold text-gray-600">#2</span>
              </div>
              <p className="text-xs font-semibold text-gray-700 text-center mt-1 w-20 truncate">{topThree[1]?.name.split(' ')[0]}</p>
              <p className="text-xs text-gray-400">{topThree[1]?.xp.toLocaleString()} XP</p>
            </div>

            {/* 1st place */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center text-amber-700 font-bold text-xl mb-2 border-3 border-amber-400"
                style={{ border: '3px solid #fbbf24' }}>
                {topThree[0]?.name[0]}
              </div>
              <div className="w-20 h-24 rounded-t-2xl flex flex-col items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)' }}>
                <span className="text-2xl">🥇</span>
                <span className="text-xs font-bold text-white">#1</span>
              </div>
              <p className="text-xs font-bold text-gray-800 text-center mt-1 w-20 truncate">{topThree[0]?.name.split(' ')[0]}</p>
              <p className="text-xs text-amber-600 font-semibold">{topThree[0]?.xp.toLocaleString()} XP</p>
            </div>

            {/* 3rd place */}
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center text-orange-700 font-bold text-lg mb-2 border-2 border-orange-300">
                {topThree[2]?.name[0]}
              </div>
              <div className="w-20 h-12 rounded-t-2xl flex flex-col items-center justify-center" style={{ background: '#fed7aa' }}>
                <span className="text-xl">🥉</span>
                <span className="text-xs font-bold text-orange-700">#3</span>
              </div>
              <p className="text-xs font-semibold text-gray-700 text-center mt-1 w-20 truncate">{topThree[2]?.name.split(' ')[0]}</p>
              <p className="text-xs text-gray-400">{topThree[2]?.xp.toLocaleString()} XP</p>
            </div>
          </div>
        </div>

        {/* Full Rankings */}
        <div className="bg-white rounded-3xl card-shadow overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-50">
            <h3 className="font-black text-gray-900">All Rankings</h3>
          </div>
          <div className="divide-y divide-gray-50">
            {LEADERBOARD_DATA.map(entry => {
              const isMe = entry.userId === 'me';
              return (
                <div key={entry.userId}
                  className={`flex items-center gap-3 px-4 py-3 ${isMe ? 'bg-indigo-50' : 'hover:bg-gray-50'} transition-colors`}>
                  {/* Rank */}
                  <div className="w-8 text-center flex-shrink-0">
                    {entry.rank <= 3 ? (
                      <span className="text-lg">{getRankBadge(entry.rank)}</span>
                    ) : (
                      <span className="text-sm font-black" style={{ color: isMe ? '#6366f1' : '#6b7280' }}>
                        #{entry.rank}
                      </span>
                    )}
                  </div>

                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                    style={{ background: `linear-gradient(135deg, ${getRankColor(entry.rank)}, ${getRankColor(entry.rank)}88)` }}>
                    {entry.name[0]}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className={`font-bold text-sm truncate ${isMe ? 'text-indigo-700' : 'text-gray-900'}`}>
                        {entry.name} {isMe && '(You)'}
                      </p>
                      {isMe && (
                        <span className="bg-indigo-100 text-indigo-600 text-xs font-bold px-1.5 py-0.5 rounded-full">You</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 truncate">{entry.school} · {entry.state}</p>
                  </div>

                  {/* Stats */}
                  <div className="text-right flex-shrink-0">
                    <p className="font-black text-gray-900 text-sm">{entry.xp.toLocaleString()}</p>
                    <div className="flex items-center gap-1 justify-end">
                      <span className={`text-xs font-semibold ${entry.change > 0 ? 'text-emerald-600' : entry.change < 0 ? 'text-red-500' : 'text-gray-400'}`}>
                        {entry.change > 0 ? `↑${entry.change}` : entry.change < 0 ? `↓${Math.abs(entry.change)}` : '—'}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Challenge Banner */}
        <div className="rounded-2xl p-4" style={{ background: 'linear-gradient(135deg, #1e1b4b, #4338ca)' }}>
          <div className="flex items-center gap-3">
            <span className="text-3xl">⚔️</span>
            <div className="flex-1">
              <p className="text-white font-bold text-sm">Weekly Challenge</p>
              <p className="text-indigo-300 text-xs">Top scorer wins 500 bonus XP</p>
              <p className="text-indigo-400 text-xs mt-0.5">Ends in 2d 14h 32m</p>
            </div>
            <button className="bg-amber-400 text-amber-900 text-xs font-bold px-3 py-2 rounded-xl">
              Join Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardScreen;
