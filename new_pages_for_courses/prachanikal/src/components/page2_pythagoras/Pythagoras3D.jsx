import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Rotate3d, Box, Sparkles } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

export const Pythagoras3D = () => {
  const containerRef = useRef(null);

  // 3D Box Dimensions (Width, Height, Depth)
  const [dim, setDim] = useState({ w: 4, h: 3, d: 5 });

  // 2D Base Diagonal d1 = √(w² + h²)
  const baseDiag = Math.sqrt(dim.w * dim.w + dim.h * dim.h);
  // 3D Space Diagonal D = √(w² + h² + d²)
  const spaceDiag = Math.sqrt(dim.w * dim.w + dim.h * dim.h + dim.d * dim.d);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = 400;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0b0f19');

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(10, 8, 12);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    const dirLight = new THREE.DirectionalLight(0x3b82f6, 1.2);
    dirLight.position.set(10, 15, 10);
    scene.add(dirLight);

    // 3D Box Wireframe Geometry
    const boxGeo = new THREE.BoxGeometry(dim.w, dim.h, dim.d);
    const boxEdges = new THREE.EdgesGeometry(boxGeo);
    const boxLine = new THREE.LineSegments(boxEdges, new THREE.LineBasicMaterial({ color: 0x475569, linewidth: 2 }));
    scene.add(boxLine);

    // Translucent Box mesh
    const boxMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, transparent: true, opacity: 0.3 });
    const boxMesh = new THREE.Mesh(boxGeo, boxMat);
    scene.add(boxMesh);

    // 3D Space Diagonal Laser Line (Corner to opposite corner)
    const diagMat = new THREE.LineBasicMaterial({ color: 0xf59e0b, linewidth: 4 });
    const diagGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-dim.w / 2, -dim.h / 2, -dim.d / 2),
      new THREE.Vector3(dim.w / 2, dim.h / 2, dim.d / 2)
    ]);
    const spaceDiagLine = new THREE.Line(diagGeo, diagMat);
    scene.add(spaceDiagLine);

    // 2D Base Diagonal Line
    const baseMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, linewidth: 3 });
    const baseGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-dim.w / 2, -dim.h / 2, -dim.d / 2),
      new THREE.Vector3(dim.w / 2, -dim.h / 2, dim.d / 2)
    ]);
    const baseDiagLine = new THREE.Line(baseGeo, baseMat);
    scene.add(baseDiagLine);

    // Mouse Rotation Controls
    let isMouseDown = false;
    let prevMouse = { x: 0, y: 0 };

    const onMouseDown = (e) => { isMouseDown = true; prevMouse = { x: e.clientX, y: e.clientY }; };
    const onMouseMove = (e) => {
      if (!isMouseDown) return;
      const dx = e.clientX - prevMouse.x;
      const dy = e.clientY - prevMouse.y;

      const radius = camera.position.length();
      let theta = Math.atan2(camera.position.x, camera.position.z);
      let phi = Math.acos(camera.position.y / radius);

      theta -= dx * 0.008;
      phi = Math.max(0.1, Math.min(Math.PI - 0.1, phi - dy * 0.008));

      camera.position.x = radius * Math.sin(phi) * Math.sin(theta);
      camera.position.y = radius * Math.cos(phi);
      camera.position.z = radius * Math.sin(phi) * Math.cos(theta);
      camera.lookAt(0, 0, 0);

      prevMouse = { x: e.clientX, y: e.clientY };
    };
    const onMouseUp = () => { isMouseDown = false; };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onMouseDown);
    dom.addEventListener('pointermove', onMouseMove);
    dom.addEventListener('pointerup', onMouseUp);

    let reqId;
    const animate = () => {
      reqId = requestAnimationFrame(animate);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(reqId);
      dom.removeEventListener('pointerdown', onMouseDown);
      dom.removeEventListener('pointermove', onMouseMove);
      dom.removeEventListener('pointerup', onMouseUp);
      if (container) container.innerHTML = '';
    };
  }, [dim]);

  return (
    <div className="w-full bg-slate-950 rounded-3xl p-6 shadow-2xl border border-slate-800 text-white my-6">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-brand-600/30 text-brand-400 rounded-2xl border border-brand-500/30">
            <Box className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="font-extrabold text-lg text-white">3D Box Space Diagonal (Pythagoras in 3D)</h3>
            <p className="text-xs text-slate-400">Click & Drag to rotate 3D box • Calculate corner-to-corner diagonal D</p>
          </div>
        </div>

        <span className="text-xs bg-amber-500/20 text-amber-300 font-bold px-3 py-1 rounded-full border border-amber-400/30">
          D² = w² + h² + d²
        </span>
      </div>

      {/* 3D Viewport */}
      <div className="relative w-full rounded-2xl overflow-hidden my-4 border border-slate-800 bg-slate-900 shadow-inner">
        <div ref={containerRef} className="w-full h-[400px] cursor-grab active:cursor-grabbing" />

        {/* Diagonal Metric Badge */}
        <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur-md p-3.5 rounded-2xl border border-slate-800 shadow-lg font-mono text-xs space-y-1">
          <div className="text-sky-400">Base Diagonal d = √({dim.w}² + {dim.d}²) = {baseDiag.toFixed(2)}</div>
          <div className="text-amber-400 font-extrabold text-sm">
            Space Diagonal D = √({dim.w}² + {dim.h}² + {dim.d}²) = {spaceDiag.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Sliders for W, H, D */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 bg-slate-900/50 p-4 rounded-2xl border border-slate-800">
        <div>
          <label className="text-xs font-bold text-sky-400">Width (w): {dim.w}</label>
          <input type="range" min="2" max="8" value={dim.w} onChange={(e) => { setDim({ ...dim, w: parseInt(e.target.value) }); audioSynth.playClick(); }} className="w-full accent-sky-500" />
        </div>
        <div>
          <label className="text-xs font-bold text-pink-400">Height (h): {dim.h}</label>
          <input type="range" min="2" max="8" value={dim.h} onChange={(e) => { setDim({ ...dim, h: parseInt(e.target.value) }); audioSynth.playClick(); }} className="w-full accent-pink-500" />
        </div>
        <div>
          <label className="text-xs font-bold text-emerald-400">Depth (d): {dim.d}</label>
          <input type="range" min="2" max="8" value={dim.d} onChange={(e) => { setDim({ ...dim, d: parseInt(e.target.value) }); audioSynth.playClick(); }} className="w-full accent-emerald-500" />
        </div>
      </div>

    </div>
  );
};

export default Pythagoras3D;
