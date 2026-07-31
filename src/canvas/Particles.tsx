"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Particles({ count = 800 }) {
  const pointsRef = useRef<THREE.Points | null>(null);

  // Generate random particle data
  const [positions, originalPositions, velocities] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const orig = new Float32Array(count * 3);
    const vels = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Spawn inside a sphere
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = 2 + Math.random() * 10;

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = (Math.random() - 0.5) * 10;

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      orig[i * 3] = x;
      orig[i * 3 + 1] = y;
      orig[i * 3 + 2] = z;

      // Small velocities
      vels[i * 3] = (Math.random() - 0.5) * 0.02;
      vels[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
      vels[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    }

    return [pos, orig, vels];
  }, [count]);

  // Create a round texture for particles
  const particleTexture = useMemo(() => {
    if (typeof window === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
      grad.addColorStop(0, "rgba(255, 255, 255, 1)");
      grad.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 16, 16);
    }
    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }, []);

  useFrame((state) => {
    const points = pointsRef.current;
    if (!points) return;

    const geo = points.geometry;
    const posAttr = geo.attributes.position;
    if (!posAttr) return;

    const { mouse } = state;
    // Map normalized mouse coordinates [-1, 1] to 3D bounds
    const targetX = mouse.x * 12;
    const targetY = mouse.y * 8;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Update position with velocity (drift)
      positions[i3] += velocities[i3];
      positions[i3 + 1] += velocities[i3 + 1];
      positions[i3 + 2] += velocities[i3 + 2];

      // Mouse attraction physics
      const dx = targetX - positions[i3];
      const dy = targetY - positions[i3 + 1];
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 5) {
        // Soft pull towards mouse
        const force = (5 - dist) * 0.01;
        positions[i3] += (dx / dist) * force;
        positions[i3 + 1] += (dy / dist) * force;
      } else {
        // Return slowly to original position bounds
        positions[i3] += (originalPositions[i3] - positions[i3]) * 0.01;
        positions[i3 + 1] += (originalPositions[i3 + 1] - positions[i3 + 1]) * 0.01;
      }

      // Bounds checking (keep within screen area)
      if (Math.abs(positions[i3]) > 20) velocities[i3] *= -1;
      if (Math.abs(positions[i3 + 1]) > 15) velocities[i3 + 1] *= -1;
    }

    posAttr.needsUpdate = true;
    
    // Rotate particle system slowly
    points.rotation.y += 0.001;
    points.rotation.x += 0.0005;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        color="#818cf8"
        transparent
        opacity={0.6}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        map={particleTexture || undefined}
      />
    </points>
  );
}
