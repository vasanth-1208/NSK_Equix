import React, { useState } from 'react';
import { Triangle, Sparkles, ArrowRight, Bot } from 'lucide-react';
import LessonTracker from '../layout/LessonTracker';
import PythagorasTriangle2D from './PythagorasTriangle2D';
import PythagorasProofs from './PythagorasProofs';
import Pythagoras3D from './Pythagoras3D';
import PythagorasRealWorld from './PythagorasRealWorld';
import PythagorasChallenges from './PythagorasChallenges';
import VoxelBlockLesson from './lessons/VoxelBlockLesson';
import StadiumPassLesson from './lessons/StadiumPassLesson';
import AnimatedVideoPlayer from '../common/AnimatedVideoPlayer';
import MathRenderer from '../common/MathRenderer';
import { audioSynth } from '../../utils/audioSynth';

export const PythagorasPage = ({ onAwardXP, onNextPage }) => {
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [completedLessons, setCompletedLessons] = useState([0]);

  const lessons = [
    { title: '1. Ladder Safety Discovery', id: 'ladder' },
    { title: '2. Right Triangle Explorer', id: 'triangle2d' },
    { title: '3. Growing Side Squares', id: 'squares' },
    { title: '4. Minecraft Block Builder', id: 'voxel' },
    { title: '5. Visual & Liquid Proofs', id: 'proofs' },
    { title: '6. Animated Video Milestone', id: 'video' },
    { title: '7. TV Screen Diagonal', id: 'tv' },
    { title: '8. Stadium Pass Vector', id: 'stadium' },
    { title: '9. 3D Box Space Diagonal', id: 'box3d' },
    { title: '10. Real-World Engineering', id: 'realworld' },
    { title: '11. Missing Side Solver', id: 'solver' },
    { title: '12. Level 6 Master Check', id: 'boss' }
  ];

  const handleLessonComplete = () => {
    if (!completedLessons.includes(activeLessonIndex)) {
      setCompletedLessons(prev => [...prev, activeLessonIndex]);
      onAwardXP(35);
    }
    if (activeLessonIndex < lessons.length - 1) {
      setActiveLessonIndex(prev => prev + 1);
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 pb-20">
      
      {/* Lesson Navigation Tracker */}
      <LessonTracker
        lessons={lessons}
        activeLessonIndex={activeLessonIndex}
        setActiveLessonIndex={setActiveLessonIndex}
        completedLessons={completedLessons}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        
        {/* Banner */}
        <div className="relative rounded-3xl p-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-brand-700 text-white shadow-xl overflow-hidden">
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-sky-100">
                <Triangle className="w-4 h-4" />
                <span>Flagship Module • Level 6</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
                Pythagoras' Theorem
              </h1>
              <p className="text-xs sm:text-sm text-sky-100">
                Lesson {activeLessonIndex + 1} of {lessons.length}: <span className="font-bold text-white">{lessons[activeLessonIndex].title}</span>
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-md px-3 py-2 rounded-2xl border border-white/20 hidden sm:flex items-center space-x-2 text-xs">
              <Bot className="w-5 h-5 animate-bounce text-amber-300" />
              <span>EquiBot Tutor Active</span>
            </div>
          </div>
        </div>

        {/* Dynamic Lesson Views */}
        {activeLessonIndex === 0 && (
          <div className="space-y-4">
            <PythagorasRealWorld />
            <button onClick={handleLessonComplete} className="w-full py-3.5 bg-brand-600 text-white font-bold text-xs rounded-2xl">
              Complete Lesson 1 & Proceed →
            </button>
          </div>
        )}
        {activeLessonIndex === 1 && (
          <div className="space-y-4">
            <PythagorasTriangle2D />
            <button onClick={handleLessonComplete} className="w-full py-3.5 bg-brand-600 text-white font-bold text-xs rounded-2xl">
              Complete Lesson 2 & Proceed →
            </button>
          </div>
        )}
        {activeLessonIndex === 2 && (
          <div className="space-y-4">
            <PythagorasTriangle2D />
            <button onClick={handleLessonComplete} className="w-full py-3.5 bg-brand-600 text-white font-bold text-xs rounded-2xl">
              Complete Lesson 3 & Proceed →
            </button>
          </div>
        )}
        {activeLessonIndex === 3 && <VoxelBlockLesson onComplete={handleLessonComplete} />}
        {activeLessonIndex === 4 && (
          <div className="space-y-4">
            <PythagorasProofs />
            <button onClick={handleLessonComplete} className="w-full py-3.5 bg-brand-600 text-white font-bold text-xs rounded-2xl">
              Complete Lesson 5 & Proceed →
            </button>
          </div>
        )}
        {activeLessonIndex === 5 && (
          <div className="space-y-4">
            <AnimatedVideoPlayer title="Lesson Milestone: Pythagoras' Theorem" duration={50} type="pythagoras" />
            <button onClick={handleLessonComplete} className="w-full py-3.5 bg-brand-600 text-white font-bold text-xs rounded-2xl">
              Complete Lesson 6 & Proceed →
            </button>
          </div>
        )}
        {activeLessonIndex === 6 && (
          <div className="space-y-4">
            <PythagorasRealWorld />
            <button onClick={handleLessonComplete} className="w-full py-3.5 bg-brand-600 text-white font-bold text-xs rounded-2xl">
              Complete Lesson 7 & Proceed →
            </button>
          </div>
        )}
        {activeLessonIndex === 7 && <StadiumPassLesson onComplete={handleLessonComplete} />}
        {activeLessonIndex === 8 && (
          <div className="space-y-4">
            <Pythagoras3D />
            <button onClick={handleLessonComplete} className="w-full py-3.5 bg-brand-600 text-white font-bold text-xs rounded-2xl">
              Complete Lesson 9 & Proceed →
            </button>
          </div>
        )}
        {activeLessonIndex === 9 && (
          <div className="space-y-4">
            <PythagorasRealWorld />
            <button onClick={handleLessonComplete} className="w-full py-3.5 bg-brand-600 text-white font-bold text-xs rounded-2xl">
              Complete Lesson 10 & Proceed →
            </button>
          </div>
        )}
        {activeLessonIndex === 10 && (
          <div className="space-y-4">
            <PythagorasChallenges onAwardXP={onAwardXP} />
            <button onClick={handleLessonComplete} className="w-full py-3.5 bg-brand-600 text-white font-bold text-xs rounded-2xl">
              Proceed to Level 6 Master Check →
            </button>
          </div>
        )}
        {activeLessonIndex === 11 && <PythagorasChallenges onAwardXP={onAwardXP} />}

      </div>
    </div>
  );
};

export default PythagorasPage;
