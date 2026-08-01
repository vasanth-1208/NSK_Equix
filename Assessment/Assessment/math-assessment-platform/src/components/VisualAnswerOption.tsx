import React from 'react';
import { InteractiveQuestionData } from '../types/question';

const colors = ['#3b82f6', '#ef4444', '#22c55e', '#f59e0b'];
const colorFor = (value: string) => colors[Math.abs([...value].reduce((sum, char) => sum + char.charCodeAt(0), 0)) % colors.length];

export const VisualAnswerOption: React.FC<{ activity: InteractiveQuestionData; value: string }> = ({ activity, value }) => {
  const { type } = activity;
  if (type === 'spinner' || type === 'pie' || type === 'pizza') {
    const color = colorFor(value);
    const [top, bottom] = value.split('/').map(Number);
    return <div className="w-14 h-14 rounded-full border-2 border-slate-100 shadow-md" role="img" aria-label={value} style={{ background: `conic-gradient(${color} 0deg ${Math.round((top / bottom) * 360)}deg, #334155 ${Math.round((top / bottom) * 360)}deg 360deg)` }} />;
  }
  if (type === 'bar') {
    const amount = Number.parseInt(value, 10) / 10;
    return <div className="flex gap-0.5" role="img" aria-label={value}>{Array.from({ length: 10 }, (_, index) => <span key={index} className={`w-3.5 h-7 rounded-sm ${index < amount ? 'bg-brand-500' : 'bg-slate-700'}`} />)}</div>;
  }
  if (type === 'missing-fraction' || type === 'bag' || type === 'dice' || type === 'coins' || type === 'cards' || type === 'players' || type === 'candy' || type === 'traffic') {
    const [top, bottom] = value.split('/').map(Number);
    if (top && bottom) return <div className="grid grid-cols-4 gap-1" role="img" aria-label={value}>{Array.from({ length: bottom }, (_, index) => <span key={index} className={`w-5 h-5 rounded ${index < top ? 'bg-brand-500' : 'bg-slate-700'}`} />)}</div>;
    return <div className="w-12 h-12 rounded-xl bg-white text-slate-950 grid place-items-center text-xl" aria-label={value}>●</div>;
  }
  if (type === 'weather') {
    const amount = Number.parseInt(value, 10) / 10;
    return <div className="flex gap-0.5" role="img" aria-label={value}>{Array.from({ length: 10 }, (_, index) => <span key={index} className={`w-3.5 h-7 rounded-sm ${index < amount ? 'bg-sky-400' : 'bg-slate-700'}`} />)}</div>;
  }
  if (type === 'coordinate') return <svg viewBox="0 0 80 50" className="w-20 h-12" role="img" aria-label={value}><path d="M5 25H75M40 4V46" stroke="#64748b" /><circle cx="55" cy="14" r="6" fill="#f59e0b" /></svg>;
  if (type === 'matrix') return <div className="grid grid-cols-2 gap-1 p-1 border border-brand-400 rounded" role="img" aria-label={value}><span className="w-4 h-4 bg-brand-500" /><span className="w-4 h-4 bg-brand-500/60" /><span className="w-4 h-4 bg-brand-500/60" /><span className="w-4 h-4 bg-amber-400" /></div>;
  if (type === 'balance') return <div className="flex items-end gap-1" role="img" aria-label={value}>{Array.from({ length: Math.min(5, Number(value) || 3) }, (_, index) => <span key={index} className="w-4 h-7 rounded-sm bg-accent-purple border border-purple-300" />)}</div>;
  if (type === 'variable') return <div className="flex items-center gap-1" role="img" aria-label={value}><span className="w-8 h-8 rounded-lg bg-brand-500/80 border border-brand-300 grid place-items-center font-mono text-white">x</span>{Array.from({ length: Math.min(6, Number(value) || 1) }, (_, index) => <span key={index} className="w-3 h-3 rounded-sm bg-amber-400" />)}</div>;
  return <div className="flex gap-1" role="img" aria-label={value}>{Array.from({ length: Math.min(6, Number(value) || 4) }, (_, index) => <span key={index} className="w-5 h-5 rounded bg-amber-400 border border-amber-200" />)}</div>;
};
