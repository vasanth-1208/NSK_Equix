import React, { useRef, useEffect } from 'react';

export const MathGraphCanvas = ({
  width = 600,
  height = 600,
  styleType = 'square', // 'square', 'triangle', 'circle', 'vector'
  gridRange = 8,
  renderOverlay,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  className = ""
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    // 1. Light graph paper background
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, w, h);

    const scale = Math.min(w, h) / (gridRange * 2 + 2);
    const originX = w / 2;
    const originY = h / 2;

    // 2. Minor Grid Lines (Graph Paper)
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1;

    for (let i = -gridRange * 2; i <= gridRange * 2; i++) {
      const x = originX + i * (scale / 2);
      const y = originY - i * (scale / 2);

      // Minor vertical
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      // Minor horizontal
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // 3. Major Grid Lines
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;

    for (let i = -gridRange; i <= gridRange; i++) {
      const x = originX + i * scale;
      const y = originY - i * scale;

      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // 4. Style-Specific Graph Guides
    if (styleType === 'circle') {
      // Circular concentric guide circles
      ctx.strokeStyle = '#93c5fd';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      for (let r = 2; r <= gridRange; r += 2) {
        ctx.beginPath();
        ctx.arc(originX, originY, r * scale, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.setLineDash([]);
    } else if (styleType === 'triangle') {
      // Diagonal right-triangle grid guidelines
      ctx.strokeStyle = '#fde68a';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      for (let i = -gridRange; i <= gridRange; i += 2) {
        ctx.beginPath(); ctx.moveTo(0, originY - i * scale); ctx.lineTo(w, originY - (i + gridRange * 2) * scale); ctx.stroke();
      }
      ctx.setLineDash([]);
    } else if (styleType === 'vector') {
      // Subtle directional arrow grid marks
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 0.8;
      for (let x = -gridRange; x <= gridRange; x += 3) {
        for (let y = -gridRange; y <= gridRange; y += 3) {
          const cx = originX + x * scale;
          const cy = originY - y * scale;
          ctx.beginPath();
          ctx.arc(cx, cy, 2, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    }

    // 5. Main X and Y Axes with Tick Marks & Arrows
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2.5;

    // X Axis
    ctx.beginPath(); ctx.moveTo(0, originY); ctx.lineTo(w, originY); ctx.stroke();
    // Y Axis
    ctx.beginPath(); ctx.moveTo(originX, 0); ctx.lineTo(originX, h); ctx.stroke();

    // Axis Arrows
    // Right Arrow
    ctx.fillStyle = '#475569';
    ctx.beginPath(); ctx.moveTo(w - 2, originY); ctx.lineTo(w - 10, originY - 5); ctx.lineTo(w - 10, originY + 5); ctx.fill();
    // Top Arrow
    ctx.beginPath(); ctx.moveTo(originX, 2); ctx.lineTo(originX - 5, 10); ctx.lineTo(originX + 5, 10); ctx.fill();

    // Tick Marks & Axis Numbers
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let i = -gridRange; i <= gridRange; i += 2) {
      if (i !== 0) {
        const x = originX + i * scale;
        const y = originY - i * scale;

        // X Ticks
        ctx.beginPath(); ctx.moveTo(x, originY - 4); ctx.lineTo(x, originY + 4); ctx.stroke();
        ctx.fillText(`${i}`, x, originY + 16);

        // Y Ticks
        ctx.beginPath(); ctx.moveTo(originX - 4, y); ctx.lineTo(originX + 4, y); ctx.stroke();
        ctx.fillText(`${i}`, originX - 16, y);
      }
    }

    // Origin "0" label
    ctx.fillText('0', originX - 10, originY + 12);
    ctx.fillText('X', w - 16, originY - 14);
    ctx.fillText('Y', originX + 14, 16);

    // 6. Execute custom drawing overlay if provided
    if (renderOverlay) {
      renderOverlay(ctx, { w, h, originX, originY, scale, gridRange });
    }

  }, [width, height, styleType, gridRange, renderOverlay]);

  return (
    <div className={`relative aspect-square w-full max-w-xl mx-auto rounded-3xl overflow-hidden border-2 border-slate-300 bg-slate-50 shadow-inner ${className}`}>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        className="w-full h-full object-contain touch-none"
      />
    </div>
  );
};

export default MathGraphCanvas;
