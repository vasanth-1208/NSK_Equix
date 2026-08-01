import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Printer, ShieldCheck, X } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CertificateModal({ certificate, studentName, onClose }) {
  const certRef = useRef(null);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (!certificate) return;
    document.body.classList.add('equix-modal-open');
    return () => document.body.classList.remove('equix-modal-open');
  }, [certificate]);

  if (!certificate) return null;

  const handleConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const handlePrint = () => {
    handleConfetti();
    window.print();
  };

  const modal = (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-slate-950/45 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="relative my-8 w-full max-w-4xl space-y-6 rounded-3xl bg-white p-6 shadow-2xl sm:p-10"
        >
          <button
            onClick={onClose}
            className="absolute right-5 top-5 z-20 rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-6 w-6" />
          </button>

          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-slate-500">
              <ShieldCheck className="h-4 w-4 text-brand-600" />
              <span>Official Verifiable Certificate • Hash: {certificate.hash || '0x8f4a9b...72e1'}</span>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={handlePrint}
                className="flex items-center space-x-2 rounded-xl bg-slate-100 px-4 py-2 text-xs font-bold text-slate-700 transition-all hover:bg-blue-50 hover:text-brand-600"
              >
                <Printer className="h-4 w-4" />
                <span>Print Certificate</span>
              </button>

              <button
                onClick={handleConfetti}
                className="flex items-center space-x-2 rounded-xl bg-brand-600 px-4 py-2 text-xs font-bold text-white transition-all shadow-md shadow-brand-600/20 hover:bg-brand-700"
              >
                <Download className="h-4 w-4" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>

          <div
            ref={certRef}
            className="math-grid-pattern relative space-y-6 rounded-2xl border-[12px] border-double border-amber-500/60 bg-gradient-to-b from-amber-50/20 via-white to-amber-50/20 p-8 text-center shadow-inner sm:p-12"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-brand-600 to-blue-500 font-mono text-2xl font-black text-white shadow-lg">
              Ex
            </div>

            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-700">EquiX AI Mathematics Platform</p>
              <h2 className="text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">Certificate of Mastery</h2>
            </div>

            <p className="font-serif text-xs italic text-slate-500 sm:text-sm">This is to certify that</p>

            <h3 className="text-2xl font-bold text-slate-900 decoration-amber-400 underline-offset-8 sm:text-3xl underline">
              {studentName || 'Alex Mercer'}
            </h3>

            <p className="mx-auto max-w-xl text-xs leading-relaxed text-slate-600 sm:text-sm">
              has successfully completed all rigorous theoretical modules, problem sets, and formal AI verified assessments for the course:
            </p>

            <div className="mx-auto inline-block max-w-md rounded-xl border border-blue-200 bg-blue-50/80 p-4">
              <p className="text-lg font-bold text-brand-900 sm:text-xl">{certificate.title}</p>
              <p className="mt-1 text-xs font-semibold text-brand-600">Final Score: {certificate.score} • Grade: Distinction</p>
            </div>

            <div className="mx-auto grid max-w-lg grid-cols-2 gap-8 border-t border-amber-200/60 pt-8 text-xs text-slate-600">
              <div>
                <p className="font-bold text-slate-900">{certificate.date}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-400">Date of Issuance</p>
              </div>
              <div>
                <p className="font-serif italic font-bold text-slate-900">{certificate.instructor || 'Prof. David Hilbert'}</p>
                <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-400">Lead Academic Instructor</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modal, document.body);
}




