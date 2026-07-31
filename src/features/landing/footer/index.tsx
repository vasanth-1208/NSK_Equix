"use client";

import React, { useState } from "react";
import { Container } from "../../../components/layout/Container";
import { Grid } from "../../../components/layout/Grid";
import { Heading } from "../../../components/ui/Heading";
import { Text } from "../../../components/ui/Text";
import { Button } from "../../../components/ui/Button";
import { useSound } from "../../../providers/SoundProvider";
import { Send, Heart } from "lucide-react";

const TwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
  </svg>
);

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" clipRule="evenodd" />
  </svg>
);


export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubsubscribed] = useState(false);
  const { playSound } = useSound();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    playSound("success");
    setSubsubscribed(true);
    setEmail("");
  };

  const columns = [
    {
      title: "Tactile Platform",
      links: [
        { label: "Wave Sandbox", href: "interactive-demo" },
        { label: "Logic Circuits", href: "interactive-demo" },
        { label: "Bézier Graphs", href: "interactive-demo" },
        { label: "Galton Board", href: "interactive-demo" },
      ],
    },
    {
      title: "Product Curriculum",
      links: [
        { label: "Calculus & Analysis", href: "#" },
        { label: "Discrete Mathematics", href: "#" },
        { label: "Boolean Algebra", href: "#" },
        { label: "Probability & Stats", href: "#" },
      ],
    },
    {
      title: "Corporate Legal",
      links: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" },
        { label: "Security & Audits", href: "#" },
        { label: "EdTech Compliance", href: "#" },
      ],
    },
  ];

  const handleScrollToTop = () => {
    playSound("click");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white border-t border-blue-100 py-16 md:py-24 relative overflow-hidden z-10">
      <div className="absolute inset-0 bg-[radial-gradient(#3b82f608_1px,transparent_1px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

      <Container>
        <Grid cols={1} colsMd={2} colsLg={5} gap="lg" className="border-b border-blue-100 pb-16">
          {/* Logo & description column */}
          <div className="lg:col-span-2 flex flex-col items-start gap-4 text-left">
            <button
              onClick={handleScrollToTop}
              className="flex items-center gap-2 group focus:outline-none"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center shadow group-hover:scale-105 transition-all">
                <span className="text-white font-display font-black text-sm">E</span>
              </div>
              <span className="text-slate-900 font-display font-bold text-lg tracking-tight">
                EquiX<span className="text-blue-500">.</span>
              </span>
            </button>
            <Text className="max-w-xs text-xs">
              A flagship-grade active mathematical playground transforming abstract theories into tactile, readable EdTech simulations.
            </Text>
            {/* Social icons */}
            <div className="flex gap-3 mt-2">
              <a href="#" className="p-2.5 bg-blue-50 hover:bg-blue-100 rounded-lg text-slate-400 hover:text-slate-900 transition-colors" aria-label="EquiX Twitter">
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-blue-50 hover:bg-blue-100 rounded-lg text-slate-400 hover:text-slate-900 transition-colors" aria-label="EquiX GitHub">
                <GithubIcon className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-blue-50 hover:bg-blue-100 rounded-lg text-slate-400 hover:text-slate-900 transition-colors" aria-label="EquiX LinkedIn">
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-blue-50 hover:bg-blue-100 rounded-lg text-slate-400 hover:text-slate-900 transition-colors" aria-label="EquiX YouTube">
                <YoutubeIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          {columns.map((col, cIdx) => (
            <div key={cIdx} className="flex flex-col items-start text-left gap-4">
              <Heading level={6} className="text-xs font-bold font-mono tracking-widest text-blue-500 uppercase">
                {col.title}
              </Heading>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <a
                      href={link.href.startsWith("#") ? undefined : `#${link.href}`}
                      className="text-xs text-slate-500 hover:text-slate-900 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Grid>

        {/* Lower row: Newsletter & Copyright */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pt-8 text-xs text-slate-500">
          {/* Newsletter section */}
          <div className="flex flex-col sm:flex-row items-center gap-6 w-full lg:w-auto">
            <div className="text-center sm:text-left">
              <span className="text-slate-900 font-bold block mb-1">Subscribe to Math Chronicles</span>
              <span className="text-slate-500 text-xs">Stay updated on new interactive sandboxes.</span>
            </div>

            {subscribed ? (
              <span className="text-sky-600 font-bold bg-sky-50 border border-sky-100 px-4 py-2 rounded-xl text-center">
                Welcome to the community!
              </span>
            ) : (
              <form onSubmit={handleSubscribe} className="flex items-center gap-2 w-full sm:w-auto bg-blue-50 border border-blue-100 p-1 rounded-xl focus-within:ring-2 focus-within:ring-blue-500">
                <input
                  type="email"
                  placeholder="Enter study email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-transparent border-0 px-3 py-1.5 text-slate-900 placeholder-slate-400 focus:outline-none text-xs w-full sm:w-48"
                  required
                />
                <button
                  type="submit"
                  className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          {/* Attribution */}
          <div className="flex items-center gap-1">
            <span>© 2026 EquiX EdTech Corp. Built with</span>
            <Heart className="w-3 h-3 text-blue-500 fill-blue-500" />
            <span>for STEM excellence.</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
