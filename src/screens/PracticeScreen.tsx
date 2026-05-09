import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SUBJECTS } from '../data/mockData';

const quizModes = [
  { id: 'practice', label: 'Practice Mode', icon: '📝', desc: 'No time limit, learn at your pace', color: '#6366f1', bg: '#eef2ff' },
  { id: 'exam', label: 'Exam Mode', icon: '🎯', desc: 'Timed mock exam simulation', color: '#f59e0b', bg: '#fffbeb' },
  { id: 'speed', label: 'Speed Drill', icon: '⚡', desc: '30 seconds per question', color: '#ef4444', bg: '#fef2f2' },
  { id: 'weakness', label: 'Weakness Recovery', icon: '💪', desc: 'AI targets your weak areas', color: '#10b981', bg: '#ecfdf5' },
];

type PracticeView = 'home' | 'subject' | 'topic';

const PracticeScreen: React.FC = () => {
  const { setCurrentScreen, activeSubjectId, setActiveSubjectId } = useApp();
  const [view, setView] = useState<PracticeView>('home');
  const [_selectedMode, setSelectedMode] = useState<string | null>(null);
  const [_selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const selectedSubject = SUBJECTS.find(s => s.id === activeSubjectId);

  const handleSubjectSelect = (subjectId: string) => {
    setActiveSubjectId(subjectId);
    setView('subject');
  };

  const handleStartQuiz = () => {
    setCurrentScreen('quiz');
  };

  const allSubjectMastery = (subjectId: string) => {
    const subject = SUBJECTS.find(s => s.id === subjectId);
    if (!subject) return 0;
    return Math.round(subject.topics.reduce((a, t) => a + t.mastery, 0) / subject.topics.length);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3 mb-1">
          {view !== 'home' && (
            <button onClick={() => { setView('home'); setActiveSubjectId(null); }}
              className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2">
                <polyline points="15,18 9,12 15,6" />
              </svg>
            </button>
          )}
          <div>
            <h1 className="text-xl font-black text-gray-900">
              {view === 'home' ? 'Practice Hub' :
               view === 'subject' ? selectedSubject?.name :
               'Select Topic'}
            </h1>
            <p className="text-gray-400 text-xs">
              {view === 'home' ? 'Choose what to practice' : 
               view === 'subject' ? 'Pick a topic or mode' : ''}
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 py-4">
        {view === 'home' && (
          <div className="flex flex-col gap-5">
            {/* Quiz Modes */}
            <div>
              <h2 className="font-black text-gray-900 mb-3">Practice Modes</h2>
              <div className="grid grid-cols-2 gap-3">
                {quizModes.map(mode => (
                  <button
                    key={mode.id}
                    onClick={() => { setSelectedMode(mode.id); setCurrentScreen('quiz'); }}
                    className="bg-white rounded-2xl p-4 card-shadow text-left active:scale-95 transition-transform"
                  >
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 text-xl"
                      style={{ background: mode.bg }}>
                      {mode.icon}
                    </div>
                    <p className="font-bold text-gray-900 text-sm mb-0.5">{mode.label}</p>
                    <p className="text-xs text-gray-400 leading-tight">{mode.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Subjects */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-black text-gray-900">By Subject</h2>
              </div>
              <div className="flex flex-col gap-2">
                {SUBJECTS.map(subject => {
                  const mastery = allSubjectMastery(subject.id);
                  const weakTopics = subject.topics.filter(t => t.mastery < 50).length;
                  return (
                    <button
                      key={subject.id}
                      onClick={() => handleSubjectSelect(subject.id)}
                      className="flex items-center gap-4 bg-white rounded-2xl p-4 card-shadow active:scale-[0.98] transition-transform"
                    >
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                        style={{ background: subject.bgColor }}>
                        {subject.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-bold text-gray-900 text-sm">{subject.name}</p>
                          <span className="text-sm font-black" style={{ color: subject.color }}>{mastery}%</span>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-1">
                          <div className="h-full rounded-full transition-all" style={{ width: `${mastery}%`, background: subject.color }} />
                        </div>
                        <div className="flex items-center gap-3 text-xs text-gray-400">
                          <span>{subject.topics.length} topics</span>
                          {weakTopics > 0 && (
                            <span className="text-red-500 font-semibold">{weakTopics} weak</span>
                          )}
                        </div>
                      </div>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="2">
                        <polyline points="9,18 15,12 9,6" />
                      </svg>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Recent Performance */}
            <div className="bg-white rounded-2xl p-4 card-shadow">
              <h2 className="font-bold text-gray-900 mb-3">Recent Performance</h2>
              <div className="flex flex-col gap-2">
                {[
                  { subject: 'Mathematics', score: 85, questions: 20, time: '18 min', date: 'Today' },
                  { subject: 'English', score: 70, questions: 25, time: '22 min', date: 'Yesterday' },
                  { subject: 'Physics', score: 60, questions: 15, time: '14 min', date: '2 days ago' },
                ].map((r, i) => (
                  <div key={i} className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0 ${
                      r.score >= 80 ? 'bg-emerald-500' : r.score >= 60 ? 'bg-amber-500' : 'bg-red-500'
                    }`}>
                      {r.score}%
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-800">{r.subject}</p>
                      <p className="text-xs text-gray-400">{r.questions} questions · {r.time}</p>
                    </div>
                    <span className="text-xs text-gray-400">{r.date}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {view === 'subject' && selectedSubject && (
          <div className="flex flex-col gap-4">
            {/* Subject Header */}
            <div className="bg-white rounded-3xl p-5 card-shadow">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl"
                  style={{ background: selectedSubject.bgColor }}>
                  {selectedSubject.icon}
                </div>
                <div>
                  <h2 className="font-black text-gray-900 text-lg">{selectedSubject.name}</h2>
                  <p className="text-gray-500 text-sm">{selectedSubject.topics.length} topics</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="text-center p-2 bg-gray-50 rounded-xl">
                  <p className="font-black text-gray-900">{allSubjectMastery(selectedSubject.id)}%</p>
                  <p className="text-xs text-gray-400">Mastery</p>
                </div>
                <div className="text-center p-2 bg-gray-50 rounded-xl">
                  <p className="font-black text-gray-900">
                    {selectedSubject.topics.reduce((a, t) => a + t.attempted, 0)}
                  </p>
                  <p className="text-xs text-gray-400">Attempted</p>
                </div>
                <div className="text-center p-2 bg-gray-50 rounded-xl">
                  <p className="font-black text-gray-900">
                    {selectedSubject.topics.filter(t => t.mastery >= 80).length}
                  </p>
                  <p className="text-xs text-gray-400">Mastered</p>
                </div>
              </div>

              <button onClick={handleStartQuiz}
                className="w-full py-3 rounded-2xl font-bold text-white text-sm"
                style={{ background: `linear-gradient(135deg, ${selectedSubject.color}, ${selectedSubject.color}dd)` }}>
                Start Practice Session →
              </button>
            </div>

            {/* Quick Mode buttons */}
            <div className="grid grid-cols-2 gap-3">
              {quizModes.slice(0, 4).map(mode => (
                <button key={mode.id}
                  onClick={handleStartQuiz}
                  className="bg-white rounded-2xl p-3 card-shadow text-left flex items-center gap-2">
                  <span className="text-lg">{mode.icon}</span>
                  <div>
                    <p className="text-xs font-bold text-gray-800">{mode.label}</p>
                    <p className="text-xs text-gray-400">{mode.desc.split(',')[0]}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Topics */}
            <div>
              <h3 className="font-black text-gray-900 mb-3">Topics</h3>
              <div className="flex flex-col gap-2">
                {selectedSubject.topics.map(topic => {
                  const color = topic.mastery >= 80 ? '#10b981' : topic.mastery >= 60 ? '#f59e0b' : topic.mastery >= 40 ? '#f97316' : '#ef4444';
                  return (
                    <button
                      key={topic.id}
                      onClick={() => { setSelectedTopic(topic.id); handleStartQuiz(); }}
                      className="flex items-center gap-3 bg-white rounded-2xl p-4 card-shadow active:scale-[0.98] transition-transform"
                    >
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1.5">
                          <p className="font-bold text-gray-900 text-sm">{topic.name}</p>
                          <span className="text-sm font-black" style={{ color }}>{topic.mastery}%</span>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-1">
                          <div className="h-full rounded-full" style={{ width: `${topic.mastery}%`, background: color, transition: 'width 0.6s ease' }} />
                        </div>
                        <p className="text-xs text-gray-400">{topic.attempted}/{topic.totalQuestions} questions attempted</p>
                      </div>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="2">
                        <polyline points="9,18 15,12 9,6" />
                      </svg>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PracticeScreen;
