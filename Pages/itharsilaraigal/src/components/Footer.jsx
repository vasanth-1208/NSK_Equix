import React from 'react';
import { Globe, Share2, MessageSquare, Send } from 'lucide-react';

export default function Footer({ setActiveTab }) {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white font-mono text-xl font-bold">
                Ex
              </div>
              <span className="text-2xl font-black text-white tracking-tight">Equi<span className="text-brand-500">X</span></span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              EquiX is an AI-powered Mathematics Learning and Assessment Platform combining 3D spatial visualizers, adaptive tutors, and formal proof verifiers.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a href="#" className="p-2.5 rounded-xl bg-slate-800 hover:bg-brand-600 text-slate-300 hover:text-white transition-colors">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-800 hover:bg-brand-600 text-slate-300 hover:text-white transition-colors">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-800 hover:bg-brand-600 text-slate-300 hover:text-white transition-colors">
                <MessageSquare className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-800 hover:bg-brand-600 text-slate-300 hover:text-white transition-colors">
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Math Topics */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Math Topics</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#formulas" className="hover:text-white transition-colors">Analysis</a></li>
              <li><a href="#formulas" className="hover:text-white transition-colors">Algebra</a></li>
              <li><a href="#formulas" className="hover:text-white transition-colors">Geometry</a></li>
              <li><a href="#formulas" className="hover:text-white transition-colors">Probability</a></li>
              <li><a href="#formulas" className="hover:text-white transition-colors">Calculus</a></li>
              <li><a href="#formulas" className="hover:text-white transition-colors">Applied Math</a></li>
            </ul>
          </div>

          {/* Column 3: Navigation & Resources */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><button onClick={() => setActiveTab('home')} className="hover:text-white transition-colors">Home Page</button></li>
              <li><button onClick={() => setActiveTab('achievements')} className="hover:text-white transition-colors">My Achievements</button></li>
              <li><a href="#formulas" className="hover:text-white transition-colors">Formula Library</a></li>
              <li><a href="#mathematicians" className="hover:text-white transition-colors">Mathematicians</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AI Problem Tutor</a></li>
              <li><a href="#" className="hover:text-white transition-colors">API Access</a></li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">Math Digest</h4>
            <p className="text-xs text-slate-400">Receive weekly mathematical puzzles and AI insights.</p>
            <div className="space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
              <button className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-2 rounded-xl text-xs transition-colors">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} EquiX AI Inc. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Academic Integrity</a>
            <a href="#" className="hover:text-slate-300">Security</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
