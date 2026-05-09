import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ExamType } from '../types';
import { SUBJECTS, NIGERIAN_STATES } from '../data/mockData';

const examTypes: { type: ExamType; label: string; desc: string; icon: string; color: string }[] = [
  { type: 'JAMB', label: 'JAMB UTME', desc: 'University entrance exam', icon: '🎓', color: '#6366f1' },
  { type: 'WAEC', label: 'WAEC SSCE', desc: 'West African Certificate', icon: '📜', color: '#10b981' },
  { type: 'Post-UTME', label: 'Post-UTME', desc: 'University screening test', icon: '🏛️', color: '#f59e0b' },
  { type: 'NECO', label: 'NECO', desc: 'National Exam Council', icon: '📋', color: '#ef4444' },
  { type: 'GCE', label: 'GCE', desc: 'General Certificate Exam', icon: '🔖', color: '#8b5cf6' },
];

const OnboardingScreen: React.FC = () => {
  const { setCurrentScreen, updateOnboardingData, setIsAuthenticated } = useApp();
  const [step, setStep] = useState(0);
  const [examType, setExamType] = useState<ExamType | null>(null);
  const [targetScore, setTargetScore] = useState(280);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [studyHours, setStudyHours] = useState(3);
  const [confidenceLevels, setConfidenceLevels] = useState<Record<string, number>>({});
  const [name, setName] = useState('');
  const [state, setState] = useState('');

  const totalSteps = 6;
  const progress = ((step + 1) / totalSteps) * 100;

  const nextStep = () => {
    if (step < totalSteps - 1) setStep(s => s + 1);
    else completeOnboarding();
  };

  const prevStep = () => {
    if (step > 0) setStep(s => s - 1);
    else setCurrentScreen('landing');
  };

  const completeOnboarding = () => {
    updateOnboardingData({ examType, targetScore, selectedSubjects, studyHoursPerDay: studyHours, confidenceLevels, state, name });
    setIsAuthenticated(true);
    setCurrentScreen('home');
  };

  const toggleSubject = (id: string) => {
    setSelectedSubjects(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const setConfidence = (subjectId: string, level: number) => {
    setConfidenceLevels(prev => ({ ...prev, [subjectId]: level }));
  };

  const confidenceLabels = ['Very Low', 'Low', 'Moderate', 'Good', 'Excellent'];
  const confidenceColors = ['#ef4444', '#f97316', '#f59e0b', '#10b981', '#6366f1'];

  const maxScore = examType === 'JAMB' ? 400 : examType === 'WAEC' ? 100 : 400;

  const steps = [
    // Step 0: Name + State
    <div key="step0" className="flex flex-col gap-4">
      <div className="text-center mb-6">
        <div className="text-5xl mb-3">👋</div>
        <h2 className="text-2xl font-black text-gray-900 mb-1">Let's get to know you</h2>
        <p className="text-gray-500 text-sm">Tell us a bit about yourself</p>
      </div>
      <div>
        <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Your Full Name</label>
        <input
          type="text"
          placeholder="e.g. Adaeze Obioma"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-indigo-400 focus:outline-none text-gray-900 placeholder-gray-400 text-sm transition-colors"
        />
      </div>
      <div>
        <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Your State</label>
        <select
          value={state}
          onChange={e => setState(e.target.value)}
          className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-indigo-400 focus:outline-none text-gray-900 text-sm appearance-none bg-white"
        >
          <option value="">Select your state...</option>
          {NIGERIAN_STATES.map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
    </div>,

    // Step 1: Exam Type
    <div key="step1" className="flex flex-col gap-3">
      <div className="text-center mb-4">
        <div className="text-5xl mb-3">🎯</div>
        <h2 className="text-2xl font-black text-gray-900 mb-1">What exam are you preparing for?</h2>
        <p className="text-gray-500 text-sm">We'll tailor everything to your exam</p>
      </div>
      {examTypes.map(exam => (
        <button
          key={exam.type}
          onClick={() => setExamType(exam.type)}
          className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all duration-200 ${
            examType === exam.type
              ? 'border-indigo-500 bg-indigo-50'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
        >
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
            style={{ background: examType === exam.type ? '#eef2ff' : '#f9fafb' }}>
            {exam.icon}
          </div>
          <div className="text-left flex-1">
            <p className="font-bold text-gray-900">{exam.label}</p>
            <p className="text-gray-500 text-xs">{exam.desc}</p>
          </div>
          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
            examType === exam.type ? 'border-indigo-500 bg-indigo-500' : 'border-gray-300'
          }`}>
            {examType === exam.type && (
              <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
                <polyline points="20,6 9,17 4,12" strokeWidth="3" stroke="white" fill="none" strokeLinecap="round" />
              </svg>
            )}
          </div>
        </button>
      ))}
    </div>,

    // Step 2: Target Score
    <div key="step2" className="flex flex-col">
      <div className="text-center mb-8">
        <div className="text-5xl mb-3">🏆</div>
        <h2 className="text-2xl font-black text-gray-900 mb-1">What's your target score?</h2>
        <p className="text-gray-500 text-sm">Set an ambitious but achievable goal</p>
      </div>
      <div className="bg-indigo-50 rounded-3xl p-6 text-center mb-6">
        <div className="text-6xl font-black text-indigo-600 mb-1">{targetScore}</div>
        <p className="text-indigo-400 text-sm">out of {maxScore}</p>
      </div>
      <input
        type="range"
        min={examType === 'WAEC' ? 40 : 140}
        max={maxScore}
        step={10}
        value={targetScore}
        onChange={e => setTargetScore(Number(e.target.value))}
        className="w-full accent-indigo-600 mb-4"
      />
      <div className="flex justify-between text-xs text-gray-400">
        <span>Min: {examType === 'WAEC' ? 40 : 140}</span>
        <span>Max: {maxScore}</span>
      </div>
      <div className="mt-4 p-3 rounded-2xl bg-amber-50 border border-amber-200">
        <p className="text-amber-700 text-xs font-medium">
          💡 {targetScore >= (maxScore * 0.75) ? 'Ambitious goal! You can do it with consistent effort.' :
               targetScore >= (maxScore * 0.6) ? 'Great target! Most top universities accept this.' :
               'Consider aiming higher — we\'ll help you get there!'}
        </p>
      </div>
    </div>,

    // Step 3: Subject Selection
    <div key="step3" className="flex flex-col gap-3">
      <div className="text-center mb-4">
        <div className="text-5xl mb-3">📚</div>
        <h2 className="text-2xl font-black text-gray-900 mb-1">Choose your subjects</h2>
        <p className="text-gray-500 text-sm">Select all subjects you'll be tested on</p>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {SUBJECTS.map(subject => {
          const isSelected = selectedSubjects.includes(subject.id);
          return (
            <button
              key={subject.id}
              onClick={() => toggleSubject(subject.id)}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all duration-200 ${
                isSelected ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 bg-white'
              }`}
            >
              <span className="text-2xl">{subject.icon}</span>
              <span className={`text-xs font-bold ${isSelected ? 'text-indigo-700' : 'text-gray-700'}`}>
                {subject.name}
              </span>
              {isSelected && (
                <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-indigo-500 flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
              )}
            </button>
          );
        })}
      </div>
      {selectedSubjects.length > 0 && (
        <p className="text-center text-indigo-600 text-sm font-semibold">{selectedSubjects.length} subject{selectedSubjects.length !== 1 ? 's' : ''} selected</p>
      )}
    </div>,

    // Step 4: Study Hours
    <div key="step4" className="flex flex-col">
      <div className="text-center mb-8">
        <div className="text-5xl mb-3">⏰</div>
        <h2 className="text-2xl font-black text-gray-900 mb-1">How many hours can you study daily?</h2>
        <p className="text-gray-500 text-sm">Be honest — consistency beats intensity</p>
      </div>
      <div className="grid grid-cols-4 gap-2 mb-6">
        {[1, 2, 3, 4, 5, 6, 7, 8].map(h => (
          <button
            key={h}
            onClick={() => setStudyHours(h)}
            className={`py-4 rounded-2xl font-bold text-lg transition-all duration-200 ${
              studyHours === h
                ? 'gradient-primary text-white shadow-lg shadow-indigo-200'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {h}h
          </button>
        ))}
      </div>
      <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
        <p className="text-emerald-700 text-sm font-medium text-center">
          {studyHours <= 2 ? '🌱 Even 1-2 hours daily creates massive progress over time!' :
           studyHours <= 4 ? '🔥 Perfect! This is the sweet spot for optimal retention.' :
           '⚡ Ambitious! Remember to include breaks to stay sharp.'}
        </p>
      </div>
    </div>,

    // Step 5: Confidence Levels
    <div key="step5" className="flex flex-col gap-3">
      <div className="text-center mb-4">
        <div className="text-5xl mb-3">💪</div>
        <h2 className="text-2xl font-black text-gray-900 mb-1">Rate your confidence</h2>
        <p className="text-gray-500 text-sm">This helps us personalize your study plan</p>
      </div>
      <div className="flex flex-col gap-3">
        {selectedSubjects.slice(0, 4).map(subjectId => {
          const subject = SUBJECTS.find(s => s.id === subjectId);
          if (!subject) return null;
          const level = confidenceLevels[subjectId] ?? 2;
          return (
            <div key={subjectId} className="bg-white rounded-2xl p-4 border border-gray-100">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl">{subject.icon}</span>
                <p className="font-bold text-gray-900 text-sm">{subject.name}</p>
                <span className="ml-auto text-xs font-semibold" style={{ color: confidenceColors[level] }}>
                  {confidenceLabels[level]}
                </span>
              </div>
              <div className="flex gap-1.5">
                {[0, 1, 2, 3, 4].map(l => (
                  <button
                    key={l}
                    onClick={() => setConfidence(subjectId, l)}
                    className="flex-1 h-2 rounded-full transition-all duration-200"
                    style={{ background: l <= level ? confidenceColors[level] : '#e5e7eb' }}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>,
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white flex flex-col">
      {/* Header */}
      <div className="px-6 pt-12 pb-4">
        <div className="flex items-center justify-between mb-6">
          <button onClick={prevStep} className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2">
              <polyline points="15,18 9,12 15,6" />
            </svg>
          </button>
          <span className="text-sm font-semibold text-gray-500">{step + 1} of {totalSteps}</span>
          <button onClick={() => { setIsAuthenticated(true); setCurrentScreen('home'); }}
            className="text-gray-400 text-sm font-medium">
            Skip
          </button>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #6366f1, #8b5cf6)' }}
          />
        </div>
      </div>

      {/* Step content */}
      <div className="flex-1 px-6 py-4 overflow-y-auto">
        {steps[step]}
      </div>

      {/* Next button */}
      <div className="px-6 pb-8 pt-4">
        <button
          onClick={nextStep}
          className="w-full py-4 rounded-2xl font-bold text-white text-base transition-all duration-200 active:scale-95"
          style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)', boxShadow: '0 8px 24px rgba(99,102,241,0.3)' }}
        >
          {step === totalSteps - 1 ? "Let's Go! 🚀" : 'Continue →'}
        </button>
      </div>
    </div>
  );
};

export default OnboardingScreen;
