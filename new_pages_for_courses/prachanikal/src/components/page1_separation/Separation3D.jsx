import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Box, Rotate3d, Compass, Move3D, Sparkles } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

export const Separation3D = () => {
  const containerRef = useRef(null);
  
  // 3D Point coordinates (X, Y, Z)
  const [posA, setPosA] = useState({ x: -3, y: 2, z: 2 });
  const [posB, setPosB] = useState({ x: 3, y: -2, z: -2 });

  // 3D Distance calculation
  const dx = posB.x - posA.x;
  const dy = posB.y - posA.y;
  const dz = posB.z - posA.z;
  const dist3D = Math.sqrt(dx * dx + dy * dy + dz * dz);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Dimensions
    const width = container.clientWidth || 600;
    const height = 400;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#090d16');

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(12, 10, 14);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0x3b82f6, 1.2);
    dirLight.position.set(10, 20, 10);
    scene.add(dirLight);

    // 3D Grid Floor
    const gridHelper = new THREE.GridHelper(20, 20, 0x3b82f6, 0x1e293b);
    gridHelper.position.y = -5;
    scene.add(gridHelper);

    // 3D Axes (X = Red, Y = Green, Z = Blue)
    const axesHelper = new THREE.AxesHelper(6);
    scene.add(axesHelper);

    // Sphere A (Blue)
    const geoA = new THREE.SphereGeometry(0.7, 32, 32);
    const matA = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.2, metalness: 0.5 });
    const sphereA = new THREE.Mesh(geoA, matA);
    sphereA.position.set(posA.x, posA.y, posA.z);
    scene.add(sphereA);

    // Sphere B (Pink)
    const geoB = new THREE.SphereGeometry(0.7, 32, 32);
    const matB = new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.2, metalness: 0.5 });
    const sphereB = new THREE.Mesh(geoB, matB);
    sphereB.position.set(posB.x, posB.y, posB.z);
    scene.add(sphereB);

    // Connecting Laser Line Beam
    const lineMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, linewidth: 3 });
    const lineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(posA.x, posA.y, posA.z),
      new THREE.Vector3(posB.x, posB.y, posB.z)
    ]);
    const laserLine = new THREE.Line(lineGeo, lineMat);
    scene.add(laserLine);

    // Mouse drag rotation simulation
    let isMouseDown = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (e) => {
      isMouseDown = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isMouseDown) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      const radius = camera.position.length();
      let theta = Math.atan2(camera.position.x, camera.position.z);
      let phi = Math.acos(camera.position.y / radius);

      theta -= deltaX * 0.008;
      phi = Math.max(0.1, Math.min(Math.PI - 0.1, phi - deltaY * 0.008));

      camera.position.x = radius * Math.sin(phi) * Math.sin(theta);
      camera.position.y = radius * Math.cos(phi);
      camera.position.z = radius * Math.sin(phi) * Math.cos(theta);
      camera.lookAt(0, 0, 0);

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => { isMouseDown = false; };

    const domElement = renderer.domElement;
    domElement.addEventListener('pointerdown', onMouseDown);
    domElement.addEventListener('pointermove', onMouseMove);
    domElement.addEventListener('pointerup', onMouseUp);

    // Animation Loop
    let reqId;
    const animate = () => {
      reqId = requestAnimationFrame(animate);
      sphereA.rotation.y += 0.01;
      sphereB.rotation.y += 0.01;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(reqId);
      domElement.removeEventListener('pointerdown', onMouseDown);
      domElement.removeEventListener('pointermove', onMouseMove);
      domElement.removeEventListener('pointerup', onMouseUp);
      if (container) container.innerHTML = '';
    };
  }, [posA, posB]);

  return (
    <div className="w-full bg-slate-950 rounded-3xl p-6 shadow-2xl border border-slate-800 text-white my-6">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-brand-600/30 text-brand-400 rounded-2xl border border-brand-500/30">
            <Rotate3d className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="font-extrabold text-lg text-white">3D Distance in Space</h3>
            <p className="text-xs text-slate-400">Click & Drag to rotate 3D viewport in space • Adjust XYZ position</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs bg-brand-900/60 text-sky-300 font-bold px-3 py-1 rounded-full border border-brand-700">
            Three.js WebGL Engine
          </span>
        </div>
      </div>

      {/* 3D Canvas Viewport */}
      <div className="relative w-full rounded-2xl overflow-hidden my-4 border border-slate-800 shadow-inner bg-slate-900">
        <div ref={containerRef} className="w-full h-[400px] cursor-grab active:cursor-grabbing" />

        {/* Floating Controls Overlay */}
        <div className="absolute top-4 left-4 bg-slate-900/90 backdrop-blur-md p-3 rounded-2xl border border-slate-800 text-xs space-y-2 max-w-xs shadow-lg">
          <div className="font-bold text-sky-300 flex items-center space-x-1">
            <Move3D className="w-4 h-4" />
            <span>3D Controls</span>
          </div>

          <div className="space-y-1 text-[11px] text-slate-300">
            <div>Sphere A: <span className="font-mono text-brand-400 font-bold">({posA.x}, {posA.y}, {posA.z})</span></div>
            <div>Sphere B: <span className="font-mono text-pink-400 font-bold">({posB.x}, {posB.y}, {posB.z})</span></div>
          </div>
        </div>

        {/* 3D Formula Badge */}
        <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-slate-800 shadow-lg">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">3D Distance Vector Formula</span>
          <span className="text-sm font-extrabold text-emerald-400 font-mono">
            d = √({dx}² + {dy}² + {dz}²) = {dist3D.toFixed(2)} units
          </span>
        </div>
      </div>

      {/* Sliders to Adjust 3D Position */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 bg-slate-900/50 p-4 rounded-2xl border border-slate-800/80">
        
        {/* Point A Sliders */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-brand-400 uppercase tracking-wide">Adjust Sphere A (Blue)</span>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div>
              <label className="text-[10px] text-slate-400">X: {posA.x}</label>
              <input type="range" min="-5" max="5" value={posA.x} onChange={(e) => { setPosA({ ...posA, x: parseInt(e.target.value) }); audioSynth.playClick(); }} className="w-full accent-brand-500" />
            </div>
            <div>
              <label className="text-[10px] text-slate-400">Y: {posA.y}</label>
              <input type="range" min="-5" max="5" value={posA.y} onChange={(e) => { setPosA({ ...posA, y: parseInt(e.target.value) }); audioSynth.playClick(); }} className="w-full accent-brand-500" />
            </div>
            <div>
              <label className="text-[10px] text-slate-400">Z: {posA.z}</label>
              <input type="range" min="-5" max="5" value={posA.z} onChange={(e) => { setPosA({ ...posA, z: parseInt(e.target.value) }); audioSynth.playClick(); }} className="w-full accent-brand-500" />
            </div>
          </div>
        </div>

        {/* Point B Sliders */}
        <div className="space-y-2">
          <span className="text-xs font-bold text-pink-400 uppercase tracking-wide">Adjust Sphere B (Pink)</span>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div>
              <label className="text-[10px] text-slate-400">X: {posB.x}</label>
              <input type="range" min="-5" max="5" value={posB.x} onChange={(e) => { setPosB({ ...posB, x: parseInt(e.target.value) }); audioSynth.playClick(); }} className="w-full accent-pink-500" />
            </div>
            <div>
              <label className="text-[10px] text-slate-400">Y: {posB.y}</label>
              <input type="range" min="-5" max="5" value={posB.y} onChange={(e) => { setPosB({ ...posB, y: parseInt(e.target.value) }); audioSynth.playClick(); }} className="w-full accent-pink-500" />
            </div>
            <div>
              <label className="text-[10px] text-slate-400">Z: {posB.z}</label>
              <input type="range" min="-5" max="5" value={posB.z} onChange={(e) => { setPosB({ ...posB, z: parseInt(e.target.value) }); audioSynth.playClick(); }} className="w-full accent-pink-500" />
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default Separation3D;
