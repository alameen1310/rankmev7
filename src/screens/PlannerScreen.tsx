import React, { useState } from 'react';
import { SUBJECTS, STUDY_PLAN_TASKS } from '../data/mockData';
import { useApp } from '../context/AppContext';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const FULL_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const generateWeeklyTasks = () => {
  const tasks: Record<number, typeof STUDY_PLAN_TASKS> = {};
  DAYS.forEach((_, dayIndex) => {
    const count = dayIndex === 5 ? 5 : dayIndex === 6 ? 3 : 3;
    tasks[dayIndex] = STUDY_PLAN_TASKS.slice(0, count).map((t, i) => ({
      ...t,
      id: `${dayIndex}-${i}`,
      completed: dayIndex < 2 || (dayIndex === 2 && i < 2),
    }));
  });
  return tasks;
};

const weeklyTasks = generateWeeklyTasks();

const taskTypeConfig = {
  quiz: { icon: '❓', color: '#6366f1', bg: '#eef2ff', label: 'Quiz' },
  revision: { icon: '📖', color: '#10b981', bg: '#ecfdf5', label: 'Revision' },
  mock: { icon: '📝', color: '#f59e0b', bg: '#fffbeb', label: 'Mock Exam' },
  rest: { icon: '😴', color: '#8b5cf6', bg: '#f5f3ff', label: 'Rest' },
};

