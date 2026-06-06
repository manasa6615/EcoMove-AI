import React from 'react';
import { 
  LayoutDashboard, 
  Bot, 
  Route, 
  Gift, 
  Trophy, 
  TrendingUp, 
  Leaf, 
  Menu, 
  X,
  Users
} from 'lucide-react';

export default function Sidebar({ activeView, onViewChange, credits, sidebarOpen, setSidebarOpen }) {
  const navItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'ai-coach', name: 'AI Coach', icon: Bot },
    { id: 'commute', name: 'Commute', icon: Route },
    { id: 'rewards', name: 'Rewards', icon: Gift },
    { id: 'leaderboard', name: 'Leaderboard', icon: Trophy },
    { id: 'analytics', name: 'Analytics', icon: TrendingUp },
  ];

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden w-full glass-panel h-16 fixed top-0 left-0 z-40 flex items-center justify-between px-6">
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onViewChange('home')}
        >
          <div className="bg-teal-500/10 p-2 rounded-xl border border-teal-500/20 text-teal-600 animate-float-slow">
            <Leaf className="w-6 h-6 fill-teal-500/20" />
          </div>
          <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-teal-700 via-emerald-600 to-teal-800 bg-clip-text text-transparent">
            EcoMove <span className="text-teal-500">AI</span>
          </span>
        </div>
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 text-slate-700 hover:text-teal-600 hover:bg-white/50 rounded-xl transition-all"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Sidebar Container */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-72 glass-panel border-r border-white/20 p-6 flex flex-col justify-between transition-transform duration-300 ease-in-out lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:relative lg:flex lg:h-screen lg:w-72
      `}>
        <div>
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer py-4 px-2 mb-8 hidden lg:flex"
            onClick={() => onViewChange('home')}
          >
            <div className="bg-gradient-to-tr from-emerald-400 to-teal-500 p-2.5 rounded-2xl border border-white/40 text-white shadow-md shadow-teal-500/10 animate-float-slow">
              <Leaf className="w-6 h-6 fill-white/20" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-800 bg-clip-text text-transparent">
                EcoMove <span className="bg-gradient-to-r from-teal-600 to-emerald-500 bg-clip-text text-transparent">AI</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold -mt-0.5">Mobility Platform</span>
            </div>
          </div>

          <div className="lg:hidden h-16"></div> {/* Spacer for mobile */}

          {/* Navigation Items */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onViewChange(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 group
                    ${isActive 
                      ? 'bg-gradient-to-r from-teal-600/90 to-emerald-600/90 text-white shadow-lg shadow-teal-600/15 border border-teal-500/20' 
                      : 'text-slate-600 hover:text-teal-700 hover:bg-white/60 hover:border-white/50 border border-transparent'
                    }
                  `}
                >
                  <Icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-teal-600'}`} />
                  {item.name}
                  {item.id === 'rewards' && credits > 0 && (
                    <span className={`ml-auto px-2 py-0.5 text-[10px] font-bold rounded-full ${isActive ? 'bg-white text-teal-800' : 'bg-teal-500/10 text-teal-700'}`}>
                      {credits} pts
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Sidebar Widget */}
        <div className="mt-auto pt-6">
          <div className="glass-card p-4 rounded-2xl border border-white/50 bg-white/75 shadow-sm relative overflow-hidden group">
            {/* Soft decorative light blob inside the widget */}
            <div className="absolute -right-6 -bottom-6 w-20 h-20 rounded-full bg-teal-400/20 blur-xl group-hover:bg-teal-400/30 transition-all duration-500"></div>
            
            <div className="flex items-center gap-2.5 mb-2.5">
              <div className="p-1.5 rounded-lg bg-teal-500/10 text-teal-600">
                <Users className="w-4 h-4" />
              </div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Community Goal</h4>
            </div>
            
            <div className="relative">
              <div className="flex justify-between items-baseline mb-1">
                <span className="text-sm font-extrabold text-slate-800">Campus Active</span>
                <span className="text-xs font-bold text-teal-600 bg-teal-500/10 px-1.5 py-0.5 rounded">68%</span>
              </div>
              <div className="w-full bg-slate-200/80 rounded-full h-2 overflow-hidden mb-2">
                <div 
                  className="bg-gradient-to-r from-teal-500 to-emerald-500 h-full rounded-full transition-all duration-1000 ease-out shadow-[0_0_8px_rgba(20,184,166,0.3)]"
                  style={{ width: '68%' }}
                ></div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                <strong className="text-slate-800 font-bold">14,280 kg CO₂</strong> saved together
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile backdrop shadow when menu is open */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/35 backdrop-blur-sm z-20 lg:hidden"
        ></div>
      )}
    </>
  );
}
