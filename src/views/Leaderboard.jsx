import React, { useState } from 'react';
import { Trophy, Medal, Search, Flame, ArrowUpRight, ShieldAlert } from 'lucide-react';

export default function Leaderboard() {
  const [filter, setFilter] = useState('overall');
  const [searchQuery, setSearchQuery] = useState('');

  const podium = [
    { rank: 2, name: 'Priya Sharma', carbon: '41.5 kg', credits: '4,150', dept: 'Sciences', avatar: 'PS' },
    { rank: 1, name: 'Kabir Mehta', carbon: '48.2 kg', credits: '5,020', dept: 'Engineering', avatar: 'KM' },
    { rank: 3, name: 'Rohan Verma', carbon: '37.8 kg', credits: '3,800', dept: 'Design', avatar: 'RV' }
  ];

  const runners = [
    { rank: 4, name: 'Aditi Nair', carbon: '35.4 kg', credits: '3,540', dept: 'Arts', trend: 'up' },
    { rank: 5, name: 'Siddharth Sen', carbon: '32.1 kg', credits: '3,210', dept: 'Engineering', trend: 'down' },
    { rank: 6, name: 'Diya Kapoor', carbon: '31.5 kg', credits: '3,150', dept: 'Business', trend: 'up' },
    { rank: 7, name: 'Aarav Gupta', carbon: '30.2 kg', credits: '3,020', dept: 'Design', trend: 'up' },
    { rank: 8, name: 'Neha Reddy', carbon: '28.9 kg', credits: '2,890', dept: 'Sciences', trend: 'none' },
    { rank: 12, name: 'Manasa (You)', carbon: '17.2 kg', credits: '2,480', dept: 'Design', trend: 'up', isUser: true }
  ];

  const filteredRunners = runners.filter(r => 
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.dept.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full min-h-screen py-6 px-4 md:px-8 space-y-6 animate-slide-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
            Campus Leaderboard <Trophy className="w-6 h-6 text-amber-500 fill-amber-500/10" />
          </h1>
          <p className="text-sm font-semibold text-slate-500">See who's leading the race for a lighter footprint.</p>
        </div>

        {/* Tab Filters */}
        <div className="glass-panel p-1 rounded-2xl border-white/50 flex gap-1 shadow-sm">
          {['overall', 'departments', 'streaks'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`
                px-4 py-1.5 text-xs font-bold rounded-xl capitalize cursor-pointer transition-all duration-200
                ${filter === tab 
                  ? 'bg-gradient-to-r from-teal-600 to-teal-500 text-white shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700 hover:bg-white/40'
                }
              `}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Podium Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end max-w-4xl mx-auto pt-6">
        
        {/* Silver Rank 2 */}
        <div className="glass-card p-5 rounded-3xl border-white/50 shadow-sm flex flex-col items-center order-2 md:order-1 relative overflow-hidden group">
          <div className="absolute top-3 left-3 bg-slate-100 text-slate-500 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs">
            2
          </div>
          
          <div className="w-16 h-16 rounded-full bg-slate-200 border-2 border-slate-300 flex items-center justify-center font-extrabold text-slate-700 shadow-sm mb-3">
            {podium[0].avatar}
          </div>

          <h3 className="text-sm font-extrabold text-slate-800">{podium[0].name}</h3>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{podium[0].dept}</span>

          <div className="mt-4 py-2 px-4 bg-slate-100/50 rounded-2xl text-center w-full">
            <span className="text-xs font-extrabold text-teal-700">{podium[0].carbon} saved</span>
            <p className="text-[9px] font-bold text-slate-500 mt-0.5">{podium[0].credits} credits</p>
          </div>
        </div>

        {/* Gold Rank 1 */}
        <div className="glass-card p-6 rounded-3xl border-white/60 shadow-lg flex flex-col items-center order-1 md:order-2 relative overflow-hidden group border-amber-500/25 md:mb-6">
          <div className="absolute top-3 left-3 bg-amber-500 text-white w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shadow-sm">
            1
          </div>
          
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-400 to-yellow-500 border-4 border-white flex items-center justify-center font-extrabold text-white shadow-md shadow-amber-500/10 mb-3 relative animate-float-slow">
            {podium[1].avatar}
          </div>

          <h3 className="text-base font-extrabold text-slate-800">{podium[1].name}</h3>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{podium[1].dept}</span>

          <div className="mt-4 py-3 px-4 bg-gradient-to-tr from-amber-500 to-amber-600 text-white rounded-2xl text-center w-full shadow-md shadow-amber-500/15">
            <span className="text-xs font-extrabold">{podium[1].carbon} saved</span>
            <p className="text-[9px] font-bold text-amber-100 mt-0.5">{podium[1].credits} credits</p>
          </div>
        </div>

        {/* Bronze Rank 3 */}
        <div className="glass-card p-5 rounded-3xl border-white/50 shadow-sm flex flex-col items-center order-3 relative overflow-hidden group">
          <div className="absolute top-3 left-3 bg-amber-700/10 text-amber-800 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs">
            3
          </div>
          
          <div className="w-16 h-16 rounded-full bg-amber-100 border-2 border-amber-200 flex items-center justify-center font-extrabold text-amber-800 shadow-sm mb-3">
            {podium[2].avatar}
          </div>

          <h3 className="text-sm font-extrabold text-slate-800">{podium[2].name}</h3>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{podium[2].dept}</span>

          <div className="mt-4 py-2 px-4 bg-slate-100/50 rounded-2xl text-center w-full">
            <span className="text-xs font-extrabold text-teal-700">{podium[2].carbon} saved</span>
            <p className="text-[9px] font-bold text-slate-500 mt-0.5">{podium[2].credits} credits</p>
          </div>
        </div>

      </div>

      {/* Ranks Table Section */}
      <div className="glass-card rounded-3xl border-white/50 p-6 shadow-sm max-w-4xl mx-auto space-y-4">
        
        {/* Table Search bar */}
        <div className="flex items-center gap-3 bg-white/70 rounded-2xl px-4 py-2.5 border border-slate-200/50 max-w-md">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search classmate or department..."
            className="w-full text-xs font-bold text-slate-700 bg-transparent placeholder-slate-400 focus:outline-none"
          />
        </div>

        {/* Ranks List */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest border-b border-slate-200/50">
                <th className="pb-3 pl-3">Rank</th>
                <th className="pb-3">Commuter</th>
                <th className="pb-3">Department</th>
                <th className="pb-3 text-right">CO₂ Saved</th>
                <th className="pb-3 text-right pr-3">Credits</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRunners.map((runner) => (
                <tr 
                  key={runner.rank}
                  className={`
                    text-xs font-bold transition-all
                    ${runner.isUser 
                      ? 'bg-teal-500/10 text-teal-900 border border-teal-500/30 shadow-[0_0_8px_rgba(20,184,166,0.1)] rounded-xl' 
                      : 'text-slate-700 hover:bg-slate-50/50'
                    }
                  `}
                >
                  <td className="py-4 pl-3">
                    <span className="flex items-center gap-1.5">
                      #{runner.rank}
                      {runner.trend === 'up' && <ArrowUpRight className="w-3.5 h-3.5 text-emerald-500" />}
                    </span>
                  </td>
                  <td className="py-4 font-extrabold">
                    {runner.name}
                  </td>
                  <td className="py-4 text-slate-500 font-semibold">
                    {runner.dept}
                  </td>
                  <td className="py-4 text-right text-emerald-600 font-extrabold">
                    {runner.carbon}
                  </td>
                  <td className="py-4 text-right pr-3 font-extrabold text-teal-800">
                    {runner.credits}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}
