import React, { useState } from 'react';
import { 
  Footprints, 
  Bike, 
  Bus, 
  Train, 
  Users, 
  Car, 
  Plus, 
  Milestone, 
  Trees, 
  History,
  CheckCircle2
} from 'lucide-react';

export default function CommuteTracker({ onLogCommute, recentTrips }) {
  const [selectedMode, setSelectedMode] = useState('walking');
  const [distance, setDistance] = useState(7);
  const [showToast, setShowToast] = useState(false);

  const modes = [
    { id: 'walking', name: 'Walking', icon: Footprints, emissionRate: 0.00, label: 'Zero emission' },
    { id: 'cycling', name: 'Cycling', icon: Bike, emissionRate: 0.00, label: 'Zero emission' },
    { id: 'bus', name: 'Bus', icon: Bus, emissionRate: 0.06, label: '0.06 kg/km' },
    { id: 'metro', name: 'Metro', icon: Train, emissionRate: 0.03, label: '0.03 kg/km' },
    { id: 'carpool', name: 'Carpool', icon: Users, emissionRate: 0.08, label: '0.08 kg/km' },
    { id: 'private', name: 'Private Vehicle', icon: Car, emissionRate: 0.21, label: '0.21 kg/km' },
  ];

  const activeMode = modes.find(m => m.id === selectedMode);
  
  // Math Calculations
  const privateBaseline = 0.21; // kg/km for driving alone
  const tripEmitted = (distance * activeMode.emissionRate).toFixed(2);
  const baselineEmitted = (distance * privateBaseline).toFixed(2);
  const savedCo2 = (baselineEmitted - tripEmitted).toFixed(2);

  // Milestone copy generator
  const getMilestoneCopy = (saved) => {
    const s = parseFloat(saved);
    if (s <= 0) return "No carbon saved on private driving logs.";
    if (s < 0.5) return `You saved ${s} kg CO₂ - enough to run an LED lightbulb for 48 hours!`;
    if (s < 1.0) return `You saved ${s} kg CO₂ - equal to charging your smartphone 120 times!`;
    if (s < 2.0) return `You saved ${s} kg CO₂ - planting half a tree seedling!`;
    return `You saved ${s} kg CO₂ - planting one whole tree seedling!`;
  };

  const handleLog = () => {
    const trip = {
      id: Date.now(),
      mode: activeMode.name,
      distance: `${distance} km`,
      saved: `${savedCo2} kg saved`,
      credits: 15,
      timestamp: 'Just now'
    };
    onLogCommute(trip);
    
    // Show Toast
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  return (
    <div className="w-full min-h-screen py-6 px-4 md:px-8 space-y-6 animate-slide-in relative">
      
      {/* Dynamic Success Toast */}
      {showToast && (
        <div className="fixed bottom-6 right-6 z-50 glass-card bg-emerald-900/90 text-white px-6 py-4 rounded-2xl shadow-xl shadow-emerald-900/20 border border-emerald-400/30 flex items-center gap-3 animate-float duration-300">
          <CheckCircle2 className="w-6 h-6 text-emerald-400 fill-emerald-900/20" />
          <div>
            <h4 className="text-sm font-bold">Commute Logged!</h4>
            <p className="text-xs text-emerald-200">Earned +15 Credits • Saved {savedCo2} kg CO₂</p>
          </div>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Commute Tracker</h1>
        <p className="text-sm font-semibold text-slate-500">Log a trip and watch your impact in real time.</p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Left Column: Form Controls (Col span 7) */}
        <div className="lg:col-span-7 space-y-6 flex flex-col justify-between glass-card p-6 rounded-3xl border-white/50 shadow-sm">
          
          <div className="space-y-6">
            {/* Choose Mode Heading */}
            <div>
              <h3 className="text-base font-bold text-slate-800 mb-1">Choose your mode</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select transport option</p>
            </div>

            {/* Interactive Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              {modes.map((mode) => {
                const Icon = mode.icon;
                const isSelected = selectedMode === mode.id;

                return (
                  <button
                    key={mode.id}
                    onClick={() => setSelectedMode(mode.id)}
                    className={`
                      p-4 rounded-2xl border flex flex-col items-center text-center gap-2 cursor-pointer transition-all duration-200 group
                      ${isSelected 
                        ? 'bg-gradient-to-tr from-teal-50 to-teal-100/50 border-teal-500 text-teal-800 shadow-sm shadow-teal-500/5' 
                        : 'bg-white/50 hover:bg-white border-slate-200/80 hover:border-slate-300 text-slate-600 hover:text-slate-800'
                      }
                    `}
                  >
                    <div className={`
                      p-2.5 rounded-xl transition-all duration-300
                      ${isSelected 
                        ? 'bg-teal-500 text-white shadow-md shadow-teal-500/10' 
                        : 'bg-slate-100 text-slate-400 group-hover:bg-teal-50 group-hover:text-teal-600'
                      }
                    `}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold leading-tight">{mode.name}</h4>
                      <span className={`text-[9px] font-bold ${isSelected ? 'text-teal-600' : 'text-slate-400'}`}>
                        {mode.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Distance Slider */}
            <div className="space-y-3 pt-2">
              <div className="flex justify-between items-baseline">
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Commute distance</h4>
                  <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Slider input</p>
                </div>
                <span className="text-lg font-extrabold text-teal-700 bg-teal-500/10 px-3 py-1 rounded-xl">
                  {distance} km
                </span>
              </div>
              
              <div className="relative pt-2">
                <input
                  type="range"
                  min="1"
                  max="50"
                  value={distance}
                  onChange={(e) => setDistance(parseInt(e.target.value))}
                  className="w-full cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-extrabold px-1 pt-1.5">
                  <span>1 km</span>
                  <span>25 km</span>
                  <span>50 km</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Log Button */}
          <button
            onClick={handleLog}
            className="w-full py-4 mt-6 bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-700 hover:to-teal-600 text-white font-extrabold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-teal-500/20 transition-all hover:scale-102 cursor-pointer group"
          >
            <Plus className="w-5 h-5 transition-transform duration-300 group-hover:rotate-90" />
            Log this commute (+15 credits)
          </button>

        </div>

        {/* Right Column: Live Calculator & Recent Trips (Col span 5) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Live Impact Card */}
          <div className="glass-card p-5 rounded-3xl border-white/50 shadow-sm space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-800">Live Carbon Savings</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Real-time calculations</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-100/50 rounded-2xl border border-slate-200/40">
                <span className="text-[9px] font-bold text-slate-400 block mb-1 uppercase">CO₂ for this trip</span>
                <span className="text-xl font-extrabold text-slate-800">{tripEmitted} kg</span>
              </div>
              <div className="p-4 bg-teal-500/10 rounded-2xl border border-teal-500/25">
                <span className="text-[9px] font-bold text-teal-600 block mb-1 uppercase">If you drove alone</span>
                <span className="text-xl font-extrabold text-teal-800">{baselineEmitted} kg</span>
              </div>
            </div>

            {/* Impact Milestone */}
            {parseFloat(savedCo2) > 0 ? (
              <div className="p-4 bg-emerald-500/10 text-emerald-800 rounded-2xl border border-emerald-500/20 flex items-center gap-3">
                <div className="p-2 bg-emerald-500 text-white rounded-xl shadow-md shadow-emerald-500/10 flex-shrink-0 animate-bounce">
                  <Trees className="w-4 h-4 fill-white/20" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-emerald-950">Impact Milestone</h4>
                  <p className="text-[11px] font-semibold text-emerald-700 leading-normal">
                    {getMilestoneCopy(savedCo2)}
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-slate-100 text-slate-600 rounded-2xl border border-slate-200/50 flex items-center gap-3">
                <div className="p-2 bg-slate-400 text-white rounded-xl flex-shrink-0">
                  <Milestone className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">Driving baseline selected</h4>
                  <p className="text-[11px] font-semibold text-slate-500">
                    Switch transport mode to see emission savings!
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Recent Trips List */}
          <div className="glass-card p-5 rounded-3xl border-white/50 shadow-sm flex-1 space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-base font-bold text-slate-800">Recent Trips</h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">History logs</p>
              </div>
              <History className="w-5 h-5 text-slate-400" />
            </div>

            <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
              {recentTrips.length > 0 ? (
                recentTrips.map((trip) => (
                  <div 
                    key={trip.id}
                    className="flex justify-between items-center p-3 bg-white/60 hover:bg-white rounded-2xl border border-slate-200/30 hover:border-teal-500/25 transition-all group"
                  >
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">{trip.mode} commute</h4>
                      <p className="text-[10px] font-semibold text-slate-500">Distance: {trip.distance} • {trip.timestamp}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-extrabold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-lg">
                        {trip.saved}
                      </span>
                      <p className="text-[9px] font-bold text-teal-600 mt-0.5">+{trip.credits} credits</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-slate-400 text-xs font-bold">
                  No commutes logged yet. Log one above!
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
