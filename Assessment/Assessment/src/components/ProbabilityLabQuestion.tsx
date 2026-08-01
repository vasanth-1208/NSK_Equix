import React, { useMemo, useState } from 'react';
import { ProbabilityActivity } from '../types/question';
import { Dices, Coins, Award, Sparkles, PieChart, Layers } from 'lucide-react';

const fraction = (value: string) => value.split('/').map(Number) as [number, number];

const ProportionGraphic: React.FC<{ value: string; kind: string; color: string }> = ({ value, kind, color }) => {
  const [top, bottom] = fraction(value);
  const degrees = Math.round((top / bottom) * 360);

  if (!Number.isFinite(top) || !Number.isFinite(bottom) || bottom <= 0 || top < 0 || top > bottom) {
    return (
      <div className="w-24 h-24 rounded-2xl border border-amber-500/40 bg-amber-500/10 grid place-items-center text-amber-200 text-xs text-center p-2">
        Graphic unavailable
      </div>
    );
  }

  if (kind === 'bar') {
    return (
      <div className="flex gap-1.5 w-full p-2 bg-slate-950 rounded-xl border border-slate-800" role="img" aria-label={`${value} shaded`}>
        {Array.from({ length: 10 }, (_, i) => (
          <span
            key={i}
            className={`h-12 flex-1 rounded-md transition-all ${
              i < Math.round((top / bottom) * 10) ? 'shadow-glow-blue' : 'bg-slate-800'
            }`}
            style={i < Math.round((top / bottom) * 10) ? { backgroundColor: color } : undefined}
          />
        ))}
      </div>
    );
  }

  if (kind === 'jar') {
    return (
      <div className="w-24 h-28 rounded-b-3xl border-4 border-slate-700 bg-slate-950/80 p-3 flex flex-wrap content-end justify-center gap-1.5 shadow-inner" role="img" aria-label={`${value} blue balls`}>
        {Array.from({ length: bottom }, (_, i) => (
          <span
            key={i}
            className="w-4 h-4 rounded-full shadow-md transition-transform hover:scale-125"
            style={{ backgroundColor: i < top ? color : '#334155' }}
          />
        ))}
      </div>
    );
  }

  if (kind === 'cards') {
    return (
      <div className="flex -space-x-3 p-2" role="img" aria-label={`${value} hearts`}>
        {Array.from({ length: bottom }, (_, i) => (
          <span
            key={i}
            className={`w-11 h-16 rounded-xl border-2 border-slate-300 bg-white grid place-items-center text-xl font-bold shadow-lg transition-transform hover:-translate-y-2 ${
              i < top ? 'text-rose-500' : 'text-slate-900'
            }`}
          >
            {i < top ? '♥' : '♠'}
          </span>
        ))}
      </div>
    );
  }

  // Default: Interactive Color Wheel Spinner / Pie Chart
  return (
    <div
      className="w-24 h-24 rounded-full border-4 border-slate-700 shadow-xl transition-transform hover:rotate-45 duration-500 relative flex items-center justify-center"
      role="img"
      aria-label={`${value} proportion`}
      style={{ background: `conic-gradient(${color} 0deg ${degrees}deg, #1e293b ${degrees}deg 360deg)` }}
    >
      <div className="w-6 h-6 rounded-full bg-slate-900 border-2 border-white/40 shadow-inner" />
    </div>
  );
};

