import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

type AuthMode = 'login' | 'signup' | 'otp';

const AuthScreen: React.FC = () => {
  const { currentScreen, setCurrentScreen, setIsAuthenticated } = useApp();
  const [mode, setMode] = useState<AuthMode>(currentScreen === 'auth-signup' ? 'signup' : 'login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setIsAuthenticated(true);
    setCurrentScreen('home');
  };

  const handleSignup = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setLoading(false);
    setMode('otp');
  };

  const handleOtpVerify = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(false);
    setIsAuthenticated(true);
    setCurrentScreen('onboarding');
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    setLoading(false);
    setIsAuthenticated(true);
    setCurrentScreen('home');
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
      const next = document.getElementById(`otp-${index + 1}`);
      next?.focus();
    }
  };

  if (mode === 'otp') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-indigo-50 to-white flex flex-col">
        <div className="px-6 pt-12">
          <button onClick={() => setMode('signup')} className="text-indigo-600 flex items-center gap-2 mb-8">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15,18 9,12 15,6" />
            </svg>
            <span className="font-medium">Back</span>
          </button>

          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-6 shadow-lg shadow-indigo-200">
            <span className="text-3xl">📱</span>
          </div>

          <h1 className="text-2xl font-black text-gray-900 mb-2">Verify your email</h1>
          <p className="text-gray-500 text-sm mb-8">
            We sent a 6-digit code to <span className="font-semibold text-indigo-600">{email || 'your email'}</span>
          </p>

          <div className="flex gap-2 mb-6">
            {otp.map((digit, i) => (
              <input
                key={i}
                id={`otp-${i}`}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={e => handleOtpChange(i, e.target.value)}
                className="flex-1 h-14 text-center text-xl font-bold border-2 rounded-2xl focus:border-indigo-500 focus:outline-none transition-colors"
                style={{ borderColor: digit ? '#6366f1' : '#e5e7eb' }}
              />
            ))}
          </div>

          <button
            onClick={handleOtpVerify}
            disabled={loading || otp.join('').length < 6}
            className="w-full py-4 rounded-2xl font-bold text-white text-base transition-all duration-200 active:scale-95 disabled:opacity-50"
            style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)', boxShadow: '0 8px 24px rgba(99,102,241,0.3)' }}
          >
            {loading ? 'Verifying...' : 'Verify & Continue'}
          </button>

          <p className="text-center text-gray-500 text-sm mt-4">
            Didn't receive the code?{' '}
            <button className="text-indigo-600 font-semibold">Resend</button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col overflow-y-auto">
      {/* Top gradient */}
      <div className="h-52 gradient-hero relative flex items-end px-6 pb-8">
        <div className="absolute top-0 left-0 right-0 bottom-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle at 30% 50%, #818cf8 0%, transparent 60%)' }} />
        <button
          onClick={() => setCurrentScreen('landing')}
          className="absolute top-12 left-6 text-indigo-200 flex items-center gap-1"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="15,18 9,12 15,6" />
          </svg>
        </button>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
              <span className="text-white font-black text-base">R</span>
            </div>
            <span className="text-white font-bold">RankMe</span>
          </div>
          <h1 className="text-2xl font-black text-white">
            {mode === 'login' ? 'Welcome back! 👋' : 'Join 50K+ students 🚀'}
          </h1>
        </div>
      </div>

      <div className="flex-1 px-6 py-8">
        {/* Mode toggle */}
        <div className="flex bg-gray-100 rounded-2xl p-1 mb-8">
          {(['login', 'signup'] as AuthMode[]).map(m => (
            <button
              key={m}
              onClick={() => setMode(m as 'login' | 'signup')}
              className={`flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
                mode === m ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500'
              }`}
            >
              {m === 'login' ? 'Sign In' : 'Sign Up'}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          {mode === 'signup' && (
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Full Name</label>
              <input
                type="text"
                placeholder="e.g. Adaeze Obioma"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-indigo-400 focus:outline-none text-gray-900 placeholder-gray-400 text-sm transition-colors"
              />
            </div>
          )}

          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-indigo-400 focus:outline-none text-gray-900 placeholder-gray-400 text-sm transition-colors"
            />
          </div>

          {mode === 'signup' && (
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Phone Number</label>
              <div className="flex gap-2">
                <div className="px-3 py-3 rounded-2xl border-2 border-gray-200 text-gray-600 text-sm font-medium bg-gray-50">
                  +234
                </div>
                <input
                  type="tel"
                  placeholder="080 xxxx xxxx"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-2xl border-2 border-gray-200 focus:border-indigo-400 focus:outline-none text-gray-900 placeholder-gray-400 text-sm transition-colors"
                />
              </div>
            </div>
          )}

          <div>
            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder={mode === 'login' ? 'Enter password' : 'Create a strong password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full px-4 py-3 pr-12 rounded-2xl border-2 border-gray-200 focus:border-indigo-400 focus:outline-none text-gray-900 placeholder-gray-400 text-sm transition-colors"
              />
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {mode === 'login' && (
            <button className="text-indigo-600 text-sm font-semibold text-right">
              Forgot password?
            </button>
          )}

          <button
            onClick={mode === 'login' ? handleLogin : handleSignup}
            disabled={loading}
            className="w-full py-4 rounded-2xl font-bold text-white text-base mt-2 transition-all duration-200 active:scale-95 disabled:opacity-50"
            style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)', boxShadow: '0 8px 24px rgba(99,102,241,0.3)' }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="white" strokeWidth="4" />
                  <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                {mode === 'login' ? 'Signing in...' : 'Creating account...'}
              </span>
            ) : (
              mode === 'login' ? 'Sign In →' : 'Create Account →'
            )}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-2">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-gray-400 text-xs">or continue with</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Social auth */}
          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 py-3 border-2 border-gray-200 rounded-2xl font-semibold text-gray-700 text-sm hover:bg-gray-50 transition-colors">
              <span className="text-lg">🌐</span> Google
            </button>
            <button
              onClick={handleDemoLogin}
              className="flex-1 flex items-center justify-center gap-2 py-3 border-2 border-indigo-200 rounded-2xl font-semibold text-indigo-700 text-sm hover:bg-indigo-50 transition-colors"
            >
              <span className="text-lg">🎯</span> Demo
            </button>
          </div>

          <p className="text-center text-gray-400 text-xs mt-2">
            By continuing, you agree to our{' '}
            <span className="text-indigo-600 font-semibold">Terms of Service</span> and{' '}
            <span className="text-indigo-600 font-semibold">Privacy Policy</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;
