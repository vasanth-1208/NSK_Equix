import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Rotate3d, Globe, Sparkles } from 'lucide-react';
import { audioSynth } from '../../utils/audioSynth';

export const Circle3D = () => {
  const containerRef = useRef(null);
  const [sliceHeight, setSliceHeight] = useState(0); // -4 to +4
  const sphereRadius = 5;

  // Cross section circle radius r_slice = √(R² - h²)
  const sliceRadius = Math.sqrt(Math.max(0, sphereRadius * sphereRadius - sliceHeight * sliceHeight));

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 600;
    const height = 400;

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
    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    const dirLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
    dirLight.position.set(10, 15, 10);
    scene.add(dirLight);

    // 3D Outer Wireframe Sphere
    const sphereGeo = new THREE.SphereGeometry(sphereRadius, 32, 32);
    const sphereMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      wireframe: true,
      transparent: true,
      opacity: 0.3
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(sphereMesh);

    // 2D Circle Cross-Section Slice Mesh
    const sliceGeo = new THREE.CircleGeometry(sliceRadius, 64);
    const sliceMat = new THREE.MeshStandardMaterial({
      color: 0xec4899,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.6
    });
    const sliceMesh = new THREE.Mesh(sliceGeo, sliceMat);
    sliceMesh.rotation.x = Math.PI / 2;
    sliceMesh.position.y = sliceHeight;
    scene.add(sliceMesh);

    // Slice Border Ring
    const ringGeo = new THREE.RingGeometry(sliceRadius - 0.08, sliceRadius + 0.08, 64);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.y = sliceHeight;
    scene.add(ringMesh);

    // Orbiting Satellite Planet
    const satGeo = new THREE.SphereGeometry(0.6, 16, 16);
    const satMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b });
    const satellite = new THREE.Mesh(satGeo, satMat);
    scene.add(satellite);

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
    let time = 0;
    const animate = () => {
      reqId = requestAnimationFrame(animate);
      time += 0.02;
      sphereMesh.rotation.y += 0.005;

      // Orbit satellite along the cross section circle edge
      satellite.position.x = Math.cos(time) * sliceRadius;
      satellite.position.z = Math.sin(time) * sliceRadius;
      satellite.position.y = sliceHeight;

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
  }, [sliceHeight, sliceRadius]);

  return (
    <div className="w-full bg-slate-950 rounded-3xl p-6 shadow-2xl border border-slate-800 text-white my-6">
      
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-brand-600/30 text-brand-400 rounded-2xl border border-brand-500/30">
            <Globe className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="font-extrabold text-lg text-white">3D Sphere & Cross-Section Circle</h3>
            <p className="text-xs text-slate-400">Click & Drag to rotate 3D sphere • Adjust plane height to slice sphere into 2D circles</p>
          </div>
        </div>

        <span className="text-xs bg-pink-500/20 text-pink-300 font-bold px-3 py-1 rounded-full border border-pink-400/30">
          r_slice = √(R² - h²)
        </span>
      </div>

      {/* 3D Viewport */}
      <div className="relative w-full rounded-2xl overflow-hidden my-4 border border-slate-800 bg-slate-900 shadow-inner">
        <div ref={containerRef} className="w-full h-[400px] cursor-grab active:cursor-grabbing" />

        {/* Slice Radius Badge */}
        <div className="absolute bottom-4 right-4 bg-slate-900/90 backdrop-blur-md p-3.5 rounded-2xl border border-slate-800 shadow-lg font-mono text-xs space-y-1">
          <div className="text-slate-400">Sphere Radius R = {sphereRadius} units</div>
          <div className="text-pink-400 font-extrabold text-sm">
            Cross-Section Circle Radius r = {sliceRadius.toFixed(2)} units
          </div>
        </div>
      </div>

      {/* Slider for Plane Slicing Height */}
      <div className="bg-slate-900/50 p-4 rounded-2xl border border-slate-800 space-y-2">
        <div className="flex justify-between text-xs font-bold text-pink-400">
          <span>Cutting Plane Height (h): {sliceHeight}</span>
          <span>Slice Circle Radius r = {sliceRadius.toFixed(2)}</span>
        </div>
        <input
          type="range"
          min="-4"
          max="4"
          step="0.2"
          value={sliceHeight}
          onChange={(e) => { setSliceHeight(parseFloat(e.target.value)); audioSynth.playClick(); }}
          className="w-full accent-pink-500"
        />
      </div>

    </div>
  );
};

export default Circle3D;
