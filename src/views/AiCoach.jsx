import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Sparkles, Check, ArrowRight, Clock } from 'lucide-react';

export default function AiCoach() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'ai',
      text: "Hello! I'm EcoCoach, your AI green assistant. I've analyzed your mobility logs for the past week. Your Friday solo drive is currently your biggest emitter (accounting for 38% of your weekly CO₂).",
      timestamp: '10:05 AM'
    },
    {
      id: 2,
      sender: 'user',
      text: "Yes! What should I change first?",
      timestamp: '10:06 AM'
    },
    {
      id: 3,
      sender: 'ai',
      text: "Switching your Friday drive to the 5:30 PM metro saves 4.2 kg CO₂/week and ₹720/month in fuel and parking. Can I set a reminder for you - sound good?",
      timestamp: '10:06 AM'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const quickPills = [
    { text: "How can I reduce my carbon footprint?", response: "To cut emissions, target your longest solo drives first. Switch to the metro on Fridays, combine short trips on Mon/Wed into a single cycling route, or set up a carpool for Tuesday campus runs! These simple swaps save up to 10.1 kg CO₂ weekly." },
    { text: "Route to campus tomorrow", response: "Tomorrow's weather is perfect for cycling (24°C)! Your standard 7 km cycle takes 22 minutes, emits 0.00 kg CO₂, and burns 180 kcal. Alternatively, the 8:15 AM bus has a carpool lane bypass, saving you 10 minutes over driving." },
    { text: "Predict my monthly savings", response: "If you adopt our top three recommendations (Friday metro, Mon/Wed cycling, and Tuesday carpooling), you'll save approximately 18.4 kg of CO₂ and ₹3,120 in fuel/parking expenses this month!" },
    { text: "Find carpool buddies", response: "Found 3 classmates commuting from your sector on Tuesdays: Priya (leaves at 8:30 AM), Kabir (leaves at 8:40 AM), and Rohan (leaves at 8:45 AM). Carpooling with them reduces your Tuesday emissions from 1.47 kg to just 0.35 kg!" }
  ];

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (textToSend) => {
    if (!textToSend.trim()) return;

    // Add User Message
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Trigger AI typing simulation
    setIsTyping(true);

    setTimeout(() => {
      // Find matching response or generate generic one
      const matchedPill = quickPills.find(p => p.text.toLowerCase() === textToSend.toLowerCase());
      const aiResponseText = matchedPill 
        ? matchedPill.response 
        : `That's a great question! Reducing emissions on that route can be done by pairing up with others or using the campus metro transit line. Would you like me to map out a multi-modal route for you?`;

      const aiMsg = {
        id: Date.now() + 1,
        sender: 'ai',
        text: aiResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="w-full min-h-screen py-6 px-4 md:px-8 space-y-6 animate-slide-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
          AI Green Coach <Sparkles className="w-6 h-6 text-teal-500 fill-teal-500/10" />
        </h1>
        <p className="text-sm font-semibold text-slate-500">Personalized intelligence for a lighter footprint.</p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left: Chat Window (Col span 8) */}
        <div className="lg:col-span-8 flex flex-col h-[calc(100vh-12rem)] min-h-[500px] glass-panel border-white/50 rounded-3xl overflow-hidden shadow-sm">
          
          {/* Coach Status Header */}
          <div className="px-6 py-4 bg-white/70 border-b border-slate-200/50 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center text-white font-bold shadow-md shadow-teal-500/10">
                  <Bot className="w-5 h-5" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"></span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800">EcoCoach</h3>
                <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider">Online - analyzing patterns</p>
              </div>
            </div>
            <div className="text-[11px] font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-xl">
              Model: Eco-LLM v4
            </div>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg) => (
              <div 
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {/* Avatar */}
                <div className={`
                  w-8 h-8 rounded-xl flex items-center justify-center text-xs flex-shrink-0 shadow-sm
                  ${msg.sender === 'user' 
                    ? 'bg-slate-200 text-slate-700' 
                    : 'bg-teal-500/10 text-teal-600 border border-teal-500/20'
                  }
                `}>
                  {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Bubble */}
                <div className="space-y-1">
                  <div className={`
                    p-4 rounded-3xl text-sm font-semibold leading-relaxed shadow-sm
                    ${msg.sender === 'user'
                      ? 'bg-gradient-to-tr from-teal-600 to-teal-500 text-white rounded-tr-none'
                      : 'bg-white/90 text-slate-700 border border-slate-100 rounded-tl-none'
                    }
                  `}>
                    {msg.text}
                  </div>
                  <p className={`text-[9px] font-bold text-slate-400 ${msg.sender === 'user' ? 'text-right' : ''}`}>
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            ))}

            {/* Typing Loader */}
            {isTyping && (
              <div className="flex gap-3 max-w-[80%]">
                <div className="w-8 h-8 rounded-xl bg-teal-500/10 text-teal-600 border border-teal-500/20 flex items-center justify-center text-xs flex-shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-white/90 text-slate-700 border border-slate-100 p-4 rounded-3xl rounded-tl-none flex items-center gap-1 shadow-sm">
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            )}
            
            <div ref={chatEndRef} />
          </div>

          {/* Quick Suggest Pills */}
          <div className="px-6 py-2 bg-slate-50/50 flex flex-wrap gap-2 overflow-x-auto border-t border-slate-200/30">
            {quickPills.map((pill, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(pill.text)}
                className="px-3 py-1.5 bg-white hover:bg-teal-50 border border-slate-200/80 hover:border-teal-500/30 text-xs font-bold text-slate-600 hover:text-teal-700 rounded-full cursor-pointer transition-all whitespace-nowrap"
              >
                {pill.text}
              </button>
            ))}
          </div>

          {/* Message Input Bar */}
          <div className="p-4 bg-white/70 border-t border-slate-200/50 flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(inputText)}
              placeholder="Ask anything green..."
              className="flex-1 glass-input px-5 py-3 rounded-2xl text-sm font-semibold text-slate-700 placeholder-slate-400 focus:outline-none"
            />
            <button
              onClick={() => handleSend(inputText)}
              className="p-3 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl transition-all shadow-md shadow-teal-600/10 cursor-pointer"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* Right Sidebar Column (Col span 4) */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-6">
          
          {/* Recommendations List */}
          <div className="glass-card p-5 rounded-3xl border-white/50 shadow-sm flex-1 space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-800">Top Recommendations</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Actionable updates</p>
            </div>

            <div className="space-y-3">
              {/* Recommendation 1 */}
              <div className="flex items-center justify-between p-3.5 bg-white/60 hover:bg-white rounded-2xl border border-slate-200/50 hover:border-teal-500/25 transition-all group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-teal-500/10 text-teal-600 rounded-xl group-hover:bg-teal-500 group-hover:text-white transition-all">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Switch Friday drive</h4>
                    <p className="text-[10px] font-semibold text-slate-500">Take 5:30 PM metro instead</p>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-emerald-600 bg-emerald-500/10 px-2 py-1 rounded-xl">
                  -4.2kg
                </span>
              </div>

              {/* Recommendation 2 */}
              <div className="flex items-center justify-between p-3.5 bg-white/60 hover:bg-white rounded-2xl border border-slate-200/50 hover:border-teal-500/25 transition-all group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-teal-500/10 text-teal-600 rounded-xl group-hover:bg-teal-500 group-hover:text-white transition-all">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Cycle Mon/Wed trips</h4>
                    <p className="text-[10px] font-semibold text-slate-500">For campus rides under 5km</p>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-emerald-600 bg-emerald-500/10 px-2 py-1 rounded-xl">
                  -2.8kg
                </span>
              </div>

              {/* Recommendation 3 */}
              <div className="flex items-center justify-between p-3.5 bg-white/60 hover:bg-white rounded-2xl border border-slate-200/50 hover:border-teal-500/25 transition-all group">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-teal-500/10 text-teal-600 rounded-xl group-hover:bg-teal-500 group-hover:text-white transition-all">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">Carpool on Tuesdays</h4>
                    <p className="text-[10px] font-semibold text-slate-500">With 2 sector classmates</p>
                  </div>
                </div>
                <span className="text-xs font-extrabold text-emerald-600 bg-emerald-500/10 px-2 py-1 rounded-xl">
                  -3.1kg
                </span>
              </div>
            </div>
          </div>

          {/* Predicted Savings Card */}
          <div className="bg-gradient-to-tr from-teal-600 to-emerald-600 text-white p-5 rounded-3xl shadow-lg border border-white/20 relative overflow-hidden group">
            {/* Visual shine details */}
            <div className="absolute -right-12 -bottom-12 w-36 h-36 bg-white/10 rounded-full blur-xl group-hover:scale-110 transition-transform duration-700"></div>

            <div className="flex justify-between items-start mb-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest bg-white/20 px-2 py-0.5 rounded-md border border-white/10">
                PROJECTIONS
              </span>
              <Bot className="w-5 h-5 text-emerald-300" />
            </div>

            <h3 className="text-lg font-extrabold mb-1">Predicted Savings</h3>
            <p className="text-xs text-slate-100 font-medium leading-relaxed mb-4">
              If you follow these three updates, your impact this month will increase significantly.
            </p>

            <div className="p-4 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-sm">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-100 block mb-1">Estimated Savings</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl font-extrabold tracking-tight">18.4 kg</span>
                <span className="text-xs font-bold text-teal-200">CO₂ this month</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
