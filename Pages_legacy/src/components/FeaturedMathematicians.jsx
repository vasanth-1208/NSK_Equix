import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Globe, BookOpen, ExternalLink, Sparkles } from 'lucide-react';

export default function FeaturedMathematicians({ mathematicians }) {
  const [selectedBio, setSelectedBio] = useState(null);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (!selectedBio) return;
    document.body.classList.add('equix-modal-open');
    return () => document.body.classList.remove('equix-modal-open');
  }, [selectedBio]);

  if (!mathematicians || mathematicians.length === 0) return null;

  return (
    <section id="mathematicians" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-50 text-brand-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4 text-brand-600" />
            <span>Pioneers of Logic</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Featured Mathematicians
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Discover the extraordinary thinkers whose groundbreaking discoveries built the modern world.
          </p>
        </div>

        {/* Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mathematicians.map((person) => (
            <div
              key={person.id}
              onClick={() => setSelectedBio(person)}
              className="glass-card rounded-3xl p-6 glass-card-hover cursor-pointer group flex flex-col justify-between border border-blue-100"
            >
              <div className="space-y-4">
                
                {/* Portrait & Badges */}
                <div className="relative h-56 rounded-2xl overflow-hidden shadow-md">
                  <img
                    src={person.portrait}
                    alt={person.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                  
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                    <span className="bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-md font-semibold border border-slate-700">
                      {person.era}
                    </span>
                    <span className="bg-brand-600/90 backdrop-blur-md px-2.5 py-1 rounded-md font-bold">
                      {person.country}
                    </span>
                  </div>
                </div>

                {/* Name & Famous Work */}
                <div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
                    {person.name}
                  </h3>
                  <p className="text-xs font-semibold text-brand-600 mt-1">
                    Key Work: {person.famousWork}
                  </p>
                </div>

                <p className="text-sm text-slate-600 line-clamp-3">
                  {person.contribution}
                </p>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-brand-600 group-hover:text-brand-700">
                <span>View Full Profile</span>
                <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Modal Profile View */}
      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {selectedBio && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-slate-950/45"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card bg-white max-w-xl w-full rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative"
              >
                <button
                  onClick={() => setSelectedBio(null)}
                  className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100 transition-colors"
                >
                  ✕
                </button>

                <div className="flex items-center space-x-4">
                  <img
                    src={selectedBio.portrait}
                    alt={selectedBio.name}
                    className="w-20 h-20 rounded-2xl object-cover ring-2 ring-brand-500"
                  />
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">{selectedBio.name}</h3>
                    <p className="text-xs font-semibold text-brand-600">{selectedBio.country} • {selectedBio.era}</p>
                    <p className="text-xs text-slate-500 font-mono mt-1">Famous Work: {selectedBio.famousWork}</p>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Major Mathematical Contributions</h4>
                  <p className="text-slate-700 text-sm leading-relaxed">
                    {selectedBio.contribution}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedBio(null)}
                  className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 rounded-xl text-sm"
                >
                  Close Profile
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}

    </section>
  );
}






