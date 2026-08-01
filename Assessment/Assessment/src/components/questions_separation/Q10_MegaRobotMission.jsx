import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { Bot, CheckCircle2, ShieldCheck, RefreshCw } from 'lucide-react';

export function Q10_MegaRobotMission({ onStateChange, state, soundEnabled = false }) {
  const [step1Done, setStep1Done] = useState(state?.step1Done || false); // Plot (2,2)
  const [step2Ans, setStep2Ans] = useState(state?.step2Ans || ''); // 4
  const [step3Ans, setStep3Ans] = useState(state?.step3Ans || ''); // 5
  const [step4Vol, setStep4Vol] = useState(state?.step4Vol || 0); // 20L

  const handlePlotStart = () => {
    if (soundEnabled) soundEffects.playSnap();
    setStep1Done(true);
    checkMission(true, step2Ans, step3Ans, step4Vol);
  };

  const handleStep2Change = (val) => {
    setStep2Ans(val);
    checkMission(step1Done, val, step3Ans, step4Vol);
  };

  const handleStep3Change = (val) => {
    setStep3Ans(val);
    checkMission(step1Done, step2Ans, val, step4Vol);
  };

  const handleFillTank = (amount) => {
    if (soundEnabled) soundEffects.playSnap();
    const newVol = step4Vol + amount;
    setStep4Vol(newVol);
    checkMission(step1Done, step2Ans, step3Ans, newVol);
  };

  const checkMission = (s1, s2, s3, s4) => {
    const isCorrect =
      s1 === true &&
      Number(s2) === 4 &&
      Number(s3) === 5 &&
      s4 === 20;

    onStateChange({ step1Done: s1, step2Ans: s2, step3Ans: s3, step4Vol: s4 }, isCorrect);
  };

  const handleReset = () => {
    setStep1Done(false);
    setStep2Ans('');
    setStep3Ans('');
    setStep4Vol(0);
    onStateChange({ step1Done: false, step2Ans: '', step3Ans: '', step4Vol: 0 }, false);
  };

  const completedStepCount = (step1Done ? 1 : 0) + (Number(step2Ans) === 4 ? 1 : 0) + (Number(step3Ans) === 5 ? 1 : 0) + (step4Vol === 20 ? 1 : 0);

  return (
    <div className="flex flex-col items-center gap-6 py-2">
      {/* Robot Console HUD Banner */}
      <div className="w-full max-w-xl bg-gradient-to-r from-blue-900 to-indigo-900 text-white p-4 rounded-2xl border border-blue-700 shadow-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-md">
            <Bot className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="font-extrabold text-base">Robo-1 Mission Control</h3>
            <p className="text-xs text-blue-200">Complete all 4 operational mission objectives.</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-blue-800/80 px-3 py-1.5 rounded-xl border border-blue-600 text-xs font-mono font-bold">
          <ShieldCheck className="w-4 h-4 text-cyan-400" />
          <span>HUD {completedStepCount} / 4</span>
        </div>
      </div>

      {/* 4 Mission Step Cards */}
      <div className="w-full max-w-xl grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Task 1: Plot Start */}
        <div className={`p-4 rounded-2xl border transition-all ${
          step1Done ? 'bg-emerald-50 border-emerald-300' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700">1. Plot Start (2, 2)</span>
            {step1Done && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
          </div>
          <button
            onClick={handlePlotStart}
            disabled={step1Done}
            className={`w-full text-xs font-bold py-2 rounded-xl border transition-all ${
              step1Done
                ? 'bg-emerald-600 text-white border-emerald-700'
                : 'btn-secondary text-blue-700'
            }`}
          >
            {step1Done ? '✔ Coordinate (2,2) Plotted' : 'Click to Plot (2,2)'}
          </button>
        </div>

        {/* Task 2: Measure Separation */}
        <div className={`p-4 rounded-2xl border transition-all ${
          Number(step2Ans) === 4 ? 'bg-emerald-50 border-emerald-300' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700">2. Separation (2,2) ➔ (6,2)</span>
            {Number(step2Ans) === 4 && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
          </div>
          <input
            type="number"
            placeholder="Distance?"
            value={step2Ans}
            onChange={(e) => handleStep2Change(e.target.value)}
            className="w-full px-3 py-1.5 rounded-xl border border-slate-300 font-mono text-xs text-center font-bold"
          />
        </div>

        {/* Task 3: Solve Energy Eq */}
        <div className={`p-4 rounded-2xl border transition-all ${
          Number(step3Ans) === 5 ? 'bg-emerald-50 border-emerald-300' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700">3. Solve Energy Eq: 2x = 10</span>
            {Number(step3Ans) === 5 && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
          </div>
          <input
            type="number"
            placeholder="x = ?"
            value={step3Ans}
            onChange={(e) => handleStep3Change(e.target.value)}
            className="w-full px-3 py-1.5 rounded-xl border border-slate-300 font-mono text-xs text-center font-bold"
          />
        </div>

        {/* Task 4: Fill Tank 20L */}
        <div className={`p-4 rounded-2xl border transition-all ${
          step4Vol === 20 ? 'bg-emerald-50 border-emerald-300' : 'bg-white border-slate-200'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700">4. Fill Tank to 20L (Now: {step4Vol}L)</span>
            {step4Vol === 20 && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => handleFillTank(10)} className="btn-secondary text-[11px] py-1 px-2">
              +10L
            </button>
            <button onClick={() => handleFillTank(5)} className="btn-secondary text-[11px] py-1 px-2">
              +5L
            </button>
          </div>
        </div>
      </div>

      {completedStepCount > 0 && (
        <button onClick={handleReset} className="btn-outline text-xs text-slate-500">
          <RefreshCw className="w-3.5 h-3.5" /> Reset Mission Console
        </button>
      )}
    </div>
  );
}

