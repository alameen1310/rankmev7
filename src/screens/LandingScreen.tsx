import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

const stats = [
  { value: '50K+', label: 'Active Students' },
  { value: '98%', label: 'Success Rate' },
  { value: '1M+', label: 'Questions Solved' },
];

const features = [
  { icon: '🧠', title: 'AI-Powered Learning', desc: 'Adaptive quizzes that learn your weak spots' },
  { icon: '📊', title: 'Deep Analytics', desc: 'Track every metric of your progress' },
  { icon: '🏆', title: 'Live Leaderboards', desc: 'Compete nationally with top students' },
  { icon: '🎯', title: 'Exam-Specific Prep', desc: 'JAMB, WAEC, Post-UTME and more' },
];

const testimonials = [
  { name: 'Chidinma O.', score: '319/400', exam: 'JAMB 2024', text: 'RankMe helped me jump from 210 to 319 in 3 months!' },
  { name: 'Emeka N.', score: 'A1 in 9 subjects', exam: 'WAEC 2024', text: 'The personalized study plan changed everything.' },
  { name: 'Fatima A.', score: '92%', exam: 'Post-UTME', text: 'Best ed-tech platform for Nigerian students.' },
];

const LandingScreen: React.FC = () => {
  const { setCurrentScreen } = useApp();
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-y-auto">
      {/* Hero Section */}
      <div className="gradient-hero min-h-screen relative overflow-hidden flex flex-col">
        {/* Decorative circles */}
        <div className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #818cf8, transparent)' }} />
        <div className="absolute bottom-[-50px] left-[-50px] w-[300px] h-[300px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #a78bfa, transparent)' }} />

        {/* Nav */}
        <nav className="flex items-center justify-between px-6 pt-12 pb-4 relative z-10">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-lg">
              <span className="text-white font-black text-lg">R</span>
            </div>
            <span className="text-white font-bold text-xl tracking-tight">RankMe</span>
          </div>
          <button
            onClick={() => setCurrentScreen('auth-login')}
            className="text-indigo-200 font-semibold text-sm hover:text-white transition-colors"
          >
            Sign in
          </button>
        </nav>

        {/* Hero content */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center relative z-10 pb-12">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-6 backdrop-blur-sm">
            <span className="text-amber-400">⚡</span>
            <span className="text-white/90 text-sm font-medium">Nigeria's #1 AI Exam Prep Platform</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl font-black text-white leading-tight mb-4 max-w-sm">
            Ace Your
            <span className="block" style={{
              background: 'linear-gradient(135deg, #fbbf24, #f87171)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              JAMB, WAEC &
            </span>
            Post-UTME
          </h1>

          <p className="text-indigo-200 text-base leading-relaxed mb-8 max-w-sm">
            AI-powered personalized study plans, adaptive quizzes, and real-time rankings. 
            Know where you stand. Know what to study. Know how to improve.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-3 w-full max-w-sm">
            <button
              onClick={() => setCurrentScreen('auth-signup')}
              className="w-full py-4 rounded-2xl font-bold text-lg text-indigo-900 transition-all duration-200 active:scale-95"
              style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', boxShadow: '0 8px 24px rgba(251,191,36,0.35)' }}
            >
              Start Free Today 🚀
            </button>
            <button
              onClick={() => setCurrentScreen('auth-login')}
              className="w-full py-3.5 rounded-2xl font-semibold text-white border-2 border-white/20 hover:bg-white/10 transition-all duration-200"
            >
              I already have an account
            </button>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-6 mt-10">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-white font-black text-xl">{stat.value}</p>
                <p className="text-indigo-300 text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center pb-6 relative z-10">
          <div className="flex flex-col items-center gap-1 animate-bounce">
            <span className="text-indigo-300 text-xs">Scroll to explore</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a5b4fc" strokeWidth="2">
              <polyline points="6,9 12,15 18,9" />
            </svg>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="px-6 py-12 bg-gray-50">
        <h2 className="text-2xl font-black text-gray-900 text-center mb-2">
          Everything you need to <span className="text-gradient">succeed</span>
        </h2>
        <p className="text-gray-500 text-center mb-8 text-sm">Built specifically for Nigerian students</p>
        <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
          {features.map((f, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 card-shadow">
              <div className="text-3xl mb-2">{f.icon}</div>
              <h3 className="font-bold text-gray-900 text-sm mb-1">{f.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="px-6 py-12 bg-white">
        <h2 className="text-2xl font-black text-gray-900 text-center mb-8">
          Students who <span className="text-gradient">conquered</span> their exams
        </h2>
        <div className="max-w-sm mx-auto">
          <div className="bg-indigo-50 rounded-3xl p-6 mb-4 transition-all duration-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-indigo-200 flex items-center justify-center text-indigo-700 font-bold">
                {testimonials[activeTestimonial].name[0]}
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm">{testimonials[activeTestimonial].name}</p>
                <p className="text-xs text-indigo-600 font-semibold">{testimonials[activeTestimonial].exam}</p>
              </div>
              <div className="ml-auto">
                <div className="bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  {testimonials[activeTestimonial].score}
                </div>
              </div>
            </div>
            <p className="text-gray-700 text-sm italic leading-relaxed">
              "{testimonials[activeTestimonial].text}"
            </p>
          </div>
          <div className="flex justify-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === activeTestimonial ? 'w-6 bg-indigo-600' : 'w-1.5 bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="px-6 py-12 gradient-hero">
        <div className="text-center max-w-sm mx-auto">
          <h2 className="text-2xl font-black text-white mb-3">
            Your dream score is achievable
          </h2>
          <p className="text-indigo-200 text-sm mb-6">Join 50,000+ students already on their journey</p>
          <button
            onClick={() => setCurrentScreen('auth-signup')}
            className="w-full py-4 rounded-2xl font-bold text-lg text-indigo-900 transition-all duration-200 active:scale-95"
            style={{ background: 'linear-gradient(135deg, #fbbf24, #f59e0b)', boxShadow: '0 8px 24px rgba(251,191,36,0.35)' }}
          >
            Get Started — It's Free ✨
          </button>
          <p className="text-indigo-300 text-xs mt-3">No credit card required</p>
        </div>
      </div>
    </div>
  );
};

export default LandingScreen;
