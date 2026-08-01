import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Sigma, Copy, Check, Sparkles, ArrowUpRight, Calculator } from 'lucide-react';

export default function FormulaShowcase({ formulas }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [copiedId, setCopiedId] = useState(null);
  const [activeFormulaModal, setActiveFormulaModal] = useState(null);
  const [visibleCount, setVisibleCount] = useState(9);

  const categories = ['All', 'Analysis', 'Algebra', 'Geometry', 'Probability', 'Calculus', 'Applied Math'];

  const filteredFormulas = useMemo(() => {
    return selectedCategory === 'All'
      ? formulas
      : formulas.filter((formula) => formula.category === selectedCategory);
  }, [formulas, selectedCategory]);

  useEffect(() => {
    setVisibleCount(9);
  }, [selectedCategory]);

  const visibleFormulas = filteredFormulas.slice(0, visibleCount);
  const hasMoreFormulas = visibleCount < filteredFormulas.length;

  const handleCopy = (tex, id, e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(tex);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section id="formulas" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center space-x-2 bg-blue-50 text-brand-700 px-4 py-1.5 rounded-full border border-blue-200 text-xs font-bold uppercase tracking-wider">
            <Sigma className="w-4 h-4 text-brand-600" />
            <span>Mathematical Elegance</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Categorized Mathematical Formulas
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Explore famous equations across Analysis, Algebra, Geometry, Probability, Calculus, and Applied Mathematics.
          </p>
        </div>

        {/* Category Tabs / Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-10 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30 scale-105'
                  : 'bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-brand-600 border border-slate-200/80'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Formulas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleFormulas.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveFormulaModal(item)}
              className="glass-card rounded-3xl p-6 transition-all duration-300 hover:scale-[1.03] hover:border-brand-500 hover:shadow-xl hover:shadow-brand-500/10 cursor-pointer flex flex-col justify-between relative group border border-blue-100/90"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-blue-50 text-brand-700 border border-blue-200">
                    {item.category}
                  </span>

                  <button
                    onClick={(e) => handleCopy(item.tex || item.rendered, item.id, e)}
                    className="p-2 text-slate-400 hover:text-brand-600 hover:bg-blue-50 rounded-xl transition-colors"
                    title="Copy LaTeX formula"
                  >
                    {copiedId === item.id ? (
                      <Check className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <h3 className="text-xl font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
                  {item.name}
                </h3>

                <div className="bg-slate-900 text-white p-5 rounded-2xl font-mono text-base sm:text-lg text-center font-bold tracking-wide shadow-inner border border-slate-800 my-2 overflow-x-auto">
                  <span className="text-blue-300 drop-shadow-sm font-serif italic">{item.rendered}</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
                  {item.significance}
                </p>
              </div>

              <div className="pt-5 border-t border-slate-100 mt-6 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">
                  {item.author || "Classical Theorem"}
                </span>

                <div className="inline-flex items-center space-x-1 text-xs font-bold text-brand-600 group-hover:underline">
                  <span>Inspect Variables</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((count) => (count > 9 ? 9 : count + 9))}
            className="rounded-full border border-blue-200 bg-white px-6 py-3 text-sm font-bold text-brand-700 shadow-sm transition hover:border-brand-300 hover:bg-blue-50"
          >
            {hasMoreFormulas ? "Show more" : visibleCount > 9 ? "Show less" : "Show more"}
          </button>
        </div>
      </div>

      {/* Formula Detail Inspector Modal */}
      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {activeFormulaModal && (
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
                className="glass-card bg-white max-w-lg w-full rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative"
              >
                <button
                  onClick={() => setActiveFormulaModal(null)}
                  className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100 transition-colors"
                >
                  ✕
                </button>

                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-brand-600" />
                  <h3 className="text-2xl font-bold text-slate-900">{activeFormulaModal.name}</h3>
                </div>

                <div className="bg-slate-900 text-white p-6 rounded-2xl font-mono text-xl text-center font-bold text-blue-300 font-serif italic">
                  {activeFormulaModal.rendered}
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-100 text-brand-800">
                    Category: {activeFormulaModal.category}
                  </span>
                  <p className="text-sm text-slate-600 leading-relaxed pt-2">
                    {activeFormulaModal.significance}
                  </p>
                </div>

                {activeFormulaModal.variables && activeFormulaModal.variables.length > 0 && (
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Variable Definitions</h4>
                    <div className="space-y-2">
                      {activeFormulaModal.variables.map((v, idx) => (
                        <div key={idx} className="bg-blue-50/80 p-3 rounded-xl border border-blue-100 flex items-start space-x-3 text-xs">
                          <span className="font-mono font-bold text-brand-700 bg-white px-2 py-0.5 rounded shadow-xs">{v.symbol}</span>
                          <span className="text-slate-700 font-medium">{v.desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setActiveFormulaModal(null)}
                  className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 rounded-xl text-sm"
                >
                  Close Formula Breakdown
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







