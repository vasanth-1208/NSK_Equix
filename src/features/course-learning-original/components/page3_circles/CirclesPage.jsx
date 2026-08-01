import React, { useState } from 'react';
import { CircleDot, CheckCircle2, ArrowLeft } from 'lucide-react';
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

export const CirclesPage = ({ onAwardXP, onNextPage, onLevelComplete }) => {
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [completedLessons, setCompletedLessons] = useState([0]);
  const [courseCompleted, setCourseCompleted] = useState(false);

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
    <div className="w-full min-h-screen bg-white pb-20">
      
      {/* Lesson Navigation Tracker */}
      <LessonTracker
        lessons={lessons}
        activeLessonIndex={activeLessonIndex}
        setActiveLessonIndex={setActiveLessonIndex}
        completedLessons={completedLessons}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        
        {/* Banner */}
        <div className="rounded-3xl p-6 bg-white text-slate-900 shadow-card border border-slate-100">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
                <CircleDot className="w-4 h-4" />
                <span>Advanced Track • Level 9</span>
              </div>
              <h1 className="mt-3 text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                Circles & Geometry
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                Lesson {activeLessonIndex + 1} of {lessons.length}: <span className="font-semibold text-slate-900">{lessons[activeLessonIndex].title}</span>
              </p>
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
        {activeLessonIndex === 9 && !courseCompleted && (
          <CircleChallenges
            onAwardXP={onAwardXP}
            onCompleteCourse={() => setCourseCompleted(true)}
            onCompleteLevel={onLevelComplete}
          />
        )}

        {courseCompleted && (
          <div className="w-full bg-white rounded-3xl p-8 shadow-card border border-slate-100 my-6 text-center space-y-5">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-emerald-600">Course Completed</p>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900">Circles & Geometry mastered</h3>
              <p className="text-sm text-slate-600 max-w-2xl mx-auto">
                You finished Level 9 and completed the full Coordinate Geometry path. Your progress is saved, and you can head back to the course overview or review lessons anytime.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <button
                onClick={() => window.location.assign('/courses/coordinate-geometry')}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-600 px-5 py-3 text-sm font-bold text-white shadow-md hover:bg-brand-700 transition"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to course
              </button>
              <button
                onClick={() => {
                  setCourseCompleted(false);
                  setActiveLessonIndex(9);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 transition"
              >
                Review Level 9
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default CirclesPage;