const PlannerScreen: React.FC = () => {
  const { setCurrentScreen } = useApp();
  const [selectedDay, setSelectedDay] = useState(new Date().getDay() === 0 ? 6 : new Date().getDay() - 1);
  const [localTasks, setLocalTasks] = useState(weeklyTasks);

  const today = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;

  const toggleTask = (dayIndex: number, taskId: string) => {
    setLocalTasks(prev => ({
      ...prev,
      [dayIndex]: prev[dayIndex].map(t =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    }));
  };

  const dayTasks = localTasks[selectedDay] ?? [];
  const completedCount = dayTasks.filter(t => t.completed).length;
  const progressPct = dayTasks.length > 0 ? (completedCount / dayTasks.length) * 100 : 0;

  const totalWeekMinutes = Object.values(localTasks).flat().reduce((a, t) => a + t.duration, 0);
  const completedWeekMinutes = Object.values(localTasks).flat().filter(t => t.completed).reduce((a, t) => a + t.duration, 0);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-4 border-b border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-black text-gray-900">Study Planner</h1>
            <p className="text-gray-400 text-xs">AI-personalized weekly schedule</p>
          </div>
          <button
            onClick={() => setCurrentScreen('analytics')}
            className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2">
              <polyline points="22,12 18,12 15,21 9,3 6,12 2,12" />
            </svg>
          </button>
        </div>

        {/* Weekly progress */}
        <div className="bg-indigo-50 rounded-2xl p-3 flex items-center gap-4">
          <div className="flex-1">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-indigo-700 font-semibold">This week</span>
              <span className="text-indigo-600 font-bold">{Math.round(completedWeekMinutes / 60)}h / {Math.round(totalWeekMinutes / 60)}h</span>
            </div>
            <div className="h-2 bg-indigo-200 rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-indigo-500 transition-all"
                style={{ width: `${(completedWeekMinutes / totalWeekMinutes) * 100}%` }} />
            </div>
          </div>
          <div className="text-center">
            <p className="font-black text-indigo-700 text-lg">{Math.round((completedWeekMinutes / totalWeekMinutes) * 100)}%</p>
            <p className="text-xs text-indigo-500">done</p>
          </div>
        </div>
      </div>

      {/* Day selector */}
      <div className="bg-white border-b border-gray-100 px-4 py-3">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {DAYS.map((day, i) => {
            const dayTasks = localTasks[i] ?? [];
            const completed = dayTasks.filter(t => t.completed).length;
            const isToday = i === today;
            const isSelected = i === selectedDay;
            return (
              <button
                key={day}
                onClick={() => setSelectedDay(i)}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-2xl min-w-[56px] transition-all ${
                  isSelected ? 'gradient-primary' : isToday ? 'bg-indigo-50 border-2 border-indigo-200' : 'bg-gray-50'
                }`}
              >
                <span className={`text-xs font-bold ${isSelected ? 'text-white' : isToday ? 'text-indigo-600' : 'text-gray-400'}`}>
                  {day}
                </span>
                <span className={`text-base font-black ${isSelected ? 'text-white' : 'text-gray-800'}`}>
                  {i + 16}
                </span>
                {completed > 0 && (
                  <div className={`flex gap-0.5`}>
                    {dayTasks.slice(0, 3).map((_t, ti) => (
                      <div key={ti} className={`w-1 h-1 rounded-full ${
                        isSelected ? 'bg-white/60' : localTasks[i][ti]?.completed ? 'bg-indigo-400' : 'bg-gray-300'
                      }`} />
                    ))}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Day Tasks */}
      <div className="px-4 py-4 flex flex-col gap-4">
        {/* Day header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-black text-gray-900">{FULL_DAYS[selectedDay]}</h2>
            <p className="text-gray-400 text-xs">{completedCount}/{dayTasks.length} tasks completed</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full rounded-full bg-indigo-500 transition-all"
                style={{ width: `${progressPct}%` }} />
            </div>
            <span className="text-xs font-bold text-indigo-600">{Math.round(progressPct)}%</span>
          </div>
        </div>

        {dayTasks.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center card-shadow">
            <div className="text-4xl mb-2">😴</div>
            <p className="font-bold text-gray-700">Rest Day</p>
            <p className="text-gray-400 text-sm">Take a break — you've earned it!</p>
          </div>
        ) : (
          dayTasks.map(task => {
            const config = taskTypeConfig[task.type];
            const subject = SUBJECTS.find(s => s.id === task.subjectId);
            return (
              <div key={task.id}
                className={`bg-white rounded-2xl p-4 card-shadow flex gap-3 transition-all ${
                  task.completed ? 'opacity-70' : ''
                }`}>
                <button
                  onClick={() => toggleTask(selectedDay, task.id)}
                  className={`w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                    task.completed ? 'border-emerald-500 bg-emerald-500' : 'border-gray-300'
                  }`}
                >
                  {task.completed && (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                      <polyline points="20,6 9,17 4,12" />
                    </svg>
                  )}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className={`font-bold text-sm ${task.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
                        {task.title}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">{task.description}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                        style={{ background: config.bg, color: config.color }}>
                        {config.icon} {config.label}
                      </span>
                      <span className="text-xs text-gray-400">{task.duration} min</span>
                    </div>
                  </div>

                  {subject && (
                    <div className="flex items-center gap-1 mt-2">
                      <span className="text-sm">{subject.icon}</span>
                      <span className="text-xs text-gray-500">{subject.name}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}

        {/* AI Planner tip */}
        <div className="bg-white rounded-2xl p-4 border border-indigo-100">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">🤖</span>
            <span className="font-bold text-gray-900 text-sm">AI Planner Insight</span>
          </div>
          <p className="text-gray-600 text-xs leading-relaxed">
            Based on your exam in <strong>47 days</strong>, I've prioritized Calculus and Organic Chemistry this week — 
            your two weakest areas. Saturday is your longest session to tackle the full mock exam.
          </p>
          <button className="mt-2 text-indigo-600 text-xs font-semibold">Adjust plan →</button>
        </div>

        {/* Upcoming mock */}
        <div className="rounded-2xl p-4"
          style={{ background: 'linear-gradient(135deg, #1e1b4b, #4338ca)' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-xl">📝</div>
            <div className="flex-1">
              <p className="text-white font-bold text-sm">Full Mock Exam — Saturday</p>
              <p className="text-indigo-300 text-xs">3 hours · All subjects · JAMB format</p>
            </div>
            <button
              onClick={() => setCurrentScreen('quiz')}
              className="bg-white/20 text-white text-xs font-bold px-3 py-1.5 rounded-xl"
            >
              Start
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlannerScreen;
