"use client";

import React, { useEffect, useState, useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useAppStore } from "../../lib/store";
import { useSound } from "../../providers/SoundProvider";
import { Search, Compass, ShieldAlert, Sparkles, X, Volume2, VolumeX } from "lucide-react";

interface SearchItem {
  id: string;
  title: string;
  category: "navigation" | "actions";
  shortcut?: string;
  action: () => void;
  icon: React.ReactNode;
}

export function CommandPalette() {
  const isOpen = useAppStore((state) => state.isCommandPaletteOpen);
  const setOpen = useAppStore((state) => state.setCommandPaletteOpen);
  
  const isMuted = useAppStore((state) => state.isMuted);
  const toggleMuted = useAppStore((state) => state.toggleMuted);
  const activeTab = useAppStore((state) => state.activeDemoTab);
  const setActiveTab = useAppStore((state) => state.setActiveDemoTab);

  const { playSound } = useSound();
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Trigger command palette on keyboard shortcut Cmd/Ctrl + K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen(!isOpen);
        if (!isOpen) {
          // Play subtle sweep sound
          playSound("click");
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, setOpen, playSound]);

  // Scroll to section helper
  const scrollTo = (id: string) => {
    setOpen(false);
    playSound("success");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const items: SearchItem[] = [
    {
      id: "nav-demo",
      title: "Explore Wave Sandbox Demo",
      category: "navigation",
      icon: <Sparkles className="w-4 h-4 text-blue-500" />,
      action: () => {
        setActiveTab("wave");
        scrollTo("interactive-demo");
      },
    },
    {
      id: "nav-gates",
      title: "Interactive Logic Gates Demo",
      category: "navigation",
      icon: <Sparkles className="w-4 h-4 text-emerald-400" />,
      action: () => {
        setActiveTab("gates");
        scrollTo("interactive-demo");
      },
    },
    {
      id: "nav-graph",
      title: "Graph Equation Editor Demo",
      category: "navigation",
      icon: <Sparkles className="w-4 h-4 text-pink-400" />,
      action: () => {
        setActiveTab("graph");
        scrollTo("interactive-demo");
      },
    },
    {
      id: "nav-galton",
      title: "Galton Board Probability Demo",
      category: "navigation",
      icon: <Sparkles className="w-4 h-4 text-amber-400" />,
      action: () => {
        setActiveTab("galton");
        scrollTo("interactive-demo");
      },
    },
    {
      id: "nav-path",
      title: "View Learning Pathway",
      category: "navigation",
      icon: <Compass className="w-4 h-4 text-sky-400" />,
      action: () => scrollTo("learning-path"),
    },
    {
      id: "nav-features",
      title: "Explore Features Grid",
      category: "navigation",
      icon: <Compass className="w-4 h-4 text-sky-500" />,
      action: () => scrollTo("features"),
    },
    {
      id: "nav-pricing",
      title: "See Pricing Plans",
      category: "navigation",
      icon: <Compass className="w-4 h-4 text-rose-400" />,
      action: () => scrollTo("pricing"),
    },
    {
      id: "nav-faq",
      title: "Check FAQ Accordions",
      category: "navigation",
      icon: <Compass className="w-4 h-4 text-blue-500" />,
      action: () => scrollTo("faq"),
    },
    {
      id: "action-sound",
      title: isMuted ? "Unmute Audio Feedback" : "Mute Audio Feedback",
      category: "actions",
      shortcut: "M",
      icon: isMuted ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-red-400" />,
      action: () => {
        toggleMuted();
        localStorage.setItem("sound_muted", String(!isMuted));
        setOpen(false);
      },
    },
  ];

  // Filter items based on search query
  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  // Manage keyboard selection within filtered list
  useEffect(() => {
    setSelectedIndex(0);
  }, [search]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % filteredItems.length);
      playSound("hover");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
      playSound("hover");
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-white/70 backdrop-blur-sm z-50 transition-all duration-300" />
        <Dialog.Content
          onKeyDown={handleKeyDown}
          className="fixed top-[20%] left-[50%] translate-x-[-50%] w-[90%] max-w-lg rounded-2xl glass-panel-light shadow-2xl overflow-hidden border border-blue-100 z-50 focus:outline-none"
        >
          {/* Header Input */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-blue-100 bg-white/70">
            <Search className="w-5 h-5 text-blue-500 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search sections, demos, actions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent border-0 text-slate-900 placeholder-slate-400 focus:outline-none text-sm"
              autoFocus
            />
            <button
              onClick={() => setOpen(false)}
              className="text-slate-400 hover:text-slate-900 shrink-0"
              aria-label="Close Command Palette"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Results List */}
          <div className="max-h-[300px] overflow-y-auto p-2" role="listbox">
            {filteredItems.length > 0 ? (
              filteredItems.map((item, index) => (
                <div
                  key={item.id}
                  role="option"
                  aria-selected={index === selectedIndex}
                  onClick={() => item.action()}
                  className={`flex items-center justify-between px-3 py-3 rounded-lg cursor-pointer transition-colors text-sm ${
                    index === selectedIndex
                    ? "bg-blue-600 text-white border border-blue-500/25"
                      : "text-slate-600 hover:bg-blue-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span>{item.title}</span>
                  </div>
                  {item.shortcut && (
                    <kbd className="text-[10px] bg-blue-50 px-1.5 py-0.5 rounded font-mono text-slate-400">
                      {item.shortcut}
                    </kbd>
                  )}
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center text-slate-500">
                <ShieldAlert className="w-8 h-8 text-slate-400 mb-2" />
                <p className="text-sm">No results found for "{search}"</p>
              </div>
            )}
          </div>

          {/* Footer Guide */}
          <div className="flex items-center justify-between px-4 py-2 bg-blue-50 border-t border-blue-100 text-[10px] text-slate-400">
            <div className="flex gap-2">
              <span>↑↓ Navigation</span>
              <span>↵ Select</span>
            </div>
            <span>ESC to close</span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
