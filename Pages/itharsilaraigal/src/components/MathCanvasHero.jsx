import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, ArrowRight, Play, Compass, Award, BookOpen, Layers, CheckCircle2 } from 'lucide-react';

export default function MathCanvasHero({ stats, onStartLearning, onExploreCourses }) {
  const canvasRef = useRef(null);

  // Counter animations state
  const [counts, setCounts] = useState({
    students: 0,
    courses: 0,
    lessons: 0,
    exercises: 0,
    certificates: 0,
  });

  // Animated numbers increment effect
  useEffect(() => {
    const targetStudents = stats?.students || 125400;
    const targetCourses = stats?.courses || 84;
    const targetLessons = 1840;
    const targetExercises = 14500;
    const targetCertificates = stats?.certificatesIssued || 98200;

    let startTime = null;
    const duration = 2000;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOutProgress = 1 - Math.pow(1 - progress, 3);

      setCounts({
        students: Math.floor(easeOutProgress * targetStudents),
        courses: Math.floor(easeOutProgress * targetCourses),
        lessons: Math.floor(easeOutProgress * targetLessons),
        exercises: Math.floor(easeOutProgress * targetExercises),
        certificates: Math.floor(easeOutProgress * targetCertificates),
      });

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [stats]);

  // Interactive Math Canvas background effect (Floating symbols + 3D rotating geometry wireframe)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    // Floating symbols setup
    const symbols = ['π', 'Σ', '∞', '∫', '√', 'Δ', '∂', '≈', '∇', '⊕', 'f(x)', 'e^{iπ}+1=0', 'Ax=λx', 'dy/dx', 'A²+B²=C²'];
    const particles = Array.from({ length: 35 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      size: Math.random() * 16 + 14,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: (Math.random() - 0.5) * 0.4 - 0.2,
      opacity: Math.random() * 0.4 + 0.15,
      angle: Math.random() * Math.PI * 2,
      angularVelocity: (Math.random() - 0.5) * 0.01,
    }));

    // 3D Icosahedron wireframe points
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVertices = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];
    // Scale vertices
    const vertices = rawVertices.map(([x, y, z]) => [x * 110, y * 110, z * 110]);

    // Edges
    const edges = [];
    for (let i = 0; i < vertices.length; i++) {
      for (let j = i + 1; j < vertices.length; j++) {
        const d2 =
          Math.pow(vertices[i][0] - vertices[j][0], 2) +
          Math.pow(vertices[i][1] - vertices[j][1], 2) +
          Math.pow(vertices[i][2] - vertices[j][2], 2);
        if (Math.abs(d2 - 4 * 110 * 110) < 500) {
          edges.push([i, j]);
        }
      }
    }

    let rotX = 0;
    let rotY = 0;
    let time = 0;

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Draw subtle coordinate grid plane
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.05)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw animated Sine Wave curves
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.15)';
      ctx.lineWidth = 2;
      for (let x = 0; x < width; x += 5) {
        const y = height * 0.5 + Math.sin(x * 0.008 + time) * 45 + Math.cos(x * 0.004 - time) * 20;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Render Floating Math Symbols
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.angle += p.angularVelocity;

        if (p.x < -50) p.x = width + 50;
        if (p.x > width + 50) p.x = -50;
        if (p.y < -50) p.y = height + 50;
        if (p.y > height + 50) p.y = -50;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.font = `bold ${p.size}px "Fira Code", monospace`;
        ctx.fillStyle = `rgba(37, 99, 235, ${p.opacity})`;
        ctx.fillText(p.symbol, 0, 0);
        ctx.restore();
      });

      // Render 3D Rotating Math Solid (right side of hero)
      const centerX = width > 1024 ? width * 0.78 : width * 0.5;
      const centerY = height * 0.45;
      rotX += 0.006;
      rotY += 0.008;

      const projected = vertices.map(([x, y, z]) => {
        // Rotate Y
        let x1 = x * Math.cos(rotY) + z * Math.sin(rotY);
        let z1 = -x * Math.sin(rotY) + z * Math.cos(rotY);
        // Rotate X
        let y2 = y * Math.cos(rotX) - z1 * Math.sin(rotX);
        let z2 = y * Math.sin(rotX) + z1 * Math.cos(rotX);
        // Perspective projection
        const scale = 380 / (380 + z2);
        return [centerX + x1 * scale, centerY + y2 * scale];
      });

      ctx.strokeStyle = 'rgba(37, 99, 235, 0.4)';
      ctx.lineWidth = 1.5;

      edges.forEach(([i, j]) => {
        ctx.beginPath();
        ctx.moveTo(projected[i][0], projected[i][1]);
        ctx.lineTo(projected[j][0], projected[j][1]);
        ctx.stroke();
      });

      // Node glows
      projected.forEach(([px, py]) => {
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = '#2563EB';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative w-full min-h-[92vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-blue-50/60 via-white to-white math-grid-pattern pt-8 pb-16">
      
      {/* Background Interactive Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Copy & Actions */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-blue-200 shadow-sm shadow-blue-500/10">
              <span className="flex h-2 w-2 rounded-full bg-brand-600 animate-ping"></span>
              <Sparkles className="w-4 h-4 text-brand-600" />
              <span className="text-xs font-bold text-slate-800 tracking-wide uppercase">
                Next-Gen AI Mathematics Engine
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight">
              Discover the Beauty of <br />
              <span className="text-gradient-blue relative">
                Mathematics
                <svg className="absolute left-0 -bottom-2 w-full h-3 text-brand-400 opacity-60" viewBox="0 0 300 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 9C60 3 200 3 297 9" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </span>{' '}
              with EquiX
            </h1>

            {/* Subtitle */}
            <div className="flex flex-wrap items-center gap-3 text-lg sm:text-xl font-medium text-slate-600">
              <span className="inline-flex items-center font-bold text-brand-600 bg-blue-50 px-3 py-1 rounded-lg border border-blue-100">Learn.</span>
              <span className="inline-flex items-center font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg border border-blue-100">Explore.</span>
              <span className="inline-flex items-center font-bold text-indigo-600 bg-blue-50 px-3 py-1 rounded-lg border border-blue-100">Visualize.</span>
              <span className="inline-flex items-center font-bold text-sky-600 bg-blue-50 px-3 py-1 rounded-lg border border-blue-100">Master.</span>
            </div>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Step into an immersive, interactive mathematics platform powered by artificial intelligence. Experience dynamic 3D geometric proofs, vector field simulations, and personalized problem step breakdowns designed to inspire clarity and mastery.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onStartLearning}
                className="bg-brand-600 hover:bg-brand-700 text-white font-bold text-base px-8 py-4 rounded-2xl shadow-xl shadow-brand-600/30 hover:shadow-2xl hover:shadow-brand-600/40 hover:-translate-y-0.5 transition-all flex items-center justify-center space-x-3 group"
              >
                <span>Start Learning Free</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreCourses}
                className="bg-white/90 hover:bg-white text-slate-800 font-bold text-base px-7 py-4 rounded-2xl border border-slate-200 hover:border-brand-300 shadow-sm hover:shadow-md transition-all flex items-center justify-center space-x-2"
              >
                <Compass className="w-5 h-5 text-brand-600" />
                <span>Explore Courses</span>
              </button>
            </div>

            {/* Trust signals */}
            <div className="flex items-center space-x-6 text-xs text-slate-500 font-medium pt-2">
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>100% Free Core Access</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Instant AI Problem Hints</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Verifiable Certificates</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual Glass Card */}
          <div className="lg:col-span-5 relative">
            
            {/* Ambient Backlight Glow */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-brand-500/20 to-sky-400/20 rounded-3xl blur-2xl -z-10"></div>

            <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
              
              <div className="flex items-center justify-between border-b border-blue-100 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                  <span className="text-xs font-mono text-slate-400 ml-2">EquiX 3D Geometry Sandbox v2.4</span>
                </div>
                <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-100 text-brand-700 font-mono">
                  LIVE VISUALIZER
                </span>
              </div>

              {/* Sample Math Equation Interactive Card */}
              <div className="bg-slate-900 text-white rounded-2xl p-5 font-mono text-sm space-y-3 shadow-inner">
                <div className="flex justify-between text-xs text-slate-400">
                  <span>// Euler's Identity Proof</span>
                  <span className="text-emerald-400">STATUS: CONVERGED</span>
                </div>
                <div className="text-center text-xl font-bold text-blue-300 py-2 tracking-widest border-y border-slate-800">
                  e<sup>iπ</sup> + 1 = 0
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-300">
                  <div className="bg-slate-800/70 p-2 rounded">e = 2.71828...</div>
                  <div className="bg-slate-800/70 p-2 rounded">i = √(-1)</div>
                  <div className="bg-slate-800/70 p-2 rounded">π = 3.14159...</div>
                  <div className="bg-slate-800/70 p-2 rounded text-emerald-300">Residue = 0.000</div>
                </div>
              </div>

              {/* Live Mini Preview Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-blue-50/80 p-3 rounded-xl border border-blue-100 flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center font-bold text-xs">
                    ∂x
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">Calculus III</p>
                    <p className="text-[10px] text-slate-500">Multivariable</p>
                  </div>
                </div>

                <div className="bg-blue-50/80 p-3 rounded-xl border border-blue-100 flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-lg bg-sky-500 text-white flex items-center justify-center font-bold text-xs">
                    [A]
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800">Linear Algebra</p>
                    <p className="text-[10px] text-slate-500">Eigenvectors</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Animated Counter Statistics Banner */}
        <div className="mt-16 pt-8 border-t border-blue-100/80">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
            
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-black text-brand-600 font-mono tracking-tight">
                {counts.students.toLocaleString()}+
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wider">Active Students</p>
            </div>

            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-black text-slate-900 font-mono tracking-tight">
                {counts.courses.toLocaleString()}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wider">Interactive Courses</p>
            </div>

            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-black text-brand-600 font-mono tracking-tight">
                {counts.lessons.toLocaleString()}+
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wider">Visual Lessons</p>
            </div>

            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-black text-slate-900 font-mono tracking-tight">
                {counts.exercises.toLocaleString()}+
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wider">AI Exercises</p>
            </div>

            <div className="col-span-2 md:col-span-1 space-y-1">
              <p className="text-3xl sm:text-4xl font-black text-brand-600 font-mono tracking-tight">
                {counts.certificates.toLocaleString()}+
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wider">Certificates Awarded</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
