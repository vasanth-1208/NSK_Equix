import React from 'react';
import MathRenderer from './MathRenderer';
import { BookOpen, Sparkles, Image as ImageIcon, Lightbulb } from 'lucide-react';

export const ConceptBlock = ({
  id,
  title,
  definition,
  simpleExplanation,
  formula,
  formulaBreakdown,
  workedExample,
  realWorldGraphic = '💡',
  realWorldStory,
  realWorldExamplesList,
  realWorldImage,
  imagePosition = 'right', // 'right', 'left', 'full'
  simulationComponent
}) => {
  return (
    <section id={id} className="scroll-mt-24 space-y-6">
      
      {/* Concept Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
        
        {/* Title Header */}
        <div className="flex items-center space-x-3 pb-4 border-b border-slate-100">
          <div className="w-10 h-10 rounded-2xl bg-brand-100 text-brand-700 flex items-center justify-center font-black text-lg shadow-sm">
            <BookOpen className="w-5 h-5 text-brand-600" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            {title}
          </h2>
        </div>

        {/* Dynamic Image & Text Layout */}
        {realWorldImage && imagePosition === 'full' ? (
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-3xl border border-indigo-500/30 flex items-center space-x-4 shadow-xl">
              <span className="text-4xl">{realWorldGraphic}</span>
              <div>
                <span className="text-xs font-black uppercase text-amber-400 tracking-wider">Educational Visual Illustration</span>
                <div className="text-base sm:text-lg font-bold">{realWorldImage}</div>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed">
                {definition}
              </p>
              {simpleExplanation && (
                <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200/60">
                  💡 {simpleExplanation}
                </p>
              )}
            </div>
          </div>
        ) : realWorldImage && imagePosition === 'left' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="p-6 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl border border-indigo-500/30 space-y-2 shadow-xl text-center">
              <span className="text-5xl block">{realWorldGraphic}</span>
              <span className="text-xs font-black uppercase text-amber-400 tracking-wider block">Visual Illustration</span>
              <div className="text-base font-bold text-slate-100">{realWorldImage}</div>
            </div>
            <div className="space-y-3">
              <p className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed">
                {definition}
              </p>
              {simpleExplanation && (
                <p className="text-sm text-slate-600 font-medium leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200/60">
                  💡 {simpleExplanation}
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div className="space-y-3">
              <p className="text-base sm:text-lg text-slate-700 font-medium leading-relaxed">
                {definition}
              </p>
              {simpleExplanation && (
                <p className="text-sm text-slate-600 font-medium leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200/60">
                  💡 {simpleExplanation}
                </p>
              )}
            </div>

            {realWorldImage ? (
              <div className="p-6 bg-gradient-to-br from-slate-900 to-indigo-950 text-white rounded-3xl border border-indigo-500/30 space-y-2 shadow-xl text-center">
                <span className="text-5xl block">{realWorldGraphic}</span>
                <span className="text-xs font-black uppercase text-amber-400 tracking-wider block">Visual Illustration</span>
                <div className="text-base font-bold text-slate-100">{realWorldImage}</div>
              </div>
            ) : realWorldStory && (
              <div className="p-5 bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-100 text-indigo-950 rounded-3xl space-y-2 shadow-sm">
                <div className="flex items-center space-x-2 text-xs font-black uppercase text-indigo-700">
                  <span className="text-xl">{realWorldGraphic}</span>
                  <span>Real-World Everyday Connection</span>
                </div>
                <p className="text-xs sm:text-sm font-semibold leading-relaxed">
                  {realWorldStory}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Formula Box */}
        {formula && (
          <div className="p-5 bg-slate-900 text-white rounded-3xl shadow-xl space-y-3 border border-slate-800">
            <div className="text-xs font-black uppercase tracking-wider text-amber-400">
              Mathematical Formula
            </div>
            <div className="text-xl sm:text-2xl font-mono font-bold text-center py-2 text-amber-300">
              <MathRenderer math={formula} />
            </div>

            {formulaBreakdown && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-800 text-xs font-mono">
                {formulaBreakdown.map((item, idx) => (
                  <div key={idx} className="bg-slate-950/80 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-amber-400 font-bold">{item.symbol}:</span>{' '}
                    <span className="text-slate-300">{item.meaning}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Worked Example */}
        {workedExample && (
          <div className="p-5 bg-slate-50 border border-slate-200/80 rounded-3xl space-y-3">
            <div className="text-xs font-black uppercase tracking-wider text-slate-500">
              Worked Example Problem
            </div>
            <div className="font-bold text-slate-900 text-sm sm:text-base">
              {workedExample.problem}
            </div>
            <div className="space-y-1 pl-4 border-l-2 border-brand-500 text-xs sm:text-sm text-slate-600 font-mono">
              {workedExample.steps.map((step, idx) => (
                <div key={idx}>Step {idx + 1}: {step}</div>
              ))}
            </div>
            <div className="pt-2 font-bold text-brand-700 text-sm sm:text-base">
              ✓ Solution: {workedExample.solution}
            </div>
          </div>
        )}

        {/* Real World Examples List Badges */}
        {realWorldExamplesList && realWorldExamplesList.length > 0 && (
          <div className="space-y-2 pt-2">
            <span className="text-xs font-black uppercase text-emerald-700 tracking-wider">Everyday Applications:</span>
            <div className="flex flex-wrap gap-2">
              {realWorldExamplesList.map((ex, idx) => (
                <span key={idx} className="bg-emerald-100 text-emerald-900 border border-emerald-200/80 px-3.5 py-1.5 rounded-xl text-xs font-extrabold">
                  🌎 {ex}
                </span>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Embedded Simulation Component */}
      {simulationComponent && (
        <div className="w-full">
          {simulationComponent}
        </div>
      )}

    </section>
  );
};

export default ConceptBlock;
