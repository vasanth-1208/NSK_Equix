"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "../../../lib/store";
import { useSound } from "../../../providers/SoundProvider";
import { X, Search, Volume2, VolumeX } from "lucide-react";

interface MobileDrawerProps {
  navLinks: { href: string; label: string }[];
  onScrollTo: (id: string) => void;
}

export function MobileDrawer({ navLinks, onScrollTo }: MobileDrawerProps) {
  const isOpen = useAppStore((state) => state.isMobileMenuOpen);
  const setOpen = useAppStore((state) => state.setMobileMenuOpen);
  const isMuted = useAppStore((state) => state.isMuted);
  const toggleMuted = useAppStore((state) => state.toggleMuted);
  const setCommandOpen = useAppStore((state) => state.setCommandPaletteOpen);
  
  const { playSound } = useSound();
  const drawerRef = useRef<HTMLDivElement | null>(null);

  // Close drawer on ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setOpen]);

  // Trap focus while open
  useEffect(() => {
    if (!isOpen || !drawerRef.current) return;
    const focusableElements = drawerRef.current.querySelectorAll(
      'a[href], button, input, select, textarea, [tabindex="0"]'
    );
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener("keydown", handleTab);
    return () => window.removeEventListener("keydown", handleTab);
  }, [isOpen]);

  const handleLinkClick = (href: string) => {
    setOpen(false);
    onScrollTo(href);
  };

  const handleSearchClick = () => {
    setOpen(false);
    setTimeout(() => {
      setCommandOpen(true);
    }, 200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-white/70 backdrop-blur-md z-45 md:hidden"
          />

          {/* Drawer container */}
          <motion.div
            ref={drawerRef}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-80 max-w-full bg-white border-l border-blue-100 z-50 p-6 flex flex-col justify-between md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Drawer"
          >
            {/* Header controls */}
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold font-display text-blue-500">EquiX Menu</span>
              <button
                onClick={() => {
                  setOpen(false);
                  playSound("click");
                }}
                className="text-slate-400 hover:text-slate-900 p-2"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Navigation links list */}
            <nav className="flex flex-col gap-6 my-auto">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => handleLinkClick(link.href)}
                  className="text-left text-2xl font-display font-medium text-slate-700 hover:text-slate-900 hover:translate-x-2 transition-all duration-300"
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>

            {/* Footer controls (Sound, Theme, Search, CTAs) */}
            <div className="flex flex-col gap-4 border-t border-blue-100 pt-6">
              <div className="flex items-center justify-around">
                {/* Search */}
                <button
                  onClick={handleSearchClick}
                  className="p-3 bg-blue-50 rounded-xl text-slate-400 hover:text-slate-900"
                  aria-label="Search site"
                >
                  <Search className="w-5 h-5" />
                </button>

                {/* Theme Toggle */}
                {/* Audio Toggle */}
                <button
                  onClick={() => {
                    toggleMuted();
                    playSound("toggle");
                  }}
                  className="p-3 bg-blue-50 rounded-xl text-slate-400 hover:text-slate-900"
                  aria-label="Toggle audio"
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
              </div>

              <div className="flex flex-col gap-2 mt-2">
                <Link
                  href="/login/student"
                  className="w-full rounded-xl border border-blue-100 bg-white px-4 py-3 text-center font-medium text-slate-700 transition hover:border-blue-200 hover:bg-blue-50"
                  onClick={() => setOpen(false)}
                >
                  Login
                </Link>
                <Link
                  href="/signup/student"
                  className="w-full rounded-xl bg-blue-600 px-4 py-3 text-center font-medium text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-500"
                  onClick={() => setOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
