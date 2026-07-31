import { create } from "zustand";

export type CursorType = "default" | "hover" | "magnetic" | "text" | "click";
export type Theme = "light" | "dark" | "system";

interface AppState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  isMuted: boolean;
  toggleMuted: () => void;
  cursorType: CursorType;
  setCursorType: (type: CursorType) => void;
  magneticTarget: HTMLElement | null;
  setMagneticTarget: (target: HTMLElement | null) => void;
  isCommandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  activeDemoTab: string;
  setActiveDemoTab: (tab: string) => void;
  animationsEnabled: boolean;
  setAnimationsEnabled: (enabled: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  theme: "light",
  setTheme: (theme) => set({ theme }),
  isMuted: true, // Muted by default to respect browser autoplay policies
  toggleMuted: () => set((state) => ({ isMuted: !state.isMuted })),
  cursorType: "default",
  setCursorType: (cursorType) => set({ cursorType }),
  magneticTarget: null,
  setMagneticTarget: (magneticTarget) => set({ magneticTarget }),
  isCommandPaletteOpen: false,
  setCommandPaletteOpen: (isCommandPaletteOpen) => set({ isCommandPaletteOpen }),
  isMobileMenuOpen: false,
  setMobileMenuOpen: (isMobileMenuOpen) => set({ isMobileMenuOpen }),
  activeDemoTab: "wave",
  setActiveDemoTab: (activeDemoTab) => set({ activeDemoTab }),
  animationsEnabled: true,
  setAnimationsEnabled: (animationsEnabled) => set({ animationsEnabled }),
}));
