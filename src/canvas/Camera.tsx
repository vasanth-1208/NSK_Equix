"use client";

import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Camera() {
  useFrame((state) => {
    const { camera, mouse } = state;
    // Interpolate camera coordinates based on mouse position
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, mouse.x * 3, 0.03);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, mouse.y * 2, 0.03);
    camera.lookAt(0, 0, -2);
  });

  return null;
}
