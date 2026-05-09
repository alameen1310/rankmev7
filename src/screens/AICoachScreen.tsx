import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { AI_COACH_MESSAGES } from '../data/mockData';

type Message = {
  id: number;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
};

const quickPrompts = [
  '📐 Explain differentiation simply',
  '🎯 How can I improve my score?',
  '📅 Create a 2-week study plan',
  '💡 What are my weakest topics?',
  '⚡ Speed tips for JAMB Math',
  '🧪 Explain organic chemistry basics',
];

const AI_RESPONSES: Record<string, string> = {
  default: "That's a great question! Based on your recent performance data, I can see patterns that will help me give you targeted advice. Let me analyze your strengths and areas for improvement...\n\nBased on your current trajectory, focusing on **consistency over intensity** will yield the best results. Would you like me to break this down further?",
  explain: "Great! Let me break that down in the simplest possible way.\n\nThink of it like this: **differentiation** measures how fast something changes. If you plot a car's journey on a graph (distance vs time), differentiation tells you the **speed** at any exact moment.\n\n**Key Rules to memorize:**\n• Power Rule: d/dx(xⁿ) = nxⁿ⁻¹\n• If y = 3x², then dy/dx = 6x\n• If y = 5x³ + 2x, then dy/dx = 15x² + 2\n\nPractice these 3 questions daily and you'll master it in a week! 💪",
  improve: "Based on your analytics, here are your **Top 3 Priority Actions**:\n\n1. **🔴 Calculus (45% mastery)** — This is your biggest opportunity. Spend 30 min daily on differentiation and integration for the next 2 weeks.\n\n2. **🟡 Organic Chemistry (42%)** — Focus on functional groups and reactions. Use mnemonics for remembering reaction types.\n\n3. **🟢 Build on Geometry (88%)** — You're strong here. Use it to boost confidence on exam day.\n\nShall I create a specific day-by-day plan? 📅",
  plan: "Here's your **14-Day Intensive Study Plan** 🗓️\n\n**Week 1: Foundation**\n• Mon: Calculus basics (45 min)\n• Tue: Grammar revision (30 min)\n• Wed: Organic Chemistry intro (60 min)\n• Thu: Practice quiz — Math (30 min)\n• Fri: Physics Mechanics review (45 min)\n• Sat: Full mock exam (3 hours)\n• Sun: Rest + light review\n\n**Week 2: Advanced**\n• Focus on weak areas identified from Week 1\n• Daily: 20 speed drill questions\n• Mid-week: Mini mock exam\n• Weekend: Full JAMB simulation\n\nThis plan adapts to your 3 hours/day availability. Shall I load this into your planner? 🚀",
  weak: "Looking at your performance data, here are your **Weakest Topics** ranked by impact:\n\n🔴 **Critical (< 40% mastery):**\n• Number Theory (35%) — 18 JAMB questions typically\n• Optics (30%) — High WAEC frequency\n• Electrochemistry (35%) — Often tested in JAMB\n\n🟡 **Needs Work (40-60%):**\n• Calculus (45%) — Very high exam frequency!\n• Evolution (45%) — Common in WAEC\n• Wave & Sound (40%)\n\n**My Recommendation:** Start with Calculus — it appears in 15-20% of JAMB Math questions and you're at 45%. A focused week can bring you to 70%+! 💡",
};

const getAIResponse = (input: string): string => {
  const lower = input.toLowerCase();
  if (lower.includes('differentiat') || lower.includes('explain') || lower.includes('calculus') || lower.includes('simply')) {
    return AI_RESPONSES.explain;
  }
  if (lower.includes('improve') || lower.includes('score') || lower.includes('better')) {
    return AI_RESPONSES.improve;
  }
  if (lower.includes('plan') || lower.includes('schedule') || lower.includes('week')) {
    return AI_RESPONSES.plan;
  }
  if (lower.includes('weak') || lower.includes('topic')) {
    return AI_RESPONSES.weak;
  }
  return AI_RESPONSES.default;
};

