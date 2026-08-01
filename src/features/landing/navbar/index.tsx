"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { useAppStore } from "../../../lib/store";
import { useSound } from "../../../providers/SoundProvider";
import { MobileDrawer } from "./MobileDrawer";
import { CommandPalette } from "../../command-palette";
import { Menu, Search, Volume2, VolumeX } from "lucide-react";
import { EquiXBrandWordmark } from "../../../components/shared/EquiXBrandWordmark";

export function Navbar() {
  const isMobileOpen = useAppStore((state) => state.isMobileMenuOpen);
  const setMobileOpen = useAppStore((state) => state.setMobileMenuOpen);
  const setCommandOpen = useAppStore((state) => state.setCommandPaletteOpen);
  const isMuted = useAppStore((state) => state.isMuted);
  const toggleMuted = useAppStore((state) => state.toggleMuted);

  const { playSound } = useSound();
  const { scrollY } = useScroll();

  const [isScrolled, setIsScrolled] = useState(false);

  // Keep the navbar fixed and visible while updating the scrolled state.
  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  const scrollToSection = (id: string) => {
    playSound("click");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { href: "interactive-demo", label: "Demos" },
    { href: "learning-path", label: "Path" },
    { href: "features", label: "Features" },
    { href: "pricing", label: "Pricing" },
    { href: "faq", label: "FAQ" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "py-3 bg-white/90 backdrop-blur-md border-b border-blue-100 shadow-md shadow-blue-100/30"
            : "py-6 bg-white/70 backdrop-blur-sm border-b border-blue-50/60"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label="EquiX Homepage"
          >
            <img src="/equix-logo.png" alt="EquiX Logo" className="h-9 w-9 object-contain group-hover:scale-105 transition-all" />
            <EquiXBrandWordmark size="md" />
          </button>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="relative text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors py-1 group focus:outline-none"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </nav>

          {/* Utility Toolbar */}
          <div className="hidden md:flex items-center gap-4">
            {/* Search Input Button */}
            <button
              onClick={() => setCommandOpen(true)}
              className="flex items-center gap-2 text-xs text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg border border-slate-200 transition-all focus:outline-none"
              aria-label="Open search palette"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search</span>
              <kbd className="bg-slate-200 px-1 py-0.5 rounded text-[9px] font-mono text-slate-500">
                ⌘K
              </kbd>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={() => {
                toggleMuted();
                playSound("toggle");
              }}
              className="p-2 text-slate-500 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-all focus:outline-none"
              aria-label={isMuted ? "Unmute sounds" : "Mute sounds"}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <span className="h-4 w-px bg-slate-200" />

            {/* Action buttons */}
            <Link
              href="/login/student"
              className="rounded-xl border border-transparent px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-100 hover:bg-blue-50 hover:text-slate-900"
            >
              Login
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-500"
            >
              Get Started
            </Link>
          </div>

          {/* Hamburger Mobile Menu Trigger */}
          <div className="flex items-center gap-3 md:hidden">
            {/* Mobile Sound Toggle */}
            <button
              onClick={() => {
                toggleMuted();
                playSound("toggle");
              }}
              className="p-2 text-slate-500 hover:text-slate-800 bg-slate-100 rounded-lg"
              aria-label="Toggle audio"
            >
              {isMuted ? <VolumeX className="w-4.5 h-4.5" /> : <Volume2 className="w-4.5 h-4.5" />}
            </button>
            <button
              onClick={() => {
                setMobileOpen(true);
                playSound("click");
              }}
              className="p-2 text-slate-500 hover:text-slate-800 bg-slate-100 rounded-lg focus:outline-none"
              aria-label="Open mobile menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Drawer Overlay for Mobile */}
      <MobileDrawer navLinks={navLinks} onScrollTo={scrollToSection} />

      {/* Search Console Palette modal overlay */}
      <CommandPalette />
    </>
  );
}
