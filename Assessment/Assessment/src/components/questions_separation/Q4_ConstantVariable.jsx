import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { Tag, RefreshCw } from 'lucide-react';

export function Q4_ConstantVariable({ onStateChange, state, soundEnabled = false }) {
  const [assigned, setAssigned] = useState(state?.assigned || {
    part_3: null,
    part_x: null,
    part_5: null,
    part_all: null
  });

  const [selectedTag, setSelectedTag] = useState(null);

  const tags = ["Variable", "Constant", "Coefficient", "Expression"];

  const handleAssignTag = (partId, tagVal) => {
    if (soundEnabled) soundEffects.playSnap();
    const newAssigned = { ...assigned, [partId]: tagVal };
    setAssigned(newAssigned);

    const isCorrect =
      newAssigned.part_3 === "Coefficient" &&
      newAssigned.part_x === "Variable" &&
      newAssigned.part_5 === "Constant" &&
      newAssigned.part_all === "Expression";

    onStateChange({ assigned: newAssigned }, isCorrect);
  };

  const handleReset = () => {
    setAssigned({ part_3: null, part_x: null, part_5: null, part_all: null });
    setSelectedTag(null);
    onStateChange({ assigned: { part_3: null, part_x: null, part_5: null, part_all: null } }, false);
  };

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      {/* Interactive Expression Display Card */}
      <div className="w-full max-w-xl bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center gap-6">
        <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Target Expression Workspace</h4>

        {/* Expression Term Blocks */}
        <div className="flex items-center justify-center gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-200">
          {/* Part 3 */}
          <div className="flex flex-col items-center gap-2">
            <button
              onClick={() => selectedTag && handleAssignTag('part_3', selectedTag)}
              className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center font-mono text-3xl font-extrabold transition-all shadow-sm ${
                assigned.part_3
                  ? 'bg-blue-600 text-white border-blue-700'
                  : 'bg-white text-slate-800 border-slate-300 hover:border-blue-400'
              }`}
            >
              3
            </button>
            <span className="text-xs font-bold text-blue-700 font-mono bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200 min-h-[22px]">
              {assigned.part_3 || 'Drop Tag'}
            </span>
          </div>

          {/* Part x */}
          <div className="flex flex-col items-center gap-2">
            <button
              onClick={() => selectedTag && handleAssignTag('part_x', selectedTag)}
              className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center font-mono text-3xl font-extrabold transition-all shadow-sm ${
                assigned.part_x
                  ? 'bg-emerald-600 text-white border-emerald-700'
                  : 'bg-white text-slate-800 border-slate-300 hover:border-emerald-400'
              }`}
            >
              x
            </button>
            <span className="text-xs font-bold text-emerald-700 font-mono bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 min-h-[22px]">
              {assigned.part_x || 'Drop Tag'}
            </span>
          </div>

          <span className="text-2xl font-bold text-slate-400">+</span>

          {/* Part 5 */}
          <div className="flex flex-col items-center gap-2">
            <button
              onClick={() => selectedTag && handleAssignTag('part_5', selectedTag)}
              className={`w-16 h-16 rounded-2xl border-2 flex items-center justify-center font-mono text-3xl font-extrabold transition-all shadow-sm ${
                assigned.part_5
                  ? 'bg-purple-600 text-white border-purple-700'
                  : 'bg-white text-slate-800 border-slate-300 hover:border-purple-400'
              }`}
            >
              5
            </button>
            <span className="text-xs font-bold text-purple-700 font-mono bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200 min-h-[22px]">
              {assigned.part_5 || 'Drop Tag'}
            </span>
          </div>
        </div>

        {/* Part All: Full Expression */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-500">Entire Object (3x + 5):</span>
          <button
            onClick={() => selectedTag && handleAssignTag('part_all', selectedTag)}
            className={`px-4 py-2 rounded-xl border-2 font-mono text-sm font-bold transition-all ${
              assigned.part_all
                ? 'bg-amber-500 text-white border-amber-600'
                : 'bg-slate-50 border-slate-300 text-slate-600 hover:border-amber-400'
            }`}
          >
            {assigned.part_all || 'Assign Tag to Full Expression'}
          </button>
        </div>
      </div>

      {/* Available Label Tags */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">Available Tags:</span>
        {tags.map((tag, i) => {
          const isSelected = selectedTag === tag;
          return (
            <button
              key={i}
              onClick={() => {
                if (soundEnabled) soundEffects.playSnap();
                setSelectedTag(isSelected ? null : tag);
              }}
              className={`px-4 py-2.5 rounded-xl font-mono text-sm font-bold border shadow-sm transition-all flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-blue-600 text-white border-blue-700 scale-105 shadow-blue-500/20'
                  : 'bg-white hover:bg-blue-50 text-blue-700 border-slate-200 hover:border-blue-300'
              }`}
            >
              <Tag className="w-3.5 h-3.5 opacity-60" />
              <span>{tag}</span>
            </button>
          );
        })}

        {Object.values(assigned).some(v => v !== null) && (
          <button onClick={handleReset} className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors ml-1">
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

