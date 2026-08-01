import React from 'react';
import AnimatedVideoPlayer from '../../common/AnimatedVideoPlayer';
import MicroNoteCard from '../../layout/MicroNoteCard';
import { audioSynth } from '../../../utils/audioSynth';

export const SeparationVideoLesson = ({ onComplete }) => {
  return (
    <div className="w-full bg-white rounded-3xl p-6 shadow-card border border-slate-100 space-y-6">
      
      <div>
        <div className="inline-flex items-center space-x-2 bg-brand-100 text-brand-700 px-3 py-1 rounded-full text-xs font-bold mb-2">
          <span>Lesson 9 of 12 • Concept Video Milestone</span>
        </div>
        <h3 className="font-extrabold text-xl text-slate-900">What is Distance in 2D & 3D?</h3>
        <p className="text-xs text-slate-500">
          Watch this short 45-second educational animation explaining how vectors and distance connect across geometry.
        </p>
      </div>

      <AnimatedVideoPlayer
        title="Lesson Milestone: What is Distance?"
        duration={45}
        type="separation"
      />

      <MicroNoteCard
        type="quick"
        text="Distance is a scalar quantity—it measures magnitude only and is always positive!"
      />

      <button
        onClick={() => { audioSynth.playSuccess(); onComplete(); }}
        className="w-full py-3.5 bg-brand-600 hover:bg-brand-500 text-white font-extrabold text-xs rounded-2xl shadow-md transition"
      >
        Complete Lesson Video & Proceed →
      </button>

    </div>
  );
};

export default SeparationVideoLesson;
