"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { cn } from "../../lib/utils";
import { useCursor } from "../../providers/CursorProvider";

export interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
  glowColor?: "indigo" | "emerald" | "pink" | "none";
  tilt?: boolean;
  hoverGlow?: boolean;
  children: React.ReactNode;
}

export function Card({
  className,
  glowColor = "indigo",
  tilt = true,
  hoverGlow = true,
  children,
  onMouseMove,
  onMouseLeave,
  onMouseEnter,
  ...props
}: CardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { setCursorType } = useCursor();

  // Motion values for tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Springs to smoothen the rotation
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { stiffness: 120, damping: 18 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { stiffness: 120, damping: 18 });

  // Radial gradient coordinate motion values for spotlight effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    // Relative coordinates between 0 and 1
    const mouseXPos = e.clientX - rect.left;
    const mouseYPos = e.clientY - rect.top;
    
    mouseX.set(mouseXPos);
    mouseY.set(mouseYPos);

    if (tilt) {
      // Relative values from -0.5 to 0.5
      const relativeX = (e.clientX - rect.left) / rect.width - 0.5;
      const relativeY = (e.clientY - rect.top) / rect.height - 0.5;
      x.set(relativeX);
      y.set(relativeY);
    }

    if (onMouseMove) onMouseMove(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    setCursorType("default");
    x.set(0);
    y.set(0);
    if (onMouseLeave) onMouseLeave(e);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    setCursorType("hover");
    if (onMouseEnter) onMouseEnter(e);
  };

  // Border glows depending on selection
  const glowShadowMap = {
    indigo: "hover:shadow-[0_0_35px_rgba(37,99,235,0.15)] hover:border-blue-500/30",
    emerald: "hover:shadow-[0_0_35px_rgba(14,165,233,0.15)] hover:border-sky-500/30",
    pink: "hover:shadow-[0_0_35px_rgba(96,165,250,0.15)] hover:border-blue-400/30",
    none: "",
  };

  // Card background spot color
  const spotlightColor = {
    indigo: "rgba(37, 99, 235, 0.15)",
    emerald: "rgba(14, 165, 233, 0.15)",
    pink: "rgba(96, 165, 250, 0.15)",
    none: "rgba(37, 99, 235, 0.06)",
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className={cn("relative group w-full overflow-hidden rounded-[12.5px]", className)}
      style={{ perspective: 1000 }}
      {...props}
    >
      <motion.div
        style={{
          rotateX: tilt ? rotateX : 0,
          rotateY: tilt ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        className={cn(
          "w-full h-full glass-panel text-slate-900 overflow-hidden p-6 transition-all duration-300 ease-out",
          glowShadowMap[glowColor]
        )}
      >
        {/* Spotlight overlay */}
        {hoverGlow && (
          <motion.div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"
            style={{
              background: useTransform(
                [mouseX, mouseY],
                ([mx, my]) =>
                  `radial-gradient(400px circle at ${mx}px ${my}px, ${spotlightColor[glowColor]}, transparent 80%)`
              ),
            }}
          />
        )}

        {/* Inner wrapper to protect content 3D placement */}
        <div className="h-full w-full" style={{ transform: "translateZ(30px)" }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
