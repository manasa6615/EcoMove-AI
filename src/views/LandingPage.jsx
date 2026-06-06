import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Milestone } from 'lucide-react';

export default function LandingPage({ onViewChange }) {
  return (
    <div className="w-full min-h-[calc(100vh-2rem)] flex flex-col justify-between py-6 px-4 md:px-8 animate-slide-in">
      {/* Decorative background blobs */}
      <div className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full bg-emerald-400/10 blur-3xl animate-pulse-slow -z-10"></div>
      <div className="absolute bottom-1/4 left-1/3 w-96 h-96 rounded-full bg-teal-400/10 blur-3xl animate-pulse-slow-reverse -z-10"></div>

      {/* Top Banner Tag */}
      <div className="flex justify-center lg:justify-start pt-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-white/50 text-teal-800 text-xs font-bold shadow-sm backdrop-blur-md">
          <Sparkles className="w-4 h-4 text-emerald-500 fill-emerald-500/20" />
          <span>JOIN THE GREEN REVOLUTION IN MOBILITY</span>
        </div>
      </div>

      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto py-8">
        
        {/* Left Column: Text Content */}
        <div className="lg:col-span-7 text-center lg:text-left space-y-6 max-w-2xl mx-auto lg:mx-0">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-slate-800">
            <span className="bg-gradient-to-r from-emerald-600 to-teal-700 bg-clip-text text-transparent">Reduce Carbon.</span>
            <br />
            <span className="font-light text-slate-700">Earn Rewards.</span>
            <br />
            <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">Transform Mobility.</span>
          </h1>

          <p className="text-base md:text-lg text-slate-600 font-medium leading-relaxed">
            EcoMove AI turns every commute into climate action. Get a Green Credit Score, unlock rewards, and let our AI coach optimize the way you move.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
            <button
              onClick={() => onViewChange('commute')}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-700 hover:to-teal-600 text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-teal-500/20 transition-all hover:scale-102 hover:shadow-xl hover:shadow-teal-500/30 cursor-pointer group"
            >
              Start Earning Credits
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            
            <button
              onClick={() => onViewChange('ai-coach')}
              className="w-full sm:w-auto px-8 py-4 border-2 border-slate-300 hover:border-teal-500/50 bg-white/45 hover:bg-white/80 text-slate-700 hover:text-teal-700 font-bold rounded-2xl transition-all duration-300 backdrop-blur-md cursor-pointer"
            >
              Meet your AI Coach
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-6 max-w-md mx-auto lg:mx-0">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500 flex-shrink-0" />
              <span className="text-xs text-slate-600 font-semibold">100% Certified Offsets</span>
            </div>
            <div className="flex items-center gap-2">
              <Milestone className="w-5 h-5 text-emerald-500 flex-shrink-0" />
              <span className="text-xs text-slate-600 font-semibold">Campus Partner Integrated</span>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Earth Illustration */}
        <div className="lg:col-span-5 flex justify-center items-center relative py-6">
          <div className="relative w-72 h-72 md:w-80 md:h-80 flex justify-center items-center">
            
            {/* Ambient Background Aura */}
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/25 to-teal-600/20 rounded-full blur-3xl animate-pulse-slow"></div>

            {/* Orbit rings */}
            <div className="absolute w-[115%] h-[115%] rounded-full border border-teal-500/10 border-dashed animate-spin-slow"></div>
            <div className="absolute w-[130%] h-[130%] rounded-full border border-emerald-500/5 border-dashed animate-spin-slow" style={{ animationDirection: 'reverse' }}></div>

            {/* Earth Sphere - 3D styling using SVG gradients and drop shadows */}
            <div className="w-64 h-64 md:w-72 md:h-72 rounded-full relative shadow-[inset_-30px_-30px_60px_rgba(0,0,0,0.5),0_15px_40px_rgba(20,184,166,0.25)] overflow-hidden bg-gradient-to-br from-cyan-600 via-teal-700 to-indigo-950 animate-float">
              {/* Globe highlights & landmass SVGs to create realistic 3D feel */}
              <div className="absolute inset-0 opacity-45 mix-blend-screen bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.8)_0%,transparent_50%)]"></div>
              
              {/* Continents overlay (styled beautifully) */}
              <svg className="absolute inset-0 w-full h-full text-emerald-400 fill-current opacity-70 animate-float-slow" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Simplified organic continent shapes */}
                <path d="M 20 30 Q 30 20 45 25 T 55 45 T 35 65 T 25 55 Z" />
                <path d="M 60 25 Q 70 30 75 20 T 90 35 T 80 50 T 65 40 Z" />
                <path d="M 45 60 Q 55 70 50 85 T 35 90 T 30 75 Z" />
                <path d="M 65 65 Q 75 60 85 70 T 80 85 T 60 75 Z" />
              </svg>
              
              {/* Atmosphere glow overlay */}
              <div className="absolute inset-0 rounded-full shadow-[inset_15px_15px_30px_rgba(255,255,255,0.25),inset_-15px_-15px_30px_rgba(0,0,0,0.6)]"></div>
            </div>

            {/* Floating green bubble containing "CO₂" */}
            <div className="absolute top-8 right-8 bg-gradient-to-tr from-emerald-500 to-teal-500 text-white font-extrabold text-sm px-4 py-2.5 rounded-2xl shadow-xl shadow-teal-500/20 border border-white/30 backdrop-blur-md flex items-center justify-center gap-1.5 animate-float" style={{ animationDelay: '1.5s' }}>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-300 animate-ping"></span>
              CO₂
            </div>
            
            {/* Floating green bubble for credits */}
            <div className="absolute bottom-6 left-4 bg-white/80 text-teal-800 font-extrabold text-xs px-3.5 py-2 rounded-2xl shadow-lg border border-white/50 backdrop-blur-md flex items-center justify-center gap-1.5 animate-float" style={{ animationDelay: '3s' }}>
              ⚡ +150 Credits
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Impact Stats Row */}
      <div className="w-full glass-panel border-white/40 p-6 rounded-3xl mt-auto shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-slate-200/50">
          
          <div className="text-center md:px-4 flex flex-col justify-center items-center py-2 md:py-0">
            <span className="text-xs font-extrabold uppercase tracking-widest text-slate-500 mb-1">Total Impact</span>
            <span className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-teal-700 to-emerald-600 bg-clip-text text-transparent">
              2,420,580
            </span>
            <span className="text-xs font-bold text-slate-500">KG CO₂ SAVED</span>
          </div>

          <div className="text-center md:px-4 flex flex-col justify-center items-center py-4 md:py-0">
            <span className="text-xs font-extrabold uppercase tracking-widest text-slate-500 mb-1">Community Size</span>
            <span className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-teal-700 to-emerald-600 bg-clip-text text-transparent">
              52,840
            </span>
            <span className="text-xs font-bold text-slate-500">ECO HEROES</span>
          </div>

          <div className="text-center md:px-4 flex flex-col justify-center items-center py-2 md:py-0">
            <span className="text-xs font-extrabold uppercase tracking-widest text-slate-500 mb-1">Active Trips logged</span>
            <span className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-teal-700 to-emerald-600 bg-clip-text text-transparent">
              186,204
            </span>
            <span className="text-xs font-bold text-slate-500">GREEN COMMUTES</span>
          </div>

        </div>
      </div>
    </div>
  );
}
