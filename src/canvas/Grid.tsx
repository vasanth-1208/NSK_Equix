"use client";

import React from "react";
import { Grid as DreiGrid } from "@react-three/drei";

export function Grid() {
  return (
    <DreiGrid
      position={[0, -2, 0]}
      args={[30, 30]}
      cellSize={1}
      cellThickness={0.5}
      cellColor="#1e293b"
      sectionSize={5}
      sectionThickness={1}
      sectionColor="#6366f1"
      fadeDistance={25}
      infiniteGrid
    />
  );
}
