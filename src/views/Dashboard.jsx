import React, { useState } from 'react';
import { 
  TrendingDown, 
  IndianRupee, 
  Flame, 
  Trophy, 
  Lightbulb, 
  ChevronRight, 
  ArrowDownRight, 
  ArrowUpRight 
} from 'lucide-react';

export default function Dashboard({ onViewChange, userProfile }) {
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [hoveredBar, setHoveredBar] = useState(null);

  // Carbon trend data (Mon-Sun)
  const carbonTrendData = [
    { day: 'Mon', value: 1.2 },
    { day: 'Tue', value: 2.5 },
    { day: 'Wed', value: 1.8 },
    { day: 'Thu', value: 3.6 },
    { day: 'Fri', value: 2.1 },
    { day: 'Sat', value: 4.8 },
    { day: 'Sun', value: 1.5 }
  ];

  // Weekly activity data (Mon-Sun distance in km)
  const activityData = [
    { day: 'Mon', distance: 8 },
    { day: 'Tue', distance: 16 },
    { day: 'Wed', distance: 11 },
    { day: 'Thu', distance: 24 },
    { day: 'Fri', distance: 14 },
    { day: 'Sat', distance: 32 },
    { day: 'Sun', distance: 6 }
  ];

  // SVG Spline Chart Constants
  const splineWidth = 420;
  const splineHeight = 130;
  const padding = { left: 30, right: 15, top: 15, bottom: 25 };
  
  // Calculate SVG Coordinates for spline
  const maxCarbonVal = 6;
  const getX = (index) => padding.left + (index * (splineWidth - padding.left - padding.right) / (carbonTrendData.length - 1));
  const getY = (value) => splineHeight - padding.bottom - (value * (splineHeight - padding.top - padding.bottom) / maxCarbonVal);

  const points = carbonTrendData.map((d, i) => `${getX(i)},${getY(d.value)}`).join(' ');
  
  // Area path
  const areaPoints = `${getX(0)},${splineHeight - padding.bottom} ${points} ${getX(carbonTrendData.length - 1)},${splineHeight - padding.bottom} Z`;

  // SVG Bar Chart Constants
  const barWidth = 420;
  const barHeight = 130;
  const maxDistanceVal = 35;
  const getBarX = (index) => padding.left + (index * (barWidth - padding.left - padding.right) / activityData.length);
  const getBarY = (value) => barHeight - padding.bottom - (value * (barHeight - padding.top - padding.bottom) / maxDistanceVal);

  // Donut Gauge math for Credit Score (782 out of 1000)
  const score = 782;
  const maxScore = 1000;
  const radius = 65;
  const strokeWidth = 14;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / maxScore) * circumference;

  return (
    <div className="w-full min-h-screen py-6 px-4 md:px-8 space-y-6 animate-slide-in">
      
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight flex items-center gap-2">
            Hello, {userProfile.name} 👋
          </h1>
          <p className="text-sm font-semibold text-slate-500">Here's your green impact this week.</p>
        </div>
        
        {/* Date Display */}
        <div className="glass-panel px-4 py-2 rounded-2xl border-white/50 text-xs font-bold text-slate-500 shadow-sm flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-teal-500"></span>
          June 6, 2026
        </div>
      </div>

      {/* Top Row KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Carbon Saved Card */}
        <div className="glass-card p-5 rounded-2xl border-white/50 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Carbon Saved</span>
            <div className="bg-emerald-500/10 p-2 rounded-xl text-emerald-600">
              <TrendingDown className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-extrabold text-slate-800">{userProfile.carbonSaved} kg</h3>
            <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold bg-emerald-500/10 w-fit px-2 py-0.5 rounded-lg">
              <span className="text-[10px]">↓</span> 23% vs last week
            </div>
          </div>
        </div>

        {/* Fuel Savings Card */}
        <div className="glass-card p-5 rounded-2xl border-white/50 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Fuel Savings</span>
            <div className="bg-teal-500/10 p-2 rounded-xl text-teal-600">
              <IndianRupee className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-extrabold text-slate-800">₹{userProfile.fuelSavings}</h3>
            <div className="flex items-center gap-1 text-teal-600 text-xs font-bold bg-teal-500/10 w-fit px-2 py-0.5 rounded-lg">
              <span className="text-[10px]">↑</span> ₹220 this week
            </div>
          </div>
        </div>

        {/* Green Streak Card */}
        <div className="glass-card p-5 rounded-2xl border-white/50 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Green Streak</span>
            <div className="bg-orange-500/10 p-2 rounded-xl text-orange-500">
              <Flame className="w-5 h-5 fill-orange-500/10" />
            </div>
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-extrabold text-slate-800">{userProfile.streak} days</h3>
            <div className="flex items-center gap-1 text-orange-600 text-xs font-bold bg-orange-500/10 w-fit px-2 py-0.5 rounded-lg">
              ✨ personal best badge
            </div>
          </div>
        </div>

        {/* Rank Card */}
        <div className="glass-card p-5 rounded-2xl border-white/50 shadow-sm relative overflow-hidden group">
          <div className="flex justify-between items-start mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Leaderboard Rank</span>
            <div className="bg-amber-500/10 p-2 rounded-xl text-amber-600">
              <Trophy className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-extrabold text-slate-800">{userProfile.rank}</h3>
            <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold bg-emerald-500/10 w-fit px-2 py-0.5 rounded-lg">
              <span className="text-[10px]">↑</span> 4 places this week
            </div>
          </div>
        </div>

      </div>

      {/* Main Content Layout (Two Columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column (Charts) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Carbon Footprint Trend spline area chart */}
          <div className="glass-card p-5 rounded-3xl border-white/50 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-800">Carbon footprint trend</h3>
                <p className="text-[11px] font-semibold text-slate-400">Daily CO₂ saved (kg)</p>
              </div>
              <div className="flex gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 bg-emerald-500/10 px-2 py-1 rounded-xl">
                  Average: 2.6 kg
                </span>
              </div>
            </div>
            
            <div className="relative w-full h-[140px] flex justify-center">
              <svg 
                viewBox={`0 0 ${splineWidth} ${splineHeight}`} 
                className="w-full h-full overflow-visible"
              >
                <defs>
                  {/* Spline Area Gradient */}
                  <linearGradient id="splineGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0.00" />
                  </linearGradient>
                </defs>

                {/* Horizontal Guide Lines */}
                <line x1={padding.left} y1={getY(0)} x2={splineWidth - padding.right} y2={getY(0)} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                <line x1={padding.left} y1={getY(2)} x2={splineWidth - padding.right} y2={getY(2)} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                <line x1={padding.left} y1={getY(4)} x2={splineWidth - padding.right} y2={getY(4)} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                
                {/* Y Axis Labels */}
                <text x={padding.left - 8} y={getY(0) + 4} textAnchor="end" className="text-[9px] fill-slate-400 font-bold">0</text>
                <text x={padding.left - 8} y={getY(2) + 4} textAnchor="end" className="text-[9px] fill-slate-400 font-bold">2k</text>
                <text x={padding.left - 8} y={getY(4) + 4} textAnchor="end" className="text-[9px] fill-slate-400 font-bold">4k</text>

                {/* Filled Area */}
                <polygon points={areaPoints} fill="url(#splineGradient)" />

                {/* Spline Line */}
                <polyline
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="3.5"
                  points={points}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Interaction points */}
                {carbonTrendData.map((d, i) => (
                  <g key={i}>
                    <circle
                      cx={getX(i)}
                      cy={getY(d.value)}
                      r={hoveredPoint === i ? "6" : "4"}
                      fill={hoveredPoint === i ? "#059669" : "#10b981"}
                      stroke="#ffffff"
                      strokeWidth="2.5"
                      className="cursor-pointer transition-all duration-150"
                      onMouseEnter={() => setHoveredPoint(i)}
                      onMouseLeave={() => setHoveredPoint(null)}
                    />
                    {hoveredPoint === i && (
                      <g>
                        {/* Tooltip Background */}
                        <rect
                          x={getX(i) - 30}
                          y={getY(d.value) - 34}
                          width="60"
                          height="20"
                          rx="6"
                          fill="#1e293b"
                          className="shadow-md"
                        />
                        {/* Tooltip Text */}
                        <text
                          x={getX(i)}
                          y={getY(d.value) - 21}
                          textAnchor="middle"
                          fill="#ffffff"
                          className="text-[9px] font-extrabold"
                        >
                          {d.value} kg
                        </text>
                      </g>
                    )}
                  </g>
                ))}

                {/* X Axis Labels */}
                {carbonTrendData.map((d, i) => (
                  <text
                    key={i}
                    x={getX(i)}
                    y={splineHeight - 5}
                    textAnchor="middle"
                    className="text-[10px] fill-slate-500 font-semibold"
                  >
                    {d.day}
                  </text>
                ))}
              </svg>
            </div>
          </div>

          {/* Weekly Activity bar chart */}
          <div className="glass-card p-5 rounded-3xl border-white/50 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-800">Weekly activity</h3>
                <p className="text-[11px] font-semibold text-slate-400">Distance traveled (km)</p>
              </div>
              <span className="text-xs font-bold text-teal-700 bg-teal-500/10 px-2 py-1 rounded-xl">
                Total: 125 km
              </span>
            </div>

            <div className="relative w-full h-[140px] flex justify-center">
              <svg 
                viewBox={`0 0 ${barWidth} ${barHeight}`} 
                className="w-full h-full overflow-visible"
              >
                {/* Horizontal Guide Lines */}
                <line x1={padding.left} y1={getBarY(0)} x2={barWidth - padding.right} y2={getBarY(0)} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                <line x1={padding.left} y1={getBarY(15)} x2={barWidth - padding.right} y2={getBarY(15)} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
                <line x1={padding.left} y1={getBarY(30)} x2={barWidth - padding.right} y2={getBarY(30)} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />

                {/* Y Axis Labels */}
                <text x={padding.left - 8} y={getBarY(0) + 4} textAnchor="end" className="text-[9px] fill-slate-400 font-bold">0</text>
                <text x={padding.left - 8} y={getBarY(15) + 4} textAnchor="end" className="text-[9px] fill-slate-400 font-bold">15</text>
                <text x={padding.left - 8} y={getBarY(30) + 4} textAnchor="end" className="text-[9px] fill-slate-400 font-bold">30</text>

                {/* Bars */}
                {activityData.map((d, i) => {
                  const x = getBarX(i) + 10;
                  const y = getBarY(d.distance);
                  const barHeightVal = getBarY(0) - y;
                  const width = 24;

                  return (
                    <g key={i}>
                      <rect
                        x={x}
                        y={y}
                        width={width}
                        height={barHeightVal}
                        rx="5"
                        fill={hoveredBar === i ? "url(#tealBarHover)" : "url(#tealBar)"}
                        className="cursor-pointer transition-all duration-200"
                        onMouseEnter={() => setHoveredBar(i)}
                        onMouseLeave={() => setHoveredBar(null)}
                      />
                      {hoveredBar === i && (
                        <g>
                          {/* Tooltip Background */}
                          <rect
                            x={x + width/2 - 25}
                            y={y - 32}
                            width="50"
                            height="18"
                            rx="5"
                            fill="#1e293b"
                          />
                          {/* Tooltip Text */}
                          <text
                            x={x + width/2}
                            y={y - 20}
                            textAnchor="middle"
                            fill="#ffffff"
                            className="text-[9px] font-extrabold"
                          >
                            {d.distance} km
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}

                {/* Definitions for Gradients */}
                <defs>
                  <linearGradient id="tealBar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0d9488" />
                    <stop offset="100%" stopColor="#2dd4bf" />
                  </linearGradient>
                  <linearGradient id="tealBarHover" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0f766e" />
                    <stop offset="100%" stopColor="#0d9488" />
                  </linearGradient>
                </defs>

                {/* X Axis Labels */}
                {activityData.map((d, i) => (
                  <text
                    key={i}
                    x={getBarX(i) + 22}
                    y={barHeight - 5}
                    textAnchor="middle"
                    className="text-[10px] fill-slate-500 font-semibold"
                  >
                    {d.day}
                  </text>
                ))}
              </svg>
            </div>
          </div>

        </div>

        {/* Right Column (Credit Score & Tip) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Green Credit Score Donut Gauge */}
          <div className="glass-card p-6 rounded-3xl border-white/50 shadow-sm flex flex-col items-center text-center relative overflow-hidden group">
            {/* Background pattern */}
            <div className="absolute -left-16 -top-16 w-32 h-32 bg-emerald-100/30 rounded-full blur-2xl"></div>
            
            <h3 className="text-base font-bold text-slate-800 self-start mb-6">Green Credit Score</h3>
            
            {/* Donut Chart SVG */}
            <div className="relative flex justify-center items-center w-40 h-40">
              <svg className="w-full h-full transform -rotate-90">
                {/* Background Ring */}
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  stroke="#f1f5f9"
                  strokeWidth={strokeWidth}
                  fill="transparent"
                />
                {/* Score Progress Ring */}
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  stroke="url(#donutGradient)"
                  strokeWidth={strokeWidth}
                  fill="transparent"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
                
                <defs>
                  <linearGradient id="donutGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#2dd4bf" />
                    <stop offset="50%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#047857" />
                  </linearGradient>
                </defs>
              </svg>
              
              {/* Central Text */}
              <div className="absolute flex flex-col justify-center items-center">
                <span className="text-3xl font-extrabold text-slate-800 tracking-tight">{score}</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">out of 1000</span>
              </div>
            </div>

            {/* Subtext info */}
            <div className="mt-5 space-y-1 bg-gradient-to-tr from-emerald-500 to-teal-600 text-white py-2 px-4 rounded-2xl border border-white/20 shadow-md">
              <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-90">Current Level</span>
              <h4 className="text-sm font-extrabold">Eco Hero Level</h4>
            </div>

            <p className="text-xs font-semibold text-slate-500 mt-4 leading-relaxed max-w-[240px]">
              You're in the top <strong className="text-slate-800 font-bold">5%</strong> of campus commuters. Maintain your streak to unlock Silver tier rewards!
            </p>
          </div>

          {/* AI Tip of the Day Box */}
          <div className="glass-card p-5 rounded-3xl border-white/50 shadow-sm relative overflow-hidden group">
            {/* Animated background glow */}
            <div className="absolute right-0 top-0 w-24 h-24 bg-teal-400/15 rounded-full blur-xl group-hover:bg-teal-400/25 transition-all duration-500"></div>

            <div className="flex items-center gap-2.5 mb-3.5">
              <div className="p-2 rounded-xl bg-teal-500/10 text-teal-600">
                <Lightbulb className="w-5 h-5 text-teal-600 fill-teal-500/10" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800">AI Tip of the day</h4>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Personalized suggestion</p>
              </div>
            </div>

            <p className="text-sm font-semibold text-slate-600 leading-relaxed">
              "Skip your Friday solo drive - the 5:30 PM metro saves <strong className="text-teal-700 font-bold">4.2 kg CO₂</strong> and <strong className="text-teal-700 font-bold">₹720</strong> in fuel."
            </p>

            <button 
              onClick={() => onViewChange('ai-coach')}
              className="mt-4 w-full flex items-center justify-between px-4 py-2.5 bg-slate-100 hover:bg-teal-50 text-xs font-extrabold text-slate-700 hover:text-teal-700 rounded-xl transition-all group"
            >
              Ask EcoCoach for alternatives
              <ChevronRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
