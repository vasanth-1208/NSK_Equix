import React, { useRef } from 'react';
import { Award, Download, Printer, CheckCircle, ShieldCheck, X } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CertificateModal({ certificate, studentName, onClose }) {
  const certRef = useRef(null);

  if (!certificate) return null;

  const handleConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handlePrint = () => {
    handleConfetti();
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative max-w-4xl w-full bg-white rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6 my-8 animate-in fade-in zoom-in duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100 transition-colors z-20"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Action Buttons Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-brand-600" />
            <span>Official Verifiable Certificate • Hash: {certificate.hash || "0x8f4a9b...72e1"}</span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-brand-600 text-xs font-bold transition-all flex items-center space-x-2"
            >
              <Printer className="w-4 h-4" />
              <span>Print Certificate</span>
            </button>

            <button
              onClick={handleConfetti}
              className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition-all shadow-md shadow-brand-600/20 flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        {/* Certificate Container Printable Artwork */}
        <div
          ref={certRef}
          className="border-[12px] border-double border-amber-500/60 p-8 sm:p-12 rounded-2xl bg-gradient-to-b from-amber-50/20 via-white to-amber-50/20 relative text-center space-y-6 shadow-inner math-grid-pattern"
        >
          {/* Top Brand Seal */}
          <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-600 to-blue-500 text-white flex items-center justify-center text-2xl font-mono font-black shadow-lg">
            Ex
          </div>

          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-700">EquiX AI Mathematics Platform</p>
            <h2 className="text-3xl sm:text-4xl font-serif font-black text-slate-900 tracking-tight">Certificate of Mastery</h2>
          </div>

          <p className="text-xs sm:text-sm font-serif italic text-slate-500">This is to certify that</p>

          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 underline decoration-amber-400 underline-offset-8">
            {studentName || "Alex Mercer"}
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
            has successfully completed all rigorous theoretical modules, problem sets, and formal AI verified assessments for the course:
          </p>

          <div className="bg-blue-50/80 p-4 rounded-xl border border-blue-200 inline-block max-w-md mx-auto">
            <p className="text-lg sm:text-xl font-bold text-brand-900">{certificate.title}</p>
            <p className="text-xs font-semibold text-brand-600 mt-1">Final Score: {certificate.score} • Grade: Distinction</p>
          </div>

          <div className="pt-8 grid grid-cols-2 gap-8 max-w-lg mx-auto text-xs text-slate-600 border-t border-amber-200/60">
            <div>
              <p className="font-bold text-slate-900">{certificate.date}</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-1">Date of Issuance</p>
            </div>
            <div>
              <p className="font-serif font-bold text-slate-900 italic">{certificate.instructor || "Prof. David Hilbert"}</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-1">Lead Academic Instructor</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
