import React, { useState } from 'react';
import { Navigation, Sparkles, CheckCircle2, AlertTriangle, Play } from 'lucide-react';
import MathGraphCanvas from '../../common/MathGraphCanvas';
import EmbeddedQuizCard from '../../common/EmbeddedQuizCard';
import { audioSynth } from '../../../utils/audioSynth';

export const DroneFlightLesson = () => {
  const [checkpoints, setCheckpoints] = useState([
    { x: -4, y: -4 },
    { x: 0, y: 4 },
    { x: 4, y: 2 }
  ]);
  const [isFlying, setIsFlying] = useState(false);

  // Restricted zone at (2, -2) radius 2
  const restrictedZone = { x: 2, y: -2, radius: 2 };

  // Calculate total flight distance through checkpoints
  let totalDistance = 0;
  for (let i = 0; i < checkpoints.length - 1; i++) {
    const p1 = checkpoints[i];
    const p2 = checkpoints[i + 1];
    totalDistance += Math.hypot(p2.x - p1.x, p2.y - p1.y);
  }

  // Check if any checkpoint violates restricted zone
  const hasRestrictedViolation = checkpoints.some(
    p => Math.hypot(p.x - restrictedZone.x, p.y - restrictedZone.y) < restrictedZone.radius
  );

  const handlePointerDown = (e) => {
    const rect = e.target.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const w = 600; const h = 600; const scale = 600 / 18;
    const cartX = Math.round((clickX - w / 2) / scale);
    const cartY = Math.round((h / 2 - clickY) / scale);

    if (checkpoints.length < 5) {
      setCheckpoints(prev => [...prev, { x: cartX, y: cartY }]);
      audioSynth.playClick();
    }
  };

  const handleResetCheckpoints = () => {
    setCheckpoints([
      { x: -4, y: -4 },
      { x: 0, y: 4 },
      { x: 4, y: 2 }
    ]);
    setIsFlying(false);
    audioSynth.playClick();
  };

  const renderOverlay = (ctx, { w, h, originX, originY, scale }) => {
    // Restricted Airspace Zone (Red Circle)
    const rx = originX + restrictedZone.x * scale;
    const ry = originY - restrictedZone.y * scale;
    const rPx = restrictedZone.radius * scale;

    ctx.fillStyle = 'rgba(244, 63, 94, 0.15)';
    ctx.beginPath(); ctx.arc(rx, ry, rPx, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]);
    ctx.stroke(); ctx.setLineDash([]);

    ctx.fillStyle = '#9f1239'; ctx.font = 'bold 11px Inter';
    ctx.fillText('🚫 Restricted Zone', rx - 45, ry + 4);

    // Draw Flight Path Lines
    if (checkpoints.length > 1) {
      ctx.strokeStyle = hasRestrictedViolation ? '#f43f5e' : '#2563eb';
      ctx.lineWidth = 3;
      ctx.beginPath();

      const startPx = { x: originX + checkpoints[0].x * scale, y: originY - checkpoints[0].y * scale };
      ctx.moveTo(startPx.x, startPx.y);

      for (let i = 1; i < checkpoints.length; i++) {
        const ptPx = { x: originX + checkpoints[i].x * scale, y: originY - checkpoints[i].y * scale };
        ctx.lineTo(ptPx.x, ptPx.y);
      }
      ctx.stroke();
    }

    // Draw Checkpoint Nodes
    checkpoints.forEach((cp, idx) => {
      const cpx = originX + cp.x * scale;
      const cpy = originY - cp.y * scale;

      ctx.fillStyle = idx === 0 ? '#10b981' : idx === checkpoints.length - 1 ? '#f59e0b' : '#2563eb';
      ctx.beginPath(); ctx.arc(cpx, cpy, 12, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2.5; ctx.stroke();

      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10px Inter';
      ctx.fillText(`${idx + 1}`, cpx - 3, cpy + 3);
    });

    // Drone Animated Position
    if (checkpoints.length > 0) {
      const lastCp = checkpoints[checkpoints.length - 1];
      const dpx = originX + lastCp.x * scale;
      const dpy = originY - lastCp.y * scale;

      ctx.fillStyle = '#6366f1';
      ctx.beginPath(); ctx.arc(dpx, dpy - 20, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 10px Inter'; ctx.fillText('🚁', dpx - 5, dpy - 16);
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Section Header */}
      <div>
        <div className="inline-flex items-center space-x-2 bg-indigo-100 text-indigo-800 px-3.5 py-1 rounded-full text-xs font-extrabold mb-2">
          <Navigation className="w-4 h-4 text-indigo-600" />
          <span>Interactive Drone Airspace Pathfinder</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
          Drone Flight Path Checkpoints
        </h2>
        <p className="text-sm text-slate-600 max-w-2xl mt-1">
          Click on the graph paper grid to place up to 5 flight checkpoints. The drone will automatically plot and measure the total Euclidean flight distance while avoiding restricted airspace zones!
        </p>
      </div>

      {/* Graph Canvas Viewport */}
      <div className="space-y-4">
        <MathGraphCanvas
          width={600}
          height={600}
          styleType="square"
          gridRange={8}
          renderOverlay={renderOverlay}
          onPointerDown={handlePointerDown}
        />

        {/* Controls & Distance Metrics */}
        <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-200 max-w-xl mx-auto space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-indigo-950 uppercase">Flight Metrics</span>
            <button
              onClick={handleResetCheckpoints}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-800 underline"
            >
              Reset Checkpoints
            </button>
          </div>

          <div className="p-3 bg-slate-900 text-white rounded-xl font-mono text-xs text-center font-bold flex items-center justify-between">
            <span>Checkpoints: {checkpoints.length} / 5</span>
            <span>Total Path Distance: <span className="text-emerald-400 font-extrabold text-sm">{totalDistance.toFixed(2)} km</span></span>
          </div>

          {hasRestrictedViolation ? (
            <div className="p-3 bg-rose-100 border border-rose-300 text-rose-900 rounded-xl text-xs font-extrabold flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0" />
              <span>AIRSPACE VIOLATION: Flight path crosses restricted airport zone! Re-route checkpoints.</span>
            </div>
          ) : (
            <div className="p-3 bg-emerald-100 border border-emerald-300 text-emerald-900 rounded-xl text-xs font-extrabold flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>CLEAR AIRSPACE: Flight path avoids restricted zones. Safe flight approved! +30 XP</span>
            </div>
          )}
        </div>
      </div>

      {/* Embedded Quiz */}
      <EmbeddedQuizCard
        question="How is total multi-point drone flight path distance calculated across checkpoints P₁, P₂, P₃?"
        options={[
          { text: "Sum of Euclidean distances: d(P₁,P₂) + d(P₂,P₃)", icon: "✅" },
          { text: "Distance only from first to last point", icon: "❌" },
          { text: "Adding X coordinates together", icon: "❌" }
        ]}
        correctIndex={0}
        explanation="Total path length equals the cumulative sum of straight-line vector segments between consecutive checkpoints!"
      />

    </div>
  );
};

export default DroneFlightLesson;
