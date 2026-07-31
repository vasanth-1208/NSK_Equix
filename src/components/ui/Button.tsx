"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { cn } from "../../lib/utils";
import { useCursor } from "../../providers/CursorProvider";
import { useSound } from "../../providers/SoundProvider";

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
  variant?: "primary" | "secondary" | "accent" | "glass" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  isMagnetic?: boolean;
  glow?: boolean;
  isLoading?: boolean;
  children: React.ReactNode;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  isMagnetic = false,
  glow = false,
  isLoading = false,
  children,
  onClick,
  onMouseEnter,
  onMouseLeave,
  ...props
}: ButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const { setCursorType, setMagneticTarget } = useCursor();
  const { playSound } = useSound();
  
  // Magnetic spring values
  const x = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 });

  // Ripple state
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isMagnetic || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    // Calculate distance and scale the pull (max 15px)
    const distanceX = e.clientX - centerX;
    const distanceY = e.clientY - centerY;
    
    x.set(distanceX * 0.35);
    y.set(distanceY * 0.35);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    setCursorType("default");
    setMagneticTarget(null);
    x.set(0);
    y.set(0);
    if (onMouseLeave) onMouseLeave(e);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    setCursorType(isMagnetic ? "magnetic" : "hover");
    if (isMagnetic && buttonRef.current) {
      setMagneticTarget(buttonRef.current);
    }
    playSound("hover");
    if (onMouseEnter) onMouseEnter(e);
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    playSound("click");
    
    // Add ripple effect
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;
      const newRipple = {
        id: Date.now(),
        x: clickX,
        y: clickY,
      };
      setRipples((prev) => [...prev, newRipple]);
      // Remove ripple after 600ms
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 600);
    }

    if (onClick) onClick(e);
  };

  // Base styles
  const baseStyles = "relative overflow-hidden font-display font-medium rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white flex items-center justify-center gap-2 select-none active:scale-[0.98]";
  
  // Size styles
  const sizeStyles = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  // Variant styles
  const variantStyles = {
    primary: "bg-blue-600 hover:bg-blue-500 text-white shadow-lg hover:shadow-blue-500/20 border border-blue-500/30",
    secondary: "bg-sky-600 hover:bg-sky-500 text-white shadow-lg hover:shadow-sky-500/20 border border-sky-500/30",
    accent: "bg-cyan-600 hover:bg-cyan-500 text-white shadow-lg hover:shadow-cyan-500/20 border border-cyan-500/30",
    glass: "glass-panel hover:bg-blue-50 text-slate-900 border-blue-100 hover:border-blue-200",
    outline: "bg-transparent border border-slate-200 hover:border-blue-500/80 hover:bg-blue-50 text-slate-700 hover:text-blue-700",
    ghost: "bg-transparent hover:bg-blue-50 text-slate-500 hover:text-slate-900",
  };

  // Glow filter overlay
  const glowStyles = "after:absolute after:inset-0 after:rounded-xl after:bg-gradient-to-r after:from-blue-500/20 after:to-sky-400/20 after:opacity-0 after:blur-md after:transition-opacity after:duration-300 hover:after:opacity-100";

  return (
    <motion.button
      ref={buttonRef}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onClick={handleClick}
      disabled={isLoading || props.disabled}
      className={cn(
        baseStyles,
        sizeStyles[size],
        variantStyles[variant],
        glow && glowStyles,
        isLoading && "opacity-75 cursor-not-allowed",
        className
      )}
      {...props}
    >
      {/* Ripple elements */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute rounded-full bg-white/20 pointer-events-none animate-ping"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: "120px",
            height: "120px",
            transform: "translate(-50%, -50%) scale(0)",
            animation: "ripple-effect 0.6s linear",
          }}
        />
      ))}

      {isLoading ? (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      ) : null}

      <span className="relative z-10 flex items-center gap-2">{children}</span>

      {/* Ripple Animation styles inline since Tailwind v4 handles standard transitions */}
      <style jsx global>{`
        @keyframes ripple-effect {
          to {
            transform: translate(-50%, -50%) scale(2.5);
            opacity: 0;
          }
        }
      `}</style>
    </motion.button>
  );
}
