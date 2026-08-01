import React, { useState } from 'react';
import { 
  Sparkles, 
  Zap, 
  Star, 
  Coins, 
  Volume2, 
  VolumeX, 
  Bot, 
  Trophy, 
  Compass, 
  Triangle, 
  CircleDot,
  CheckCircle2,
  Award
} from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

export const Header = ({ 
  activePage, 
  setActivePage, 
  xp, 
  stars, 
  coins, 
  soundEnabled, 
  setSoundEnabled, 
  toggleAITutor,
  unreadHint
}) => {
  const [showBadgesModal, setShowBadgesModal] = useState(false);

  const pages = [
    {
      id: 'separation',
      title: 'Measuring Separation',
      subtitle: 'Beginner • Level 1',
      icon: Compass,
      color: 'from-blue-600 to-indigo-600',
      badge: 'Level 1'
    },
    {
      id: 'pythagoras',
      title: "Pythagoras' Theorem",
      subtitle: 'Core Feature • Level 6',
      icon: Triangle,
      color: 'from-blue-500 to-cyan-600',
      badge: 'Level 6'
    },
    {
      id: 'circles',
      title: 'Circles & Geometry',
      subtitle: 'Advanced • Level 9',
      icon: CircleDot,
      color: 'from-indigo-600 to-blue-700',
      badge: 'Level 9'
    }
  ];

  const toggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    audioSynth.enabled = nextState;
    if (nextState) audioSynth.playClick();
  };

  const badges = [
    { title: 'Coordinate Cadet', desc: 'Drag points & measure distance', icon: '📍', unlocked: true },
    { title: 'Pythagorean Pioneer', desc: 'Discover a² + b² = c²', icon: '📐', unlocked: stars >= 3 },
    { title: 'Circle Champion', desc: 'Master (x-h)² + (y-k)² = r²', icon: '⭕', unlocked: xp >= 250 },
    { title: 'Speed Solver', desc: 'Complete 3 level checks', icon: '⚡', unlocked: xp >= 400 },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => { setActivePage('separation'); audioSynth.playClick(); }}>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-brand-600 to-brand-400 flex items-center justify-center text-white shadow-glow">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-r from-brand-700 to-brand-500 bg-clip-text text-transparent">
                  EquiX
                </span>
                <span className="bg-brand-100 text-brand-700 text-xs font-bold px-2 py-0.5 rounded-full border border-brand-200">
                  AI MATH
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">Interactive Learning Experience</p>
            </div>
          </div>

          {/* Module Selector Buttons */}
          <div className="hidden md:flex items-center space-x-1 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
            {pages.map((p) => {
              const Icon = p.icon;
              const isActive = activePage === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => {
                    setActivePage(p.id);
                    audioSynth.playClick();
                  }}
                  className={`flex items-center space-x-2.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-brand-600 shadow-md scale-[1.02] border border-slate-100'
                      : 'text-slate-600 hover:text-brand-600 hover:bg-white/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-brand-600' : 'text-slate-400'}`} />
                  <span>{p.title}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    isActive ? 'bg-brand-100 text-brand-700' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {p.badge}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Gamification Bar */}
          <div className="flex items-center space-x-3">
            
            {/* XP Badge */}
            <div className="flex items-center space-x-1.5 bg-amber-50 text-amber-700 px-3 py-1.5 rounded-xl border border-amber-200 text-xs font-bold shadow-xs">
              <Zap className="w-4 h-4 text-amber-500 fill-amber-500 animate-bounce" />
              <span>{xp} XP</span>
            </div>

            {/* Stars */}
            <div className="flex items-center space-x-1.5 bg-yellow-50 text-yellow-800 px-3 py-1.5 rounded-xl border border-yellow-200 text-xs font-bold shadow-xs">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span>{stars}</span>
            </div>

            {/* Coins */}
            <div className="hidden lg:flex items-center space-x-1.5 bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-xl border border-emerald-200 text-xs font-bold shadow-xs">
              <Coins className="w-4 h-4 text-emerald-500" />
              <span>{coins}</span>
            </div>

            {/* Trophy Badges Drawer Trigger */}
            <button
              onClick={() => { setShowBadgesModal(true); audioSynth.playClick(); }}
              className="p-2 text-slate-500 hover:text-brand-600 hover:bg-slate-100 rounded-xl transition-all relative"
              title="Achievements"
            >
              <Trophy className="w-5 h-5" />
            </button>

            {/* Sound Mute/Unmute */}
            <button
              onClick={toggleSound}
              className="p-2 text-slate-500 hover:text-brand-600 hover:bg-slate-100 rounded-xl transition-all"
              title={soundEnabled ? 'Mute Audio Synth' : 'Enable Audio Synth'}
            >
              {soundEnabled ? <Volume2 className="w-5 h-5 text-brand-600" /> : <VolumeX className="w-5 h-5 text-slate-400" />}
            </button>

            {/* AI Tutor Floating Drawer Button */}
            <button
              onClick={() => { toggleAITutor(); audioSynth.playClick(); }}
              className="flex items-center space-x-2 bg-gradient-to-r from-brand-600 to-indigo-600 text-white px-3.5 py-2 rounded-xl text-xs font-bold shadow-md hover:shadow-glow hover:scale-[1.03] transition-all relative"
            >
              <Bot className="w-4 h-4 animate-float" />
              <span className="hidden sm:inline">AI Tutor</span>
              {unreadHint && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white animate-ping" />
              )}
            </button>
          </div>

        </div>

        {/* Mobile Submenu Navigation */}
        <div className="flex md:hidden items-center justify-around py-2 border-t border-slate-100 text-xs font-semibold text-slate-600 overflow-x-auto">
          {pages.map((p) => {
            const isActive = activePage === p.id;
            return (
              <button
                key={p.id}
                onClick={() => { setActivePage(p.id); audioSynth.playClick(); }}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap ${
                  isActive ? 'bg-brand-600 text-white font-bold' : 'text-slate-600'
                }`}
              >
                {p.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Badges Modal */}
      {showBadgesModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-amber-100 text-amber-600 rounded-2xl">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-slate-900">Your Achievements</h3>
                  <p className="text-xs text-slate-500">Earn badges by completing challenges</p>
                </div>
              </div>
              <button
                onClick={() => setShowBadgesModal(false)}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 my-4">
              {badges.map((b, idx) => (
                <div 
                  key={idx}
                  className={`flex items-center justify-between p-3.5 rounded-2xl border ${
                    b.unlocked 
                      ? 'bg-amber-50/50 border-amber-200 text-slate-800' 
                      : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{b.icon}</span>
                    <div>
                      <h4 className="font-bold text-sm text-slate-900">{b.title}</h4>
                      <p className="text-xs text-slate-500">{b.desc}</p>
                    </div>
                  </div>
                  {b.unlocked ? (
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Unlocked
                    </span>
                  ) : (
                    <span className="text-xs bg-slate-200 text-slate-600 px-2.5 py-1 rounded-full font-medium">
                      Locked
                    </span>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowBadgesModal(false)}
              className="w-full py-3 bg-brand-600 text-white font-bold rounded-2xl hover:bg-brand-700 transition"
            >
              Continue Learning
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