const AICoachScreen: React.FC = () => {
  const { setCurrentScreen } = useApp();
  const [messages, setMessages] = useState<Message[]>(AI_COACH_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      role: 'user',
      content: text,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    await new Promise(r => setTimeout(r, 1200 + Math.random() * 800));

    const response = getAIResponse(text);
    const aiMsg: Message = {
      id: Date.now() + 1,
      role: 'assistant',
      content: response,
      timestamp: new Date(),
    };

    setIsTyping(false);
    setMessages(prev => [...prev, aiMsg]);
  };

  const formatMessage = (text: string) => {
    return text.split('\n').map((line, i) => {
      const boldLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      return (
        <p key={i} className={`${line === '' ? 'mt-2' : ''} leading-relaxed`}
          dangerouslySetInnerHTML={{ __html: boldLine }} />
      );
    });
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 pt-12 pb-4 border-b border-gray-100 flex-shrink-0">
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentScreen('home')} className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth="2">
              <polyline points="15,18 9,12 15,6" />
            </svg>
          </button>
          <div className="w-10 h-10 rounded-2xl gradient-primary flex items-center justify-center text-xl">🤖</div>
          <div>
            <h1 className="font-black text-gray-900 text-base">AI Study Coach</h1>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs text-emerald-600 font-semibold">Online — Ready to help</span>
            </div>
          </div>
          <div className="ml-auto">
            <span className="bg-indigo-100 text-indigo-600 text-xs font-bold px-2 py-1 rounded-full">AI Powered</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {/* Welcome banner */}
        <div className="bg-indigo-50 rounded-2xl p-4 mb-4 border border-indigo-100">
          <p className="text-indigo-800 text-xs leading-relaxed">
            🎓 <strong>Your AI Study Coach</strong> analyzes your performance data to give you personalized, actionable advice. 
            Ask me anything about your studies, exam strategies, or get topic explanations!
          </p>
        </div>

        {/* Message list */}
        <div className="flex flex-col gap-4">
          {messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} gap-2`}>
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-2xl gradient-primary flex items-center justify-center text-sm flex-shrink-0 self-end">
                  🤖
                </div>
              )}
              <div className={`max-w-[85%] rounded-3xl px-4 py-3 ${
                msg.role === 'user'
                  ? 'gradient-primary text-white rounded-tr-sm'
                  : 'bg-white text-gray-800 card-shadow rounded-tl-sm'
              }`}>
                <div className={`text-sm ${msg.role === 'user' ? 'text-white' : 'text-gray-800'}`}>
                  {formatMessage(msg.content)}
                </div>
                <p className={`text-xs mt-1.5 ${msg.role === 'user' ? 'text-indigo-200' : 'text-gray-400'}`}>
                  {msg.timestamp.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-2xl bg-indigo-200 flex items-center justify-center text-indigo-700 font-bold text-sm flex-shrink-0 self-end">
                  A
                </div>
              )}
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="flex gap-2 items-end">
              <div className="w-8 h-8 rounded-2xl gradient-primary flex items-center justify-center text-sm">🤖</div>
              <div className="bg-white rounded-3xl rounded-tl-sm px-4 py-3 card-shadow">
                <div className="flex gap-1 items-center h-5">
                  {[0, 1, 2].map(i => (
                    <div key={i} className="w-2 h-2 rounded-full bg-indigo-400"
                      style={{ animation: `bounce 1s ease-in-out ${i * 0.15}s infinite` }} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div ref={messagesEndRef} />
      </div>

      {/* Quick prompts */}
      <div className="px-4 py-2 flex-shrink-0">
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {quickPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => sendMessage(prompt)}
              className="flex-shrink-0 bg-white text-indigo-700 text-xs font-semibold px-3 py-2 rounded-full card-shadow whitespace-nowrap border border-indigo-100 hover:bg-indigo-50 transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="px-4 pb-6 pt-2 flex-shrink-0 bg-white border-t border-gray-100">
        <div className="flex gap-2 items-end">
          <div className="flex-1 bg-gray-100 rounded-2xl px-4 py-3 flex items-end gap-2">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); } }}
              placeholder="Ask me anything..."
              rows={1}
              className="flex-1 bg-transparent text-gray-900 text-sm resize-none focus:outline-none placeholder-gray-400 max-h-24"
              style={{ minHeight: 20 }}
            />
          </div>
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isTyping}
            className="w-11 h-11 rounded-2xl flex items-center justify-center transition-all disabled:opacity-40"
            style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22,2 15,22 11,13 2,9 22,2" />
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); opacity: 0.5; }
          50% { transform: translateY(-4px); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default AICoachScreen;
