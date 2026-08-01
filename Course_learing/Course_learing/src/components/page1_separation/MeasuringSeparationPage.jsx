import React, { useState } from 'react';
import { Compass, Sparkles, ArrowRight, Bot } from 'lucide-react';
import LessonTracker from '../layout/LessonTracker';
import PlaygroundFriendsLesson from './lessons/PlaygroundFriendsLesson';
import RobotDeliveryLesson from './lessons/RobotDeliveryLesson';
import TreasureMapLesson from './lessons/TreasureMapLesson';
import DroneFlightLesson from './lessons/DroneFlightLesson';
import FireDispatchLesson from './lessons/FireDispatchLesson';
import ZooTourLesson from './lessons/ZooTourLesson';
import SpaceSatelliteLesson from './lessons/SpaceSatelliteLesson';
import SeparationVideoLesson from './lessons/SeparationVideoLesson';
import DistanceGraph2D from './DistanceGraph2D';
import Separation3D from './Separation3D';
import SeparationBossCheck from './lessons/SeparationBossCheck';
import { audioSynth } from '../../utils/audioSynth';

export const MeasuringSeparationPage = ({ onAwardXP, onNextPage }) => {
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [completedLessons, setCompletedLessons] = useState([0]);

  const lessons = [
    { title: '1. Playground Friends', id: 'playground' },
    { title: '2. Robot Food Delivery', id: 'robot' },
    { title: '3. Treasure Island Dig', id: 'treasure' },
    { title: '4. Drone Airspace Flight', id: 'drone' },
    { title: '5. Emergency Fire Dispatch', id: 'fire' },
    { title: '6. Zoo Walking Tour', id: 'zoo' },
    { title: '7. Satellite Orbit', id: 'satellite' },
    { title: '8. 2D Coordinate Graph', id: 'graph2d' },
    { title: '9. Concept Video', id: 'video' },
    { title: '10. 3D Space Vector', id: 'space3d' },
    { title: '11. Formula Explorer', id: 'formula' },
    { title: '12. Level 1 Check', id: 'boss' }
  ];

  const handleLessonComplete = () => {
    if (!completedLessons.includes(activeLessonIndex)) {
      setCompletedLessons(prev => [...prev, activeLessonIndex]);
      onAwardXP(30);
    }
    if (activeLessonIndex < lessons.length - 1) {
      setActiveLessonIndex(prev => prev + 1);
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 pb-20">
      
      {/* Step Navigation Bar */}
      <LessonTracker
        lessons={lessons}
        activeLessonIndex={activeLessonIndex}
        setActiveLessonIndex={setActiveLessonIndex}
        completedLessons={completedLessons}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        
        {/* Banner */}
        <div className="relative rounded-3xl p-6 bg-gradient-to-r from-brand-600 via-brand-500 to-indigo-600 text-white shadow-xl overflow-hidden">
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-sky-100">
                <Compass className="w-4 h-4" />
                <span>Beginner Track • Level 1</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
                Measuring Separation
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

        {/* Dynamic Unique Micro-Lesson View */}
        {activeLessonIndex === 0 && <PlaygroundFriendsLesson onComplete={handleLessonComplete} />}
        {activeLessonIndex === 1 && <RobotDeliveryLesson onComplete={handleLessonComplete} />}
        {activeLessonIndex === 2 && <TreasureMapLesson onComplete={handleLessonComplete} />}
        {activeLessonIndex === 3 && <DroneFlightLesson onComplete={handleLessonComplete} />}
        {activeLessonIndex === 4 && <FireDispatchLesson onComplete={handleLessonComplete} />}
        {activeLessonIndex === 5 && <ZooTourLesson onComplete={handleLessonComplete} />}
        {activeLessonIndex === 6 && <SpaceSatelliteLesson onComplete={handleLessonComplete} />}
        {activeLessonIndex === 7 && (
          <div className="space-y-4">
            <DistanceGraph2D />
            <button onClick={handleLessonComplete} className="w-full py-3.5 bg-brand-600 text-white font-bold text-xs rounded-2xl">
              Complete Lesson 8 & Proceed →
            </button>
          </div>
        )}
        {activeLessonIndex === 8 && <SeparationVideoLesson onComplete={handleLessonComplete} />}
        {activeLessonIndex === 9 && (
          <div className="space-y-4">
            <Separation3D />
            <button onClick={handleLessonComplete} className="w-full py-3.5 bg-brand-600 text-white font-bold text-xs rounded-2xl">
              Complete Lesson 10 & Proceed →
            </button>
          </div>
        )}
        {activeLessonIndex === 10 && (
          <div className="p-6 bg-white rounded-3xl shadow-card space-y-4">
            <h3 className="font-extrabold text-xl">The Distance Formula Summary</h3>
            <p className="text-xs text-slate-500">
              Euclidean distance between <MathRenderer math="(x_1, y_1)" /> and <MathRenderer math="(x_2, y_2)" />:
            </p>
            <div className="p-4 bg-brand-50 border border-brand-200 rounded-2xl text-center font-mono text-sm font-bold text-brand-700">
              d = √((x₂ - x₁)² + (y₂ - y₁)²)
            </div>
            <button onClick={handleLessonComplete} className="w-full py-3.5 bg-brand-600 text-white font-bold text-xs rounded-2xl">
              Proceed to Level 1 Boss Check →
            </button>
          </div>
        )}
        {activeLessonIndex === 11 && <SeparationBossCheck onAwardXP={onAwardXP} onNextPage={onNextPage} />}

      </div>
    </div>
  );
};

export default MeasuringSeparationPage;
