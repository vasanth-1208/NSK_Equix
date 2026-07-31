"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

interface EquationItemProps {
  text: string;
  position: [number, number, number];
  color: string;
  speed: number;
}

function FloatingEquation({ text, position, color, speed }: EquationItemProps) {
  const textRef = useRef<THREE.Mesh | null>(null);
  const initialY = position[1];

  useFrame((state) => {
    const textMesh = textRef.current;
    if (!textMesh) return;
    
    // Slow float up and down
    const time = state.clock.getElapsedTime();
    textMesh.position.y = initialY + Math.sin(time * speed) * 0.4;
    
    // Subtle rotation
    textMesh.rotation.y = Math.sin(time * speed * 0.5) * 0.15;
    textMesh.rotation.x = Math.cos(time * speed * 0.5) * 0.1;
  });

  return (
    <Text
      ref={textRef}
      position={position}
      fontSize={0.55}
      color={color}
      anchorX="center"
      anchorY="middle"
      maxWidth={5}
      font="https://fonts.gstatic.com/s/jetbrainsmono/v18/tU3oEJ0555-oYg1Rec644Fw.woff" // Public font URL for monospace equation feel
    >
      {text}
    </Text>
  );
}

export function MathObjects() {
  const equations: EquationItemProps[] = [
    {
      text: "∫ f(x) dx = F(x) + C",
      position: [-5, 3, -3],
      color: "#818cf8",
      speed: 0.6,
    },
    {
      text: "e^(iπ) + 1 = 0",
      position: [4, 2.5, -4],
      color: "#34d399",
      speed: 0.8,
    },
    {
      text: "∇ × E = -∂B/∂t",
      position: [-4.5, -2, -2],
      color: "#f472b6",
      speed: 0.5,
    },
    {
      text: "∑ n=1^∞ (1/n²)",
      position: [5, -2, -3],
      color: "#fbbf24",
      speed: 0.7,
    },
    {
      text: "dy/dx = f'(x)",
      position: [0, 3.5, -5],
      color: "#a78bfa",
      speed: 0.9,
    },
    {
      text: "Δx · Δp ≥ ℏ/2",
      position: [-1, -3.2, -4],
      color: "#2dd4bf",
      speed: 0.75,
    },
  ];

  return (
    <>
      {equations.map((eq, i) => (
        <FloatingEquation key={i} {...eq} />
      ))}
    </>
  );
}
