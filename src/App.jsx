import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import LandingPage from './views/LandingPage';
import Dashboard from './views/Dashboard';
import AiCoach from './views/AiCoach';
import CommuteTracker from './views/CommuteTracker';
import RewardsCenter from './views/RewardsCenter';
import Leaderboard from './views/Leaderboard';
import Analytics from './views/Analytics';

export default function App() {
  const [activeView, setActiveView] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Centralized User Profile & Achievements State
  const [userProfile, setUserProfile] = useState({
    name: 'Manasa',
    carbonSaved: 17.2,
    fuelSavings: 1240,
    streak: 42,
    rank: '#12 / 2.4k',
    credits: 2480
  });

  // Recent Commutes History
  const [recentTrips, setRecentTrips] = useState([
    { id: 1, mode: 'Metro', distance: '2.5 km', saved: '0.50 kg saved', credits: 15, timestamp: 'Hostel -> Library' },
    { id: 2, mode: 'Walking', distance: '6.0 km', saved: '1.20 kg saved', credits: 15, timestamp: 'Metro to MG Road' },
    { id: 3, mode: 'Walking', distance: '1.5 km', saved: '0.30 kg saved', credits: 15, timestamp: 'Cafe Walk' }
  ]);

  // Handle logging a new commute
  const handleLogCommute = (trip) => {
    // Add trip to history
    setRecentTrips(prev => [trip, ...prev]);

    // Parse and update carbon totals
    const savedAmount = parseFloat(trip.saved.split(' ')[0]) || 0;
    const distanceAmount = parseFloat(trip.distance.split(' ')[0]) || 0;
    
    // Fuel saved is calculated at ~₹15 per km (mock value)
    const fuelSavedAmount = Math.round(distanceAmount * 15);

    setUserProfile(prev => ({
      ...prev,
      credits: prev.credits + trip.credits,
      carbonSaved: parseFloat((prev.carbonSaved + savedAmount).toFixed(2)),
      fuelSavings: prev.fuelSavings + fuelSavedAmount,
      streak: prev.streak + 1 // increment streak on trip log
    }));
  };

  // Handle redeeming reward points
  const handleRedeemPoints = (cost) => {
    setUserProfile(prev => ({
      ...prev,
      credits: prev.credits - cost
    }));
  };

  // View routing switcher
  const renderView = () => {
    switch(activeView) {
      case 'home':
        return <LandingPage onViewChange={setActiveView} />;
      case 'dashboard':
        return <Dashboard onViewChange={setActiveView} userProfile={userProfile} />;
      case 'ai-coach':
        return <AiCoach />;
      case 'commute':
        return <CommuteTracker onLogCommute={handleLogCommute} recentTrips={recentTrips} />;
      case 'rewards':
        return <RewardsCenter credits={userProfile.credits} onRedeemPoints={handleRedeemPoints} />;
      case 'leaderboard':
        return <Leaderboard />;
      case 'analytics':
        return <Analytics />;
      default:
        return <LandingPage onViewChange={setActiveView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 relative overflow-hidden flex flex-col lg:flex-row">
      
      {/* Dynamic Background Glowing Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-emerald-300/10 blur-[120px] pointer-events-none -z-10 animate-pulse-slow"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-teal-300/10 blur-[120px] pointer-events-none -z-10 animate-pulse-slow-reverse"></div>
      
      {/* Persistent Left Sidebar Navigation */}
      <Sidebar 
        activeView={activeView} 
        onViewChange={setActiveView} 
        credits={userProfile.credits}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      {/* Main View Area Container */}
      <main className="flex-1 w-full relative z-10 lg:h-screen lg:overflow-y-auto pt-16 lg:pt-0">
        <div className="max-w-7xl mx-auto">
          {renderView()}
        </div>
      </main>

    </div>
  );
}