export const ProbabilityLabQuestion: React.FC<{
  activity: ProbabilityActivity;
  onCorrect?: (answer: string) => void;
  isSubmitted?: boolean;
}> = ({ activity, onCorrect, isSubmitted = false }) => {
  const [selected, setSelected] = useState('');
  const [wrong, setWrong] = useState(false);
  const [slider, setSlider] = useState(50);
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [order, setOrder] = useState<string[]>([]);
  const [groups, setGroups] = useState<Record<string, string>>({});
  const [truth, setTruth] = useState('');

  const correctSerialized = JSON.stringify(activity.correctAnswer);

  const reject = (value: string) => {
    setSelected(value);
    setWrong(true);
    window.setTimeout(() => setWrong(false), 800);
  };

  const attempt = (value: string) =>
    value === String(activity.correctAnswer) ? onCorrect?.(correctSerialized) : reject(value);

  const kind = String(activity.visualParams.kind ?? 'pie');
  const color = String(activity.visualParams.color ?? '#3b82f6');
  const imageValues = useMemo(
    () => [String(activity.correctAnswer), ...activity.distractors].sort(() => Math.random() - 0.5),
    [activity]
  );

  const feedback = wrong && (
    <div className="mt-4 rounded-2xl border border-rose-500/60 bg-rose-950/80 p-4 text-sm text-rose-200 animate-shake space-y-3">
      <div className="font-extrabold flex items-center gap-2">
        <span>✖ Try again — examine the probability model below:</span>
      </div>
      <div className="flex gap-6 items-center justify-center pt-2 border-t border-rose-500/30">
        <div className="text-center space-y-1">
          <span className="text-xs text-rose-300 font-bold block">Selected</span>
          <ProportionGraphic value={selected} kind={kind} color="#f43f5e" />
        </div>
        <div className="text-center space-y-1">
          <span className="text-xs text-emerald-300 font-bold block">Target</span>
          <ProportionGraphic value={String(activity.correctAnswer)} kind={kind} color={color} />
        </div>
      </div>
    </div>
  );

  const scenarioIcon = activity.scenario.includes('Pizza')
    ? '🍕'
    : activity.scenario.includes('Dice')
    ? '🎲'
    : activity.scenario.includes('Football')
    ? '⚽'
    : activity.scenario.includes('Coin')
    ? '🪙'
    : activity.scenario.includes('card')
    ? '🃏'
    : activity.scenario.includes('bag')
    ? '🫙'
    : activity.scenario.includes('Traffic')
    ? '🚦'
    : '🎡';

  const card = (content: React.ReactNode) => (
    <div className="mb-4 rounded-3xl border border-slate-800 bg-slate-950/90 p-6 sm:p-7 shadow-2xl space-y-4">
      <div className="flex items-center gap-3">
        <span className="w-12 h-12 rounded-2xl bg-brand-600/20 border border-brand-500/30 grid place-items-center text-2xl shadow-glow-blue" aria-hidden="true">
          {scenarioIcon}
        </span>
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-400 block">
            {activity.scenario} Game Simulation
          </span>
          <span className="text-sm font-bold text-slate-300">
            Interactive Probability Lab
          </span>
        </div>
      </div>

      <div className="space-y-1">
        <p className="text-base text-slate-200 leading-relaxed font-medium">
          <span className="font-extrabold text-white">Setup:</span> {activity.setup}
        </p>
        <p className="text-lg sm:text-xl font-extrabold text-white leading-snug">
          <span className="text-brand-300">Question:</span> {activity.prompt}
        </p>
      </div>

      {content}
      {feedback}
    </div>
  );

  if (activity.type === 'image-selection') {
    return card(
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
        {imageValues.map((value) => (
          <button
            key={value}
            disabled={isSubmitted}
            onClick={() => attempt(value)}
            className="min-h-32 p-3 rounded-2xl border border-slate-800 bg-slate-900/90 hover:border-brand-500 hover:bg-slate-800/90 focus:ring-2 focus:ring-brand-400 flex flex-col items-center justify-center gap-2 transition-all hover:scale-105 shadow-lg cursor-pointer"
          >
            <ProportionGraphic value={value} kind={kind} color={color} />
            <span className="text-xs font-mono font-extrabold text-white bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
              {value}
            </span>
          </button>
        ))}
      </div>
    );
  }

  if (activity.type === 'slider') {
    return card(
      <div className="mt-6 space-y-4">
        <div className="h-10 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden p-1">
          <div className="h-full bg-gradient-to-r from-brand-600 via-emerald-500 to-teal-400 rounded-xl transition-all shadow-glow-green" style={{ width: `${slider}%` }} />
        </div>

        <div className="flex items-center justify-between text-xs font-extrabold text-slate-300">
          <span>0%</span>
          <span className="text-emerald-400 font-mono text-base">{slider}% Probability</span>
          <span>100%</span>
        </div>

        <input
          aria-label="Probability percentage slider"
          type="range"
          min="0"
          max="100"
          step="10"
          value={slider}
          onChange={(e) => setSlider(Number(e.target.value))}
          className="w-full accent-emerald-400 cursor-pointer"
          disabled={isSubmitted}
        />

        <button
          onClick={() => (slider === Number(activity.correctAnswer) ? onCorrect?.(correctSerialized) : reject(`${slider}%`))}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-accent-cyan hover:from-brand-500 hover:to-cyan-400 text-white font-extrabold text-sm shadow-glow-blue cursor-pointer transition-all"
        >
          Check {slider}% Choice
        </button>
      </div>
    );
  }

  if (activity.type === 'match') {
    const left = activity.visualParams.left as string[];
    const right = activity.visualParams.right as string[];
    const expected = activity.correctAnswer as Record<string, string>;

    return card(
      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        {left.map((item) => (
          <div key={item} className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-slate-900 border border-slate-800">
            <span className="font-bold text-sm text-white">🎲 {item}</span>
            <select
              aria-label={`Match ${item}`}
              value={matches[item] ?? ''}
              onChange={(e) => {
                const next = { ...matches, [item]: e.target.value };
                setMatches(next);
                if (Object.keys(next).length === left.length) {
                  left.every((entry) => next[entry] === expected[entry]) ? onCorrect?.(correctSerialized) : reject('matching cards');
                }
              }}
              className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs font-bold text-brand-300 focus:ring-2 focus:ring-brand-500"
            >
              <option value="">Select match…</option>
              {right.map((val) => (
                <option key={val} value={val}>{val}</option>
              ))}
            </select>
          </div>
        ))}
      </div>
    );
  }

  const reasons = (activity.visualParams.reasons as string[]) || [];
  return card(
    <div className="mt-6 space-y-4">
      <div className="flex gap-4">
        <button
          onClick={() => setTruth('True')}
          className={`flex-1 py-3 rounded-2xl font-extrabold border transition-all cursor-pointer ${
            truth === 'True' ? 'border-emerald-500 bg-emerald-600/30 text-white shadow-glow-green' : 'border-slate-800 bg-slate-900 text-slate-300'
          }`}
        >
          True Statement
        </button>
        <button
          onClick={() => setTruth('False')}
          className={`flex-1 py-3 rounded-2xl font-extrabold border transition-all cursor-pointer ${
            truth === 'False' ? 'border-rose-500 bg-rose-600/30 text-white shadow-glow-red' : 'border-slate-800 bg-slate-900 text-slate-300'
          }`}
        >
          False Statement
        </button>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
          Select supporting reason:
        </label>
        {reasons.map((item) => (
          <button
            key={item}
            onClick={() => {
              if (truth) {
                `${truth}|${item}` === activity.correctAnswer ? onCorrect?.(correctSerialized) : reject(`${truth}|${item}`);
              }
            }}
            className="w-full text-left p-4 rounded-2xl border border-slate-800 bg-slate-900 hover:border-brand-500 hover:bg-slate-800 text-sm font-bold text-slate-100 transition-all cursor-pointer"
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
};
