"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Lights() {
  const followLightRef = useRef<THREE.PointLight | null>(null);

  useFrame((state) => {
    const { mouse } = state;
    if (followLightRef.current) {
      // Smoothly interpolate the light position to follow mouse
      followLightRef.current.position.x = THREE.MathUtils.lerp(
        followLightRef.current.position.x,
        mouse.x * 12,
        0.1
      );
      followLightRef.current.position.y = THREE.MathUtils.lerp(
        followLightRef.current.position.y,
        mouse.y * 8,
        0.1
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 10, 5]} intensity={0.5} color="#6366f1" />
      <pointLight
        ref={followLightRef}
        position={[0, 0, 5]}
        intensity={2.5}
        distance={20}
        color="#ec4899"
      />
      <pointLight position={[-10, -5, -5]} intensity={1} color="#10b981" />
    </>
  );
}
