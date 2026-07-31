"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Grid } from "./Grid";
import { Lights } from "./Lights";
import { Particles } from "./Particles";
import { Connections } from "./Connections";
import { MathObjects } from "./MathObjects";
import { Camera } from "./Camera";
import { Effects } from "./Effects";

export default function Scene() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
      <Canvas
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 8], fov: 60 }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <Lights />
          <Grid />
          <Particles count={500} />
          <Connections count={20} />
          <MathObjects />
          <Camera />
          <Effects />
        </Suspense>
      </Canvas>
    </div>
  );
}
