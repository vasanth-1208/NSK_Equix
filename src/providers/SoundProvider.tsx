"use client";

import React, { createContext, useContext, useEffect } from "react";
import { useAppStore } from "../lib/store";

type SoundType = "hover" | "click" | "success" | "toggle";

interface SoundContextProps {
  isMuted: boolean;
  toggleSound: () => void;
  playSound: (type: SoundType) => void;
}

const SoundContext = createContext<SoundContextProps | undefined>(undefined);

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const isMuted = useAppStore((state) => state.isMuted);
  const toggleMuted = useAppStore((state) => state.toggleMuted);
  const setTheme = useAppStore((state) => state.setTheme); // Just loading store items

  useEffect(() => {
    // Read mute preferences on mount
    const saved = localStorage.getItem("sound_muted");
    if (saved === "false" && isMuted) {
      toggleMuted();
    }
  }, [isMuted, toggleMuted]);

  const toggleSound = () => {
    toggleMuted();
    localStorage.setItem("sound_muted", String(!isMuted));
    // Play a test sweep to acknowledge sound activation
    if (isMuted) {
      setTimeout(() => playSound("toggle"), 50);
    }
  };

  const playSound = (type: SoundType) => {
    if (isMuted) return;

    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      const now = ctx.currentTime;

      if (type === "hover") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(1000, now);
        osc.frequency.exponentialRampToValueAtTime(1500, now + 0.03);
        gain.gain.setValueAtTime(0.012, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
        osc.start(now);
        osc.stop(now + 0.03);
      } else if (type === "click") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(280, now);
        osc.frequency.exponentialRampToValueAtTime(70, now + 0.07);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
        osc.start(now);
        osc.stop(now + 0.07);
      } else if (type === "success") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.07); // E5
        gain.gain.setValueAtTime(0.025, now);
        gain.gain.setValueAtTime(0.025, now + 0.07);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
        osc.start(now);
        osc.stop(now + 0.22);
      } else if (type === "toggle") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(392, now); // G4
        osc.frequency.exponentialRampToValueAtTime(784, now + 0.1); // G5
        gain.gain.setValueAtTime(0.018, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
      }
    } catch (e) {
      console.warn("Audio Context blocked or failed", e);
    }
  };

  return (
    <SoundContext.Provider value={{ isMuted, toggleSound, playSound }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error("useSound must be used within a SoundProvider");
  }
  return context;
}
