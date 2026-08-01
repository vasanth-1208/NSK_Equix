import React, { useState } from 'react';
import { soundEffects } from '../../utils/soundEffects';
import { Tag, RefreshCw, CheckCircle2 } from 'lucide-react';

export function Q1_CirclePartsDragDrop({ onStateChange, state, soundEnabled = false }) {
  const [assigned, setAssigned] = useState(state?.assigned || {
    target_centre: null,
    target_radius: null,
    target_diameter: null,
    target_tangent: null,
    target_sector: null
  });

  const [selectedTag, setSelectedTag] = useState(null);

  const tags = ["Centre", "Radius", "Diameter", "Tangent", "Sector"];

  const handlePlaceTag = (targetId) => {
    if (!selectedTag) return;
    if (soundEnabled) soundEffects.playSnap();

    const newAssigned = { ...assigned, [targetId]: selectedTag };
    setAssigned(newAssigned);

    const isCorrect =
      newAssigned.target_centre === "Centre" &&
      newAssigned.target_radius === "Radius" &&
      newAssigned.target_diameter === "Diameter" &&
      newAssigned.target_tangent === "Tangent" &&
      newAssigned.target_sector === "Sector";

    onStateChange({ assigned: newAssigned }, isCorrect);
  };

  const handleReset = () => {
    setAssigned({
      target_centre: null,
      target_radius: null,
      target_diameter: null,
      target_tangent: null,
      target_sector: null
    });
    setSelectedTag(null);
    onStateChange({ assigned: { target_centre: null, target_radius: null, target_diameter: null, target_tangent: null, target_sector: null } }, false);
  };

  return (
    <div className="flex flex-col items-center gap-6 py-2">
      {/* Circle Diagram Workspace */}
      <div className="relative w-full max-w-lg bg-white rounded-2xl p-4 border border-slate-200 shadow-md flex items-center justify-center select-none overflow-hidden">
        <svg width="340" height="340" className="overflow-visible">
          <defs>
            <pattern id="sectorFill" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 0 20 L 20 0 M -5 5 L 5 -5 M 15 25 L 25 15" stroke="#3b82f6" strokeWidth="1.5" opacity="0.3" />
            </pattern>
          </defs>

          {/* Circle Body */}
          <circle cx="170" cy="170" r="110" fill="#f8fafc" stroke="#3b82f6" strokeWidth="3" />

          {/* Sector Slice (0 to 60 deg) */}
          <path d="M 170 170 L 280 170 A 110 110 0 0 0 225 75 Z" fill="rgba(59, 130, 246, 0.2)" stroke="#2563eb" strokeWidth="2" />

          {/* Diameter Line */}
          <line x1="60" y1="170" x2="280" y2="170" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="4 2" />

          {/* Radius Line (vertical up) */}
          <line x1="170" y1="170" x2="170" y2="60" stroke="#10b981" strokeWidth="3" />

          {/* Tangent Line (bottom touching) */}
          <line x1="60" y1="280" x2="280" y2="280" stroke="#f59e0b" strokeWidth="3" />

          {/* Center Point */}
          <circle cx="170" cy="170" r="6" fill="#1e3a8a" />

          {/* Target Hotspots / Buttons */}
          {/* Centre Hotspot */}
          <foreignObject x="135" y="155" width="70" height="30">
            <button
              onClick={() => handlePlaceTag('target_centre')}
              className={`w-full h-full text-xs font-bold rounded-lg border shadow-sm transition-all ${assigned.target_centre ? 'bg-blue-600 text-white border-blue-700' : 'bg-white/90 text-slate-700 border-slate-300 hover:border-blue-400 font-extrabold'
                }`}
            >
              {assigned.target_centre || '?'}
            </button>
          </foreignObject>

          {/* Radius Hotspot */}
          <foreignObject x="175" y="105" width="70" height="30">
            <button
              onClick={() => handlePlaceTag('target_radius')}
              className={`w-full h-full text-xs font-bold rounded-lg border shadow-sm transition-all ${assigned.target_radius ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-white/90 text-slate-700 border-slate-300 hover:border-emerald-400 font-extrabold'
                }`}
            >
              {assigned.target_radius || '?'}
            </button>
          </foreignObject>

          {/* Diameter Hotspot */}
          <foreignObject x="85" y="155" width="75" height="30">
            <button
              onClick={() => handlePlaceTag('target_diameter')}
              className={`w-full h-full text-xs font-bold rounded-lg border shadow-sm transition-all ${assigned.target_diameter ? 'bg-sky-600 text-white border-sky-700' : 'bg-white/90 text-slate-700 border-slate-300 hover:border-sky-400 font-extrabold'
                }`}
            >
              {assigned.target_diameter || '?'}
            </button>
          </foreignObject>

          {/* Tangent Hotspot */}
          <foreignObject x="135" y="285" width="75" height="30">
            <button
              onClick={() => handlePlaceTag('target_tangent')}
              className={`w-full h-full text-xs font-bold rounded-lg border shadow-sm transition-all ${assigned.target_tangent ? 'bg-amber-600 text-white border-amber-700' : 'bg-white/90 text-slate-700 border-slate-300 hover:border-amber-400 font-extrabold'
                }`}
            >
              {assigned.target_tangent || '?'}
            </button>
          </foreignObject>

          {/* Sector Hotspot */}
          <foreignObject x="215" y="115" width="70" height="30">
            <button
              onClick={() => handlePlaceTag('target_sector')}
              className={`w-full h-full text-xs font-bold rounded-lg border shadow-sm transition-all ${assigned.target_sector ? 'bg-purple-600 text-white border-purple-700' : 'bg-white/90 text-slate-700 border-slate-300 hover:border-purple-400 font-extrabold'
                }`}
            >
              {assigned.target_sector || '?'}
            </button>
          </foreignObject>
        </svg>
      </div>

      {/* Available Label Tags */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {tags.map((tag, i) => {
          const isSelected = selectedTag === tag;
          return (
            <button
              key={i}
              onClick={() => {
                if (soundEnabled) soundEffects.playSnap();
                setSelectedTag(isSelected ? null : tag);
              }}
              className={`px-4 py-2 rounded-xl font-mono text-xs font-bold border shadow-sm transition-all flex items-center gap-1.5 cursor-pointer ${isSelected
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
          <button onClick={handleReset} className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors ml-1 cursor-pointer">
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

