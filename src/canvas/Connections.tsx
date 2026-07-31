"use client";

import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Connections({ count = 25 }) {
  const lineRef = useRef<THREE.LineSegments | null>(null);
  const instancedNodesRef = useRef<THREE.InstancedMesh | null>(null);

  // Initialize node positions and velocities
  const [nodes, velocities] = useMemo(() => {
    const pts = [];
    const vels = [];
    for (let i = 0; i < count; i++) {
      pts.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 14,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 6
        )
      );
      vels.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.015,
          (Math.random() - 0.5) * 0.015,
          (Math.random() - 0.5) * 0.01
        )
      );
    }
    return [pts, vels];
  }, [count]);

  // Spherical geometry for nodes
  const sphereGeom = useMemo(() => new THREE.SphereGeometry(0.08, 8, 8), []);
  const nodeMaterial = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: "#10b981",
        transparent: true,
        opacity: 0.8,
      }),
    []
  );

  // Buffer array for line connection lines
  // Max potential connections: count * (count - 1) / 2
  const linePositions = useMemo(() => new Float32Array(count * count * 6), [count]);

  useFrame(() => {
    // 1. Move nodes
    for (let i = 0; i < count; i++) {
      nodes[i].add(velocities[i]);

      // Bounce off imaginary walls
      if (Math.abs(nodes[i].x) > 8) velocities[i].x *= -1;
      if (Math.abs(nodes[i].y) > 6) velocities[i].y *= -1;
      if (Math.abs(nodes[i].z) > 4) velocities[i].z *= -1;
    }

    // 2. Set instanced positions for nodes
    const tempObject = new THREE.Object3D();
    const instancedMesh = instancedNodesRef.current;
    if (instancedMesh) {
      for (let i = 0; i < count; i++) {
        tempObject.position.copy(nodes[i]);
        tempObject.updateMatrix();
        instancedMesh.setMatrixAt(i, tempObject.matrix);
      }
      instancedMesh.instanceMatrix.needsUpdate = true;
    }

    // 3. Find connections and update lines
    const lines = lineRef.current;
    if (lines) {
      let index = 0;
      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const dist = nodes[i].distanceTo(nodes[j]);
          // If within threshold, create connection line segments
          if (dist < 3.5) {
            linePositions[index++] = nodes[i].x;
            linePositions[index++] = nodes[i].y;
            linePositions[index++] = nodes[i].z;

            linePositions[index++] = nodes[j].x;
            linePositions[index++] = nodes[j].y;
            linePositions[index++] = nodes[j].z;
          }
        }
      }

      // Fill remaining positions with the first node coordinate (effectively 0-length line segments)
      // to avoid visual glitches or line wrapping
      const totalElements = linePositions.length;
      while (index < totalElements) {
        linePositions[index++] = nodes[0].x;
        linePositions[index++] = nodes[0].y;
        linePositions[index++] = nodes[0].z;
      }

      lines.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <>
      {/* Node Spheres */}
      <instancedMesh
        ref={instancedNodesRef}
        args={[sphereGeom, nodeMaterial, count]}
      />

      {/* Connection Lines */}
      <lineSegments ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#34d399"
          transparent
          opacity={0.25}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </>
  );
}
