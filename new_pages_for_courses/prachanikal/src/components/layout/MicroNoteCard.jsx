import React from 'react';
import { 
  Zap, 
  CheckCircle, 
  HelpCircle, 
  Smile, 
  AlertTriangle, 
  Bot 
} from 'lucide-react';

export const MicroNoteCard = ({ type = 'quick', text }) => {
  const configs = {
    quick: {
      label: 'Quick Note',
      icon: Zap,
      bg: 'bg-brand-50 border-brand-200 text-brand-900',
      badge: 'bg-brand-600 text-white',
      iconColor: 'text-brand-600'
    },
    remember: {
      label: 'Remember',
      icon: CheckCircle,
      bg: 'bg-emerald-50 border-emerald-200 text-emerald-900',
      badge: 'bg-emerald-600 text-white',
      iconColor: 'text-emerald-600'
    },
    didyouknow: {
      label: 'Did You Know?',
      icon: HelpCircle,
      bg: 'bg-indigo-50 border-indigo-200 text-indigo-900',
      badge: 'bg-indigo-600 text-white',
      iconColor: 'text-indigo-600'
    },
    funfact: {
      label: 'Fun Fact',
      icon: Smile,
      bg: 'bg-amber-50 border-amber-200 text-amber-900',
      badge: 'bg-amber-500 text-white',
      iconColor: 'text-amber-500'
    },
    mistake: {
      label: 'Common Mistake',
      icon: AlertTriangle,
      bg: 'bg-rose-50 border-rose-200 text-rose-900',
      badge: 'bg-rose-600 text-white',
      iconColor: 'text-rose-600'
    },
    aitip: {
      label: 'EquiBot AI Tip',
      icon: Bot,
      bg: 'bg-sky-50 border-sky-200 text-sky-900',
      badge: 'bg-sky-600 text-white',
      iconColor: 'text-sky-600'
    }
  };

  const cfg = configs[type] || configs.quick;
  const Icon = cfg.icon;

  return (
    <div className={`p-4 rounded-2xl border ${cfg.bg} shadow-xs flex items-start space-x-3 my-3`}>
      <div className={`p-2 rounded-xl bg-white shadow-xs ${cfg.iconColor} shrink-0`}>
        <Icon className="w-4 h-4" />
      </div>
      <div>
        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${cfg.badge}`}>
          {cfg.label}
        </span>
        <p className="text-xs font-medium mt-1.5 leading-relaxed">
          {text}
        </p>
      </div>
    </div>
  );
};

export default MicroNoteCard;
