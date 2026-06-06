import React, { useState } from 'react';
import { 
  Percent, 
  Leaf, 
  IndianRupee, 
  Calendar, 
  TrendingDown, 
  Compass,
  ArrowUpRight 
} from 'lucide-react';

export default function Analytics() {
  const [hoveredLinePoint, setHoveredLinePoint] = useState(null);
  const [hoveredAreaPoint, setHoveredAreaPoint] = useState(null);

  // Line Chart Data: Footprint vs Campus Average (Jan - Jul in kg/week)
  const lineChartData = [
    { month: 'Jan', you: 14.5, campus: 12.2 },
    { month: 'Feb', you: 12.8, campus: 12.0 },
    { month: 'Mar', you: 11.2, campus: 11.8 },
    { month: 'Apr', you: 9.8, campus: 11.5 },
    { month: 'May', you: 8.1, campus: 11.1 },
    { month: 'Jun', you: 6.4, campus: 10.8 },
    { month: 'Jul', you: 5.2, campus: 10.4 }
  ];

  // Cumulative CO2 saved over 8 weeks (kg)
  const areaChartData = [
    { week: 'W1', value: 20 },
    { week: 'W2', value: 45 },
    { week: 'W3', value: 70 },
    { week: 'W4', value: 95 },
    { week: 'W5', value: 120 },
    { week: 'W6', value: 148 },
    { week: 'W7', value: 170 },
    { week: 'W8', value: 184 }
  ];

  // Travel Split Donut Details
  // Metro 38%, Bus 28%, Carpool 19%, Cycling 11%, Walking 4%
  const donutData = [
    { label: 'Metro', percentage: 38, color: '#0d9488' }, // Teal 600
    { label: 'Bus', percentage: 28, color: '#10b981' },   // Emerald 500
    { label: 'Carpool', percentage: 19, color: '#38bdf8' }, // Sky 400
    { label: 'Cycling', percentage: 11, color: '#fbbf24' }, // Amber 400
    { label: 'Walking', percentage: 4, color: '#f43f5e' }   // Rose 500
  ];

  // Line Chart SVG math
  const lineWidth = 420;
  const lineHeight = 160;
  const padding = { left: 30, right: 15, top: 15, bottom: 25 };
  const maxVal = 16;

  const getX = (index) => padding.left + (index * (lineWidth - padding.left - padding.right) / (lineChartData.length - 1));
  const getY = (value) => lineHeight - padding.bottom - (value * (lineHeight - padding.top - padding.bottom) / maxVal);

  const youPoints = lineChartData.map((d, i) => `${getX(i)},${getY(d.you)}`).join(' ');
  const campusPoints = lineChartData.map((d, i) => `${getX(i)},${getY(d.campus)}`).join(' ');

  // Donut Chart SVG math
  const radius = 50;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius; // ~314.16

  // Cumulative Area Chart SVG math
  const areaWidth = 880;
  const areaHeight = 150;
  const maxAreaVal = 200;

  const getAreaX = (index) => padding.left + (index * (areaWidth - padding.left - padding.right) / (areaChartData.length - 1));
  const getAreaY = (value) => areaHeight - padding.bottom - (value * (areaHeight - padding.top - padding.bottom) / maxAreaVal);

  const areaLinePoints = areaChartData.map((d, i) => `${getAreaX(i)},${getAreaY(d.value)}`).join(' ');
  const areaFillPoints = `${getAreaX(0)},${areaHeight - padding.bottom} ${areaLinePoints} ${getAreaX(areaChartData.length - 1)},${areaHeight - padding.bottom} Z`;

  // Calculate cumulative offset values for donut segments
  let currentOffset = 0;

  return (
    <div className="w-full min-h-screen py-6 px-4 md:px-8 space-y-6 animate-slide-in">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Analytics</h1>
        <p className="text-sm font-semibold text-slate-500">The story of your carbon journey.</p>
      </div>

      {/* Summary Row containing 4 rounded cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Metric 1 */}
        <div className="glass-card p-5 rounded-2xl border-white/50 shadow-sm flex items-center gap-4">
          <div className="bg-emerald-500/10 p-3 rounded-2xl text-emerald-600">
            <Percent className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">6-Mo CO₂ Reduction</span>
            <h3 className="text-lg font-extrabold text-slate-800">48% vs baseline</h3>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="glass-card p-5 rounded-2xl border-white/50 shadow-sm flex items-center gap-4">
          <div className="bg-teal-500/10 p-3 rounded-2xl text-teal-600">
            <Leaf className="w-6 h-6 fill-teal-500/10" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Saved</span>
            <h3 className="text-lg font-extrabold text-slate-800">184 kg all-time CO₂</h3>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="glass-card p-5 rounded-2xl border-white/50 shadow-sm flex items-center gap-4">
          <div className="bg-teal-500/10 p-3 rounded-2xl text-teal-600">
            <IndianRupee className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Fuel Saved</span>
            <h3 className="text-lg font-extrabold text-slate-800">₹8,420 across 6 mo</h3>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="glass-card p-5 rounded-2xl border-white/50 shadow-sm flex items-center gap-4">
          <div className="bg-orange-500/10 p-3 rounded-2xl text-orange-500">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Active Days</span>
            <h3 className="text-lg font-extrabold text-slate-800">156 (86% consistency)</h3>
          </div>
        </div>

      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left: Line Chart Comparing you and campus average (Col span 7) */}
        <div className="lg:col-span-7 glass-card p-5 rounded-3xl border-white/50 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-slate-800">Carbon footprint vs campus average</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Monthly comparison (kg/week)</p>
            </div>
            {/* Chart Legend */}
            <div className="flex gap-4 text-xs font-bold">
              <span className="flex items-center gap-1.5 text-emerald-600">
                <span className="w-3 h-1 bg-emerald-500 rounded"></span>
                You
              </span>
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="w-3 h-1 border-t-2 border-dashed border-slate-400"></span>
                Campus Avg
              </span>
            </div>
          </div>

          <div className="relative w-full h-[180px] flex justify-center">
            <svg 
              viewBox={`0 0 ${lineWidth} ${lineHeight}`} 
              className="w-full h-full overflow-visible"
            >
              {/* Horizontal Guidelines */}
              <line x1={padding.left} y1={getY(0)} x2={lineWidth - padding.right} y2={getY(0)} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
              <line x1={padding.left} y1={getY(5)} x2={lineWidth - padding.right} y2={getY(5)} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
              <line x1={padding.left} y1={getY(10)} x2={lineWidth - padding.right} y2={getY(10)} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
              <line x1={padding.left} y1={getY(15)} x2={lineWidth - padding.right} y2={getY(15)} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />

              {/* Y Axis Labels */}
              <text x={padding.left - 8} y={getY(0) + 3} textAnchor="end" className="text-[9px] fill-slate-400 font-bold">0</text>
              <text x={padding.left - 8} y={getY(5) + 3} textAnchor="end" className="text-[9px] fill-slate-400 font-bold">5</text>
              <text x={padding.left - 8} y={getY(10) + 3} textAnchor="end" className="text-[9px] fill-slate-400 font-bold">10</text>
              <text x={padding.left - 8} y={getY(15) + 3} textAnchor="end" className="text-[9px] fill-slate-400 font-bold">15</text>

              {/* Campus Avg Line (Dotted) */}
              <polyline
                fill="none"
                stroke="#94a3b8"
                strokeWidth="2.5"
                strokeDasharray="4 4"
                points={campusPoints}
              />

              {/* Your Line (Solid Green) */}
              <polyline
                fill="none"
                stroke="#10b981"
                strokeWidth="3.5"
                points={youPoints}
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Interactive nodes */}
              {lineChartData.map((d, i) => (
                <g key={i}>
                  <circle
                    cx={getX(i)}
                    cy={getY(d.you)}
                    r={hoveredLinePoint === i ? "6" : "4"}
                    fill={hoveredLinePoint === i ? "#059669" : "#10b981"}
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    className="cursor-pointer transition-all duration-150"
                    onMouseEnter={() => setHoveredLinePoint(i)}
                    onMouseLeave={() => setHoveredLinePoint(null)}
                  />
                  {hoveredLinePoint === i && (
                    <g>
                      {/* Tooltip background */}
                      <rect
                        x={getX(i) - 45}
                        y={getY(d.you) - 34}
                        width="90"
                        height="20"
                        rx="6"
                        fill="#1e293b"
                      />
                      {/* Tooltip Text */}
                      <text
                        x={getX(i)}
                        y={getY(d.you) - 21}
                        textAnchor="middle"
                        fill="#ffffff"
                        className="text-[9px] font-extrabold"
                      >
                        You: {d.you} kg | Avg: {d.campus}
                      </text>
                    </g>
                  )}
                </g>
              ))}

              {/* X Axis Labels */}
              {lineChartData.map((d, i) => (
                <text
                  key={i}
                  x={getX(i)}
                  y={lineHeight - 4}
                  textAnchor="middle"
                  className="text-[10px] fill-slate-500 font-semibold"
                >
                  {d.month}
                </text>
              ))}
            </svg>
          </div>
        </div>

        {/* Right: Travel Mode Split Donut Chart (Col span 5) */}
        <div className="lg:col-span-5 glass-card p-5 rounded-3xl border-white/50 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-800">Travel mode split</h3>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Trip distribution percentages</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6 justify-center my-4">
            {/* SVG Donut */}
            <div className="relative w-36 h-36 flex-shrink-0">
              <svg className="w-full h-full transform -rotate-90">
                {donutData.map((slice, idx) => {
                  const percentageSize = slice.percentage;
                  const segmentStrokeLength = (percentageSize / 100) * circumference;
                  const segmentDashOffset = -currentOffset;
                  currentOffset += segmentStrokeLength;

                  return (
                    <circle
                      key={idx}
                      cx="72"
                      cy="72"
                      r={radius}
                      stroke={slice.color}
                      strokeWidth={strokeWidth}
                      fill="transparent"
                      strokeDasharray={`${segmentStrokeLength} ${circumference}`}
                      strokeDashoffset={segmentDashOffset}
                      className="transition-all duration-500 hover:opacity-85"
                    />
                  );
                })}
              </svg>
              {/* Inner Text */}
              <div className="absolute inset-0 flex flex-col justify-center items-center">
                <Compass className="w-6 h-6 text-slate-400" />
                <span className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">Modes</span>
              </div>
            </div>

            {/* Labels Legend */}
            <div className="space-y-1.5 w-full max-w-[150px]">
              {donutData.map((slice, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs font-bold">
                  <div className="flex items-center gap-2">
                    <span 
                      className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: slice.color }}
                    ></span>
                    <span className="text-slate-600 font-semibold">{slice.label}</span>
                  </div>
                  <span className="text-slate-800">{slice.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Section: Full-width smooth area fill chart tracking W1-W8 (kg) */}
      <div className="glass-card p-5 rounded-3xl border-white/50 shadow-sm space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-800">Cumulative CO₂ saved over the last 8 weeks (kg)</h3>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Steady growth trend</p>
        </div>

        <div className="relative w-full h-[150px] flex justify-center overflow-x-auto">
          <svg 
            viewBox={`0 0 ${areaWidth} ${areaHeight}`} 
            className="w-full min-w-[700px] h-full overflow-visible"
          >
            <defs>
              {/* Area spline gradient */}
              <linearGradient id="areaChartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.00" />
              </linearGradient>
            </defs>

            {/* Guidelines */}
            <line x1={padding.left} y1={getAreaY(0)} x2={areaWidth - padding.right} y2={getAreaY(0)} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
            <line x1={padding.left} y1={getAreaY(50)} x2={areaWidth - padding.right} y2={getAreaY(50)} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
            <line x1={padding.left} y1={getAreaY(100)} x2={areaWidth - padding.right} y2={getAreaY(100)} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
            <line x1={padding.left} y1={getAreaY(150)} x2={areaWidth - padding.right} y2={getAreaY(150)} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />
            <line x1={padding.left} y1={getAreaY(200)} x2={areaWidth - padding.right} y2={getAreaY(200)} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4" />

            {/* Y Axis Labels */}
            <text x={padding.left - 8} y={getAreaY(0) + 3} textAnchor="end" className="text-[9px] fill-slate-400 font-bold">0</text>
            <text x={padding.left - 8} y={getAreaY(50) + 3} textAnchor="end" className="text-[9px] fill-slate-400 font-bold">50</text>
            <text x={padding.left - 8} y={getAreaY(100) + 3} textAnchor="end" className="text-[9px] fill-slate-400 font-bold">100</text>
            <text x={padding.left - 8} y={getAreaY(150) + 3} textAnchor="end" className="text-[9px] fill-slate-400 font-bold">150</text>
            <text x={padding.left - 8} y={getAreaY(200) + 3} textAnchor="end" className="text-[9px] fill-slate-400 font-bold">200</text>

            {/* Area Fill */}
            <polygon points={areaFillPoints} fill="url(#areaChartGradient)" />

            {/* Spline Line */}
            <polyline
              fill="none"
              stroke="#0d9488"
              strokeWidth="3.5"
              points={areaLinePoints}
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Nodes */}
            {areaChartData.map((d, i) => (
              <g key={i}>
                <circle
                  cx={getAreaX(i)}
                  cy={getAreaY(d.value)}
                  r={hoveredAreaPoint === i ? "6" : "4"}
                  fill={hoveredAreaPoint === i ? "#0f766e" : "#0d9488"}
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  className="cursor-pointer transition-all duration-150"
                  onMouseEnter={() => setHoveredAreaPoint(i)}
                  onMouseLeave={() => setHoveredAreaPoint(null)}
                />
                {hoveredAreaPoint === i && (
                  <g>
                    {/* Tooltip background */}
                    <rect
                      x={getAreaX(i) - 30}
                      y={getAreaY(d.value) - 34}
                      width="60"
                      height="20"
                      rx="6"
                      fill="#1e293b"
                    />
                    {/* Tooltip Text */}
                    <text
                      x={getAreaX(i)}
                      y={getAreaY(d.value) - 21}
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
            {areaChartData.map((d, i) => (
              <text
                key={i}
                x={getAreaX(i)}
                y={areaHeight - 4}
                textAnchor="middle"
                className="text-[10px] fill-slate-500 font-semibold"
              >
                {d.week}
              </text>
            ))}
          </svg>
        </div>
      </div>

    </div>
  );
}
