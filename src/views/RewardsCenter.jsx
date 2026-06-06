import React, { useState } from 'react';
import { 
  Gift, 
  Award, 
  History, 
  Lock, 
  CheckCircle, 
  Coffee, 
  ShoppingBag, 
  Ticket, 
  Backpack, 
  Calendar,
  Sparkles,
  QrCode,
  X
} from 'lucide-react';

export default function RewardsCenter({ credits, onRedeemPoints }) {
  const [activeTab, setActiveTab] = useState('all');
  const [claimedCode, setClaimedCode] = useState(null);
  const [claimedItem, setClaimedItem] = useState('');
  const [errorText, setErrorText] = useState('');

  const rewards = [
    {
      id: 1,
      title: "Free Cafeteria Coffee",
      icon: Coffee,
      cost: 200,
      claimedPercentage: 60,
      description: "Get any size freshly brewed coffee or tea at the main dining hall.",
      badge: "60% claimed today",
      available: true
    },
    {
      id: 2,
      title: "₹100 Campus Store Voucher",
      icon: ShoppingBag,
      cost: 500,
      claimedPercentage: 100,
      description: "Valid on all notebooks, textbooks, and campus gear.",
      badge: "100% claimed today",
      available: false // Out of stock
    },
    {
      id: 3,
      title: "Movie Ticket",
      icon: Ticket,
      cost: 800,
      claimedPercentage: 40,
      description: "One standard general admission ticket for PVR/campus cinema.",
      badge: "40% claimed today",
      available: true
    },
    {
      id: 4,
      title: "Eco Backpack",
      icon: Backpack,
      cost: 1500,
      claimedPercentage: 15,
      description: "Recycled canvas laptop bag with water bottle slots.",
      badge: "15% claimed today",
      available: true
    }
  ];

  const badges = [
    { name: "First Step", color: "from-blue-400 to-indigo-500", label: "Log 1st Commute" },
    { name: "Week Warrior", color: "from-teal-400 to-emerald-500", label: "7 Day Streak" },
    { name: "Metro Master", color: "from-purple-400 to-indigo-600", label: "10 Metro Rides" },
    { name: "Carbon Crusher", color: "from-rose-400 to-pink-500", label: "Saved 50 kg CO₂" },
    { name: "Cycle Saint", color: "from-cyan-400 to-teal-500", label: "50 km Cycling" },
    { name: "Eco Legend", color: "from-amber-400 to-orange-500", label: "Earn 2000 credits" }
  ];

  const handleRedeem = (reward) => {
    if (!reward.available) return;
    if (credits < reward.cost) {
      setErrorText(`Insufficient credits. You need ${reward.cost - credits} more credits to redeem this.`);
      setTimeout(() => setErrorText(''), 3000);
      return;
    }

    // Deduct points
    onRedeemPoints(reward.cost);

    // Generate random coupon code
    const randomCode = `ECO-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
    setClaimedItem(reward.title);
    setClaimedCode(randomCode);
  };

  return (
    <div className="w-full min-h-screen py-6 px-4 md:px-8 space-y-6 animate-slide-in relative">
      
      {/* Redemption Success Modal */}
      {claimedCode && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-card bg-white max-w-md w-full p-6 rounded-3xl border border-white/50 shadow-2xl relative animate-float">
            
            <button 
              onClick={() => setClaimedCode(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-4 pt-2">
              <div className="w-16 h-16 bg-teal-500/10 text-teal-600 rounded-full flex items-center justify-center mx-auto border border-teal-500/20 shadow-md">
                <CheckCircle className="w-8 h-8" />
              </div>
              
              <div>
                <h3 className="text-lg font-extrabold text-slate-800">Redemption Successful!</h3>
                <p className="text-xs text-slate-500 font-semibold mt-1">Claimed: {claimedItem}</p>
              </div>

              {/* QR Code Graphic Container */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/50 flex flex-col items-center justify-center gap-2 max-w-xs mx-auto">
                <QrCode className="w-28 h-28 text-slate-800" />
                <span className="font-mono text-base font-extrabold text-teal-700 tracking-wider">
                  {claimedCode}
                </span>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Show code at campus checkout</span>
              </div>

              <button
                onClick={() => setClaimedCode(null)}
                className="w-full py-3 bg-slate-800 hover:bg-slate-900 text-white font-extrabold text-xs rounded-xl transition-all"
              >
                Done
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Error Toast */}
      {errorText && (
        <div className="fixed bottom-6 right-6 z-50 glass-card bg-rose-900/90 text-white px-6 py-4 rounded-2xl shadow-xl border border-rose-400/30 animate-float">
          <p className="text-xs font-bold">{errorText}</p>
        </div>
      )}

      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">Rewards Center</h1>
        <p className="text-sm font-semibold text-slate-500">Redeem your green credits. Wear your wins.</p>
      </div>

      {/* Top Section Layout (Balance Panel & Challenge Widget) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Wallet Balance Card (Col span 7) */}
        <div className="lg:col-span-7 bg-gradient-to-tr from-teal-950 via-teal-900 to-emerald-950 text-white p-6 rounded-3xl border border-white/10 shadow-lg flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute -right-12 -top-12 w-44 h-44 bg-teal-500/10 rounded-full blur-2xl group-hover:scale-105 transition-transform duration-500"></div>
          
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-white/10 rounded-xl border border-white/10 text-teal-300">
                <Gift className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-teal-200">Green Points Wallet</h3>
            </div>
            <span className="text-[10px] font-extrabold bg-teal-500/20 text-teal-300 border border-teal-500/20 px-2.5 py-1 rounded-lg">
              ACCOUNT ACTIVE
            </span>
          </div>

          <div className="space-y-1 my-4">
            <span className="text-xs font-bold text-teal-300">Available Credits</span>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl md:text-5xl font-extrabold tracking-tight">{credits.toLocaleString()}</span>
              <span className="text-sm font-bold text-teal-300">credits</span>
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t border-white/10 mt-4">
            <button 
              onClick={() => setActiveTab('redeem')}
              className="flex-1 py-3 bg-gradient-to-r from-teal-500 to-emerald-400 hover:from-teal-600 hover:to-emerald-500 text-white text-xs font-extrabold rounded-xl transition-all shadow-md shadow-teal-500/10 cursor-pointer text-center"
            >
              Redeem Now
            </button>
            <button 
              className="flex items-center justify-center gap-2 px-4 py-3 bg-white/10 hover:bg-white/15 text-white text-xs font-extrabold rounded-xl border border-white/10 transition-all cursor-pointer"
            >
              <History className="w-4 h-4" />
              View History
            </button>
          </div>
        </div>

        {/* Active Challenge Card (Col span 5) */}
        <div className="lg:col-span-5 glass-card p-6 rounded-3xl border-white/50 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-800">Active Challenge</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Weekly Goal</p>
            </div>
            <div className="p-2 bg-emerald-500/10 text-emerald-600 rounded-xl">
              <Award className="w-5 h-5" />
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-slate-700 leading-snug">
              Plastic-free week: Use reusable water bottles for 7 days
            </h4>
            
            <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-emerald-500 to-teal-500 h-full rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(20,184,166,0.2)]"
                style={{ width: '71.4%' }}
              ></div>
            </div>

            <div className="flex justify-between text-xs font-bold text-slate-600">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                Progress
              </span>
              <span className="text-teal-600 font-extrabold">5 / 7 days completed</span>
            </div>
          </div>

          <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-3 text-[11px] font-semibold text-emerald-700 mt-4">
            🔥 Completing this unlocks a <strong className="font-bold text-emerald-900">+100 credits bonus</strong> this weekend!
          </div>
        </div>

      </div>

      {/* Redeem Rewards Grid */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Redeem rewards</h3>
          <p className="text-xs font-semibold text-slate-400">Exchange credits for campus and local sustainable perks.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {rewards.map((reward) => {
            const Icon = reward.icon;
            
            return (
              <div 
                key={reward.id}
                className={`
                  glass-card p-5 rounded-2xl border-white/50 shadow-sm flex flex-col justify-between relative overflow-hidden group transition-all duration-300
                  ${!reward.available ? 'opacity-70 bg-slate-50/50' : 'glass-card-hover'}
                `}
              >
                {/* Badge Overlay */}
                <div className="absolute top-3 right-3">
                  <span className={`
                    text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider
                    ${reward.available 
                      ? 'bg-emerald-500/15 text-emerald-700 border border-emerald-500/10' 
                      : 'bg-rose-500/15 text-rose-700 border border-rose-500/10'
                    }
                  `}>
                    {reward.badge}
                  </span>
                </div>

                <div className="pt-2">
                  <div className={`
                    w-11 h-11 rounded-2xl flex items-center justify-center mb-4 border shadow-sm
                    ${reward.available 
                      ? 'bg-teal-500/10 text-teal-600 border-teal-500/20' 
                      : 'bg-slate-200 text-slate-500 border-slate-300'
                    }
                  `}>
                    <Icon className="w-5 h-5" />
                  </div>

                  <h4 className="text-sm font-extrabold text-slate-800 mb-1">{reward.title}</h4>
                  <p className="text-xs text-slate-600 font-medium leading-relaxed mb-4">
                    {reward.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Points cost</span>
                    <span className="text-lg font-extrabold text-teal-700">{reward.cost} pts</span>
                  </div>

                  <button
                    onClick={() => handleRedeem(reward)}
                    disabled={!reward.available}
                    className={`
                      w-full py-2.5 rounded-xl font-extrabold text-xs transition-all cursor-pointer text-center
                      ${reward.available 
                        ? 'bg-slate-800 hover:bg-teal-600 hover:shadow-md hover:shadow-teal-500/10 text-white' 
                        : 'bg-slate-200 text-slate-500 cursor-not-allowed border border-slate-300'
                      }
                    `}
                  >
                    {!reward.available ? 'Out of stock' : 'Redeem'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievement Badges Gallery */}
      <div className="space-y-4">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Achievement badges</h3>
          <p className="text-xs font-semibold text-slate-400">Collect awards by driving sustainable changes.</p>
        </div>

        <div className="glass-card p-5 rounded-3xl border-white/50 shadow-sm overflow-x-auto">
          <div className="flex gap-6 min-w-[640px] justify-between py-2">
            {badges.map((badge, idx) => (
              <div 
                key={idx}
                className="flex flex-col items-center text-center gap-2.5 flex-1 group"
              >
                {/* Ring container */}
                <div className="relative p-1 rounded-full bg-slate-100 border border-slate-200/50 group-hover:border-teal-500/30 transition-all">
                  <div className={`
                    w-14 h-14 rounded-full bg-gradient-to-tr ${badge.color} text-white flex items-center justify-center font-extrabold text-xs shadow-md shadow-slate-900/5 relative overflow-hidden
                  `}>
                    {/* Inner highlight */}
                    <div className="absolute inset-0 bg-white/15 opacity-40 mix-blend-screen bg-[radial-gradient(circle_at_30%_30%,#fff_0%,transparent_50%)]"></div>
                    <Award className="w-6 h-6 fill-white/10" />
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800 leading-tight">{badge.name}</h4>
                  <span className="text-[9px] font-bold text-slate-500 block mt-0.5">
                    {badge.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
