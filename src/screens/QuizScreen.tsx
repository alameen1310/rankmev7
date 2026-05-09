import React, { useState, useEffect, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { QUIZ_QUESTIONS } from '../data/mockData';

type QuizPhase = 'intro' | 'quiz' | 'review' | 'results';

const QuizScreen: React.FC = () => {
  const { setCurrentScreen, activeSubjectId } = useApp();
  const [phase, setPhase] = useState<QuizPhase>('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 min
  const [isRunning, setIsRunning] = useState(false);

  const questions = QUIZ_QUESTIONS.filter(q =>
    !activeSubjectId || q.subjectId === activeSubjectId
  ).slice(0, 10);

  useEffect(() => {
    if (!isRunning || phase !== 'quiz') return;
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timer); finishQuiz(); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning, phase]);

  const finishQuiz = useCallback(() => {
    setIsRunning(false);
    setPhase('results');
  }, []);

  const startQuiz = () => {
    setAnswers(new Array(questions.length).fill(null));
    setIsRunning(true);
    setPhase('quiz');
  };

  const handleAnswer = (optionIndex: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(optionIndex);
    setShowExplanation(true);
  };

  const handleNext = () => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = selectedAnswer;
    setAnswers(newAnswers);
    setSelectedAnswer(null);
    setShowExplanation(false);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(i => i + 1);
    } else {
      finishQuiz();
    }
  };

  const correctCount = answers.filter((a, i) => a === questions[i]?.correctAnswer).length;
  const score = Math.round((correctCount / questions.length) * 100);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const currentQ = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  // Intro
  if (phase === 'intro') {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <div className="bg-white px-6 pt-12 pb-4 border-b border-gray-100">
          <button onClick={() => setCurrentScreen('practice')} className="flex items-center gap-2 text-gray-600 mb-4">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15,18 9,12 15,6" />
            </svg>
            <span className="font-medium text-sm">Back to Practice</span>
          </button>
          <h1 className="text-xl font-black text-gray-900">Ready to Practice?</h1>
          <p className="text-gray-400 text-sm">10 adaptive questions based on your level</p>
        </div>

        <div className="flex-1 px-4 py-6 flex flex-col gap-4">
          {/* Quiz info cards */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Questions', value: '10', icon: '❓' },
              { label: 'Time', value: '30 min', icon: '⏱️' },
              { label: 'Difficulty', value: 'Mixed', icon: '📊' },
            ].map((info, i) => (
              <div key={i} className="bg-white rounded-2xl p-3 text-center card-shadow">
                <span className="text-2xl">{info.icon}</span>
                <p className="font-black text-gray-900 text-sm mt-1">{info.value}</p>
                <p className="text-xs text-gray-400">{info.label}</p>
              </div>
            ))}
          </div>

          {/* Preview questions */}
          <div className="bg-white rounded-2xl p-4 card-shadow">
            <h3 className="font-bold text-gray-900 mb-3">Topics covered</h3>
            <div className="flex flex-wrap gap-2">
              {[...new Set(questions.map(q => {
                const subj = q.subjectId;
                return subj.charAt(0).toUpperCase() + subj.slice(1);
              }))].map(tag => (
                <span key={tag} className="bg-indigo-100 text-indigo-700 text-xs font-semibold px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Tip */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3">
            <span className="text-2xl">💡</span>
            <div>
              <p className="font-bold text-amber-800 text-sm">Pro Tip</p>
              <p className="text-amber-700 text-xs mt-1">
                Read each explanation carefully even for correct answers. This is how top students improve fastest.
              </p>
            </div>
          </div>

          <div className="mt-auto">
            <button
              onClick={startQuiz}
              className="w-full py-4 rounded-2xl font-bold text-white text-base"
              style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)', boxShadow: '0 8px 24px rgba(99,102,241,0.3)' }}
            >
              Start Quiz 🚀
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Results
  if (phase === 'results') {
    const emoji = score >= 80 ? '🎉' : score >= 60 ? '👍' : score >= 40 ? '📚' : '💪';
    const message = score >= 80 ? 'Excellent work!' : score >= 60 ? 'Good job!' : score >= 40 ? 'Keep practicing!' : 'Room to grow!';
    const bgColor = score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : score >= 40 ? '#f97316' : '#ef4444';

    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <div className="p-6 text-center" style={{ background: `linear-gradient(135deg, ${bgColor}22, transparent)` }}>
          <div className="text-6xl mb-3">{emoji}</div>
          <h1 className="text-3xl font-black text-gray-900 mb-1">{score}%</h1>
          <p className="text-gray-500 font-semibold">{message}</p>
        </div>

        <div className="px-4 py-4 flex flex-col gap-4">
          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Correct', value: correctCount, icon: '✅', color: '#10b981' },
              { label: 'Wrong', value: questions.length - correctCount, icon: '❌', color: '#ef4444' },
              { label: 'Score', value: `${score}%`, icon: '🏆', color: bgColor },
            ].map((stat, i) => (
              <div key={i} className="bg-white rounded-2xl p-3 text-center card-shadow">
                <span className="text-2xl">{stat.icon}</span>
                <p className="font-black text-gray-900 text-xl mt-1" style={{ color: stat.color }}>{stat.value}</p>
                <p className="text-xs text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* XP earned */}
          <div className="bg-white rounded-2xl p-4 card-shadow flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-yellow-100 flex items-center justify-center text-2xl">⚡</div>
            <div>
              <p className="font-black text-gray-900">+{Math.round(score * 1.5)} XP Earned!</p>
              <p className="text-gray-400 text-xs">Keep going to level up faster</p>
            </div>
          </div>

          {/* Question review preview */}
          <div className="bg-white rounded-2xl p-4 card-shadow">
            <h3 className="font-bold text-gray-900 mb-3">Quick Review</h3>
            <div className="flex gap-2 flex-wrap">
              {questions.map((_, i) => {
                const isCorrect = answers[i] === questions[i]?.correctAnswer;
                return (
                  <div key={i} className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white ${
                    isCorrect ? 'bg-emerald-500' : 'bg-red-500'
                  }`}>
                    {i + 1}
                  </div>
                );
              })}
            </div>
          </div>

          {/* AI insight */}
          <div className="bg-indigo-50 rounded-2xl p-4 border border-indigo-100">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">🤖</span>
              <span className="font-bold text-indigo-900 text-sm">AI Insight</span>
            </div>
            <p className="text-indigo-700 text-xs leading-relaxed">
              {score >= 70
                ? 'Great performance! Focus on the questions you got wrong — they reveal exactly where to improve.'
                : 'Your weak areas are showing patterns. I recommend practicing more fundamentals before attempting harder questions.'}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => { setPhase('intro'); setCurrentIndex(0); setAnswers([]); setTimeLeft(1800); }}
              className="flex-1 py-3 rounded-2xl font-bold text-indigo-700 text-sm bg-indigo-50"
            >
              Try Again
            </button>
            <button
              onClick={() => setCurrentScreen('home')}
              className="flex-1 py-3 rounded-2xl font-bold text-white text-sm"
              style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}
            >
              Back to Home
            </button>
          </div>

          <button onClick={() => setCurrentScreen('analytics')} className="text-center text-indigo-600 font-semibold text-sm">
            View Full Analytics →
          </button>
        </div>
      </div>
    );
  }

  // Quiz
  if (!currentQ) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Quiz Header */}
      <div className="bg-white px-4 pt-12 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-3 mb-3">
          <button onClick={() => setCurrentScreen('practice')} className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2">
              <polyline points="15,18 9,12 15,6" />
            </svg>
          </button>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-bold text-gray-600">
                Question {currentIndex + 1} of {questions.length}
              </span>
              <div className="flex items-center gap-1.5 bg-indigo-50 px-2.5 py-1 rounded-full">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12,6 12,12 16,14" />
                </svg>
                <span className="text-indigo-700 font-bold text-sm">{formatTime(timeLeft)}</span>
              </div>
            </div>
            <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all duration-300"
                style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 px-4 py-4 flex flex-col gap-4">
        {/* Difficulty + source badges */}
        <div className="flex gap-2">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
            currentQ.difficulty === 'easy' ? 'bg-emerald-100 text-emerald-700' :
            currentQ.difficulty === 'medium' ? 'bg-amber-100 text-amber-700' :
            'bg-red-100 text-red-700'
          }`}>
            {currentQ.difficulty.charAt(0).toUpperCase() + currentQ.difficulty.slice(1)}
          </span>
          {currentQ.source && (
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-700">
              {currentQ.source} {currentQ.year}
            </span>
          )}
        </div>

        {/* Question card */}
        <div className="bg-white rounded-3xl p-5 card-shadow">
          <p className="text-gray-900 font-semibold text-base leading-relaxed">{currentQ.question}</p>
        </div>

        {/* Options */}
        <div className="flex flex-col gap-2">
          {currentQ.options.map((option, i) => {
            const isSelected = selectedAnswer === i;
            const isCorrect = i === currentQ.correctAnswer;
            let style = 'border-2 border-gray-200 bg-white text-gray-800';

            if (showExplanation) {
              if (isCorrect) style = 'border-2 border-emerald-500 bg-emerald-50 text-emerald-800';
              else if (isSelected) style = 'border-2 border-red-400 bg-red-50 text-red-800';
              else style = 'border-2 border-gray-100 bg-gray-50 text-gray-400';
            } else if (isSelected) {
              style = 'border-2 border-indigo-500 bg-indigo-50 text-indigo-800';
            }

            return (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                disabled={showExplanation}
                className={`flex items-center gap-4 p-4 rounded-2xl text-left transition-all duration-200 ${style}`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                  showExplanation && isCorrect ? 'bg-emerald-500 text-white' :
                  showExplanation && isSelected ? 'bg-red-500 text-white' :
                  isSelected ? 'bg-indigo-500 text-white' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {showExplanation && isCorrect ? '✓' : showExplanation && isSelected ? '✗' : String.fromCharCode(65 + i)}
                </div>
                <span className="font-medium text-sm leading-snug">{option}</span>
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {showExplanation && (
          <div className={`rounded-2xl p-4 border ${
            selectedAnswer === currentQ.correctAnswer
              ? 'bg-emerald-50 border-emerald-200'
              : 'bg-indigo-50 border-indigo-200'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{selectedAnswer === currentQ.correctAnswer ? '🎉' : '💡'}</span>
              <span className={`font-bold text-sm ${
                selectedAnswer === currentQ.correctAnswer ? 'text-emerald-800' : 'text-indigo-800'
              }`}>
                {selectedAnswer === currentQ.correctAnswer ? 'Correct!' : 'Not quite!'}
              </span>
            </div>
            <p className={`text-sm leading-relaxed ${
              selectedAnswer === currentQ.correctAnswer ? 'text-emerald-700' : 'text-indigo-700'
            }`}>
              {currentQ.explanation}
            </p>
          </div>
        )}
      </div>

      {/* Next button */}
      {showExplanation && (
        <div className="px-4 pb-6 pt-2">
          <button
            onClick={handleNext}
            className="w-full py-4 rounded-2xl font-bold text-white text-base"
            style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)', boxShadow: '0 8px 24px rgba(99,102,241,0.3)' }}
          >
            {currentIndex < questions.length - 1 ? 'Next Question →' : 'See Results 🎯'}
          </button>
        </div>
      )}
    </div>
  );
};

export default QuizScreen;
