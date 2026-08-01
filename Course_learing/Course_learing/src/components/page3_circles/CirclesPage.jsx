import React, { useState } from 'react';
import { CircleDot, Sparkles, ArrowRight, Bot } from 'lucide-react';
import LessonTracker from '../layout/LessonTracker';
import CircleGraph2D from './CircleGraph2D';
import Circle3D from './Circle3D';
import CircleRealWorld from './CircleRealWorld';
import CircleChallenges from './CircleChallenges';
import BicycleWheelLesson from './lessons/BicycleWheelLesson';
import PizzaSlicerLesson from './lessons/PizzaSlicerLesson';
import WaterRippleLesson from './lessons/WaterRippleLesson';
import AnimatedVideoPlayer from '../common/AnimatedVideoPlayer';
import MathRenderer from '../common/MathRenderer';
import { audioSynth } from '../../utils/audioSynth';

export const CirclesPage = ({ onAwardXP, onNextPage }) => {
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [completedLessons, setCompletedLessons] = useState([0]);

  const lessons = [
    { title: '1. Bicycle Wheel Distance', id: 'wheel' },
    { title: '2. Interactive Circle Graph', id: 'graph2d' },
    { title: '3. Pizza Sector Slicer', id: 'pizza' },
    { title: '4. Water Ripple Waves', id: 'ripple' },
    { title: '5. Ferris Wheel Mechanics', id: 'ferris' },
    { title: '6. Animated Video Milestone', id: 'video' },
    { title: '7. 3D Sphere Cross-Section', id: 'sphere3d' },
    { title: '8. Satellite Orbit Distance', id: 'orbit' },
    { title: '9. Missing Coordinate Puzzle', id: 'missing' },
    { title: '10. Level 9 Master Check', id: 'boss' }
  ];

  const handleLessonComplete = () => {
    if (!completedLessons.includes(activeLessonIndex)) {
      setCompletedLessons(prev => [...prev, activeLessonIndex]);
      onAwardXP(40);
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
        <div className="relative rounded-3xl p-6 bg-gradient-to-r from-indigo-700 via-brand-600 to-blue-700 text-white shadow-xl overflow-hidden">
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-sky-100">
                <CircleDot className="w-4 h-4" />
                <span>Advanced Track • Level 9</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
                Circles & Geometry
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

        {/* Dynamic Micro-Lesson Views */}
        {activeLessonIndex === 0 && <BicycleWheelLesson onComplete={handleLessonComplete} />}
        {activeLessonIndex === 1 && (
          <div className="space-y-4">
            <CircleGraph2D />
            <button onClick={handleLessonComplete} className="w-full py-3.5 bg-brand-600 text-white font-bold text-xs rounded-2xl">
              Complete Lesson 2 & Proceed →
            </button>
          </div>
        )}
        {activeLessonIndex === 2 && <PizzaSlicerLesson onComplete={handleLessonComplete} />}
        {activeLessonIndex === 3 && <WaterRippleLesson onComplete={handleLessonComplete} />}
        {activeLessonIndex === 4 && (
          <div className="space-y-4">
            <CircleRealWorld />
            <button onClick={handleLessonComplete} className="w-full py-3.5 bg-brand-600 text-white font-bold text-xs rounded-2xl">
              Complete Lesson 5 & Proceed →
            </button>
          </div>
        )}
        {activeLessonIndex === 5 && (
          <div className="space-y-4">
            <AnimatedVideoPlayer title="Lesson Milestone: Circles in Nature & Math" duration={55} type="circles" />
            <button onClick={handleLessonComplete} className="w-full py-3.5 bg-brand-600 text-white font-bold text-xs rounded-2xl">
              Complete Lesson 6 & Proceed →
            </button>
          </div>
        )}
        {activeLessonIndex === 6 && (
          <div className="space-y-4">
            <Circle3D />
            <button onClick={handleLessonComplete} className="w-full py-3.5 bg-brand-600 text-white font-bold text-xs rounded-2xl">
              Complete Lesson 7 & Proceed →
            </button>
          </div>
        )}
        {activeLessonIndex === 7 && (
          <div className="space-y-4">
            <CircleRealWorld />
            <button onClick={handleLessonComplete} className="w-full py-3.5 bg-brand-600 text-white font-bold text-xs rounded-2xl">
              Complete Lesson 8 & Proceed →
            </button>
          </div>
        )}
        {activeLessonIndex === 8 && (
          <div className="space-y-4">
            <CircleChallenges onAwardXP={onAwardXP} />
            <button onClick={handleLessonComplete} className="w-full py-3.5 bg-brand-600 text-white font-bold text-xs rounded-2xl">
              Proceed to Level 9 Master Check →
            </button>
          </div>
        )}
        {activeLessonIndex === 9 && <CircleChallenges onAwardXP={onAwardXP} />}

      </div>
    </div>
  );
};

export default CirclesPage;
