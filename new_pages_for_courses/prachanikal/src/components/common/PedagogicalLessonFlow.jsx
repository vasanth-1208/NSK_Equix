import React, { useState } from 'react';
import { 
  BookOpen, Eye, PlayCircle, Globe, Sparkles, Target, 
  HelpCircle, FileText, Key, AlertTriangle, Lightbulb, 
  Brain, Award, ChevronRight, ChevronLeft, CheckCircle2, RotateCcw
} from 'lucide-react';
import MathRenderer from './MathRenderer';
import LargeQuizCard from './LargeQuizCard';
import { audioSynth } from '../../utils/audioSynth';

export const PedagogicalLessonFlow = ({
  lessonTitle,
  step1_intro,
  step2_theory,
  step3_visual,
  step4_realWorld,
  step5_interactive,
  step6_practice,
  step7_quiz,
  step8_typing = null,
  step9_notes,
  step10_summary,
  onLessonComplete
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [typingAnswer, setTypingAnswer] = useState('');
  const [typingSubmitted, setTypingSubmitted] = useState(false);
  const [typingCorrect, setTypingCorrect] = useState(false);

  const steps = [
    { id: 1, label: 'Intro', icon: BookOpen },
    { id: 2, label: 'Theory', icon: Eye },
    { id: 3, label: 'Watch', icon: PlayCircle },
    { id: 4, label: 'Real World', icon: Globe },
    { id: 5, label: 'Interact', icon: Sparkles },
    { id: 6, label: 'Practice', icon: Target },
    { id: 7, label: 'MCQ Quiz', icon: HelpCircle },
    ...(step8_typing ? [{ id: 8, label: 'Typing', icon: FileText }] : []),
    { id: 9, label: 'Notes', icon: Key },
    { id: 10, label: 'Summary', icon: Award }
  ];

  const handleNextStep = () => {
    if (currentStep < 10) {
      audioSynth.playClick();
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      audioSynth.playClick();
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleTypingCheck = () => {
    if (!step8_typing) return;
    const isRight = typingAnswer.trim().toLowerCase() === String(step8_typing.answer).trim().toLowerCase();
    setTypingSubmitted(true);
    setTypingCorrect(isRight);
    if (isRight) {
      audioSynth.playSuccess();
    } else {
      audioSynth.playError();
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl p-4 sm:p-8 shadow-card border border-slate-100 space-y-6">
      
      {/* Step Indicator Header */}
      <div className="bg-slate-900 rounded-2xl p-4 text-white shadow-lg space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-wider text-sky-400">
            Step {currentStep} of 10 • {steps.find(s => s.id === currentStep)?.label}
          </span>
          <div className="text-xs font-bold text-slate-300">
            {lessonTitle}
          </div>
        </div>

        {/* Horizontal Stepper Bar */}
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 pt-1">
          {steps.map((step) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isPassed = currentStep > step.id;
            return (
              <button
                key={step.id}
                onClick={() => {
                  audioSynth.playClick();
                  setCurrentStep(step.id);
                }}
                className={`flex flex-col items-center justify-center p-2 rounded-xl text-center transition-all ${
                  isActive
                    ? 'bg-brand-600 text-white ring-2 ring-brand-300 scale-105 shadow-md'
                    : isPassed
                    ? 'bg-emerald-600/30 text-emerald-200 hover:bg-emerald-600/40'
                    : 'bg-white/10 text-slate-400 hover:bg-white/20'
                }`}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span className="text-[10px] font-extrabold hidden sm:inline">{step.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 1: CONCEPT INTRODUCTION CARD */}
      {currentStep === 1 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-brand-50 via-indigo-50 to-sky-50 border-2 border-brand-200 shadow-md relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10 font-black text-9xl text-brand-900 select-none pointer-events-none">
              📘
            </div>

            <div className="inline-flex items-center space-x-2 bg-brand-600 text-white px-3.5 py-1 rounded-full text-xs font-extrabold shadow-sm mb-4">
              <span>STEP 1 • CONCEPT INTRODUCTION</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-3">
              📘 {step1_intro?.title || lessonTitle}
            </h2>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-3xl font-medium">
              {step1_intro?.text}
            </p>

            {step1_intro?.illustration && (
              <div className="mt-6 p-4 bg-white/80 backdrop-blur-md rounded-2xl border border-brand-200 flex items-center justify-center">
                {step1_intro.illustration}
              </div>
            )}
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleNextStep}
              className="px-6 py-3.5 bg-brand-600 hover:bg-brand-500 text-white font-extrabold text-sm rounded-2xl shadow-lg flex items-center space-x-2 transition"
            >
              <span>Next: Step 2 Theory Explanation</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: THEORY EXPLANATION */}
      {currentStep === 2 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-6 sm:p-8 bg-slate-900 rounded-3xl text-white space-y-6 shadow-xl border border-slate-800">
            <div className="inline-flex items-center space-x-2 bg-amber-500 text-slate-950 px-3.5 py-1 rounded-full text-xs font-extrabold">
              <span>STEP 2 • THEORY EXPLANATION</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-amber-300">
              {step2_theory?.title || "Understanding the Math Concept"}
            </h2>

            <div className="text-slate-200 text-base leading-relaxed">
              {step2_theory?.explanation}
            </div>

            {step2_theory?.mathFormula && (
              <div className="p-5 bg-slate-800/90 rounded-2xl border border-amber-400/30 text-center text-xl sm:text-2xl font-mono font-bold text-amber-300 shadow-inner">
                <MathRenderer math={step2_theory.mathFormula} />
              </div>
            )}

            {step2_theory?.diagram && (
              <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 flex justify-center">
                {step2_theory.diagram}
              </div>
            )}

            {step2_theory?.bulletPoints && (
              <ul className="space-y-2 text-sm text-slate-300">
                {step2_theory.bulletPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex justify-between">
            <button
              onClick={handlePrevStep}
              className="px-5 py-3 bg-slate-200 text-slate-700 font-bold text-sm rounded-2xl flex items-center space-x-2"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Back</span>
            </button>

            <button
              onClick={handleNextStep}
              className="px-6 py-3.5 bg-brand-600 text-white font-extrabold text-sm rounded-2xl shadow-lg flex items-center space-x-2"
            >
              <span>Next: Step 3 Visual Demo</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: VISUAL EXPLANATION (WATCH ONLY) */}
      {currentStep === 3 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-6 bg-slate-50 rounded-3xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center space-x-2 bg-indigo-600 text-white px-3.5 py-1 rounded-full text-xs font-extrabold">
                <PlayCircle className="w-4 h-4" />
                <span>STEP 3 • VISUAL EXPLANATION (WATCH ONLY)</span>
              </div>
              <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200">
                👀 Watch & Observe
              </span>
            </div>

            <h2 className="text-xl font-extrabold text-slate-900">
              {step3_visual?.title || "Animated Demonstration"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {step3_visual?.description || "Watch how the mathematical components move and change before trying it yourself."}
            </p>

            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm flex items-center justify-center min-h-[260px]">
              {step3_visual?.animationComponent}
            </div>
          </div>

          <div className="flex justify-between">
            <button onClick={handlePrevStep} className="px-5 py-3 bg-slate-200 font-bold text-sm rounded-2xl flex items-center space-x-2">
              <ChevronLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
            <button onClick={handleNextStep} className="px-6 py-3.5 bg-brand-600 text-white font-extrabold text-sm rounded-2xl shadow-lg flex items-center space-x-2">
              <span>Next: Step 4 Real-World Story</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: REAL-WORLD EXAMPLE */}
      {currentStep === 4 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-6 sm:p-8 bg-emerald-50 rounded-3xl border-2 border-emerald-200 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-emerald-600 text-white px-3.5 py-1 rounded-full text-xs font-extrabold">
              <Globe className="w-4 h-4" />
              <span>STEP 4 • REAL-WORLD EXAMPLE</span>
            </div>

            <h2 className="text-2xl font-black text-emerald-950">
              🌎 {step4_realWorld?.title || "Real-Life Application"}
            </h2>

            <p className="text-slate-700 text-base leading-relaxed">
              {step4_realWorld?.story}
            </p>

            {step4_realWorld?.imageOrVisual && (
              <div className="p-4 bg-white rounded-2xl border border-emerald-200 flex justify-center">
                {step4_realWorld.imageOrVisual}
              </div>
            )}
          </div>

          <div className="flex justify-between">
            <button onClick={handlePrevStep} className="px-5 py-3 bg-slate-200 font-bold text-sm rounded-2xl flex items-center space-x-2">
              <ChevronLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
            <button onClick={handleNextStep} className="px-6 py-3.5 bg-emerald-600 text-white font-extrabold text-sm rounded-2xl shadow-lg flex items-center space-x-2">
              <span>Next: Step 5 Hands-On Interaction</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: INTERACTIVE ANIMATION */}
      {currentStep === 5 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-4 sm:p-6 bg-brand-50/50 rounded-3xl border-2 border-brand-200 space-y-4">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center space-x-2 bg-brand-600 text-white px-3.5 py-1 rounded-full text-xs font-extrabold">
                <Sparkles className="w-4 h-4" />
                <span>STEP 5 • INTERACTIVE ANIMATION</span>
              </div>
              <span className="text-xs font-bold text-brand-700 bg-brand-100 px-3 py-1 rounded-full">
                🎮 Now You Can Interact!
              </span>
            </div>

            <h2 className="text-xl font-extrabold text-slate-900">
              {step5_interactive?.title || "Interactive Exploration"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {step5_interactive?.description}
            </p>

            <div className="p-2 sm:p-4 bg-white rounded-2xl border border-slate-200 shadow-sm">
              {step5_interactive?.component}
            </div>
          </div>

          <div className="flex justify-between">
            <button onClick={handlePrevStep} className="px-5 py-3 bg-slate-200 font-bold text-sm rounded-2xl flex items-center space-x-2">
              <ChevronLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
            <button onClick={handleNextStep} className="px-6 py-3.5 bg-brand-600 text-white font-extrabold text-sm rounded-2xl shadow-lg flex items-center space-x-2">
              <span>Next: Step 6 Guided Practice</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 6: PRACTICE ACTIVITY */}
      {currentStep === 6 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-6 bg-sky-50 rounded-3xl border-2 border-sky-200 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-sky-600 text-white px-3.5 py-1 rounded-full text-xs font-extrabold">
              <Target className="w-4 h-4" />
              <span>STEP 6 • PRACTICE ACTIVITY</span>
            </div>

            <h2 className="text-xl font-extrabold text-sky-950">
              🎯 {step6_practice?.title || "Guided Practice Challenge"}
            </h2>

            <p className="text-slate-700 text-sm">
              {step6_practice?.prompt}
            </p>

            <div className="p-4 bg-white rounded-2xl border border-sky-200">
              {step6_practice?.practiceComponent}
            </div>
          </div>

          <div className="flex justify-between">
            <button onClick={handlePrevStep} className="px-5 py-3 bg-slate-200 font-bold text-sm rounded-2xl flex items-center space-x-2">
              <ChevronLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
            <button onClick={handleNextStep} className="px-6 py-3.5 bg-sky-600 text-white font-extrabold text-sm rounded-2xl shadow-lg flex items-center space-x-2">
              <span>Next: Step 7 MCQ Quiz</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 7: MCQ QUIZ (PRIMARY ASSESSMENT) */}
      {currentStep === 7 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="inline-flex items-center space-x-2 bg-purple-600 text-white px-3.5 py-1 rounded-full text-xs font-extrabold">
            <HelpCircle className="w-4 h-4" />
            <span>STEP 7 • MCQ QUIZ (PRIMARY ASSESSMENT)</span>
          </div>

          {step7_quiz?.questions && step7_quiz.questions.length > 0 ? (
            <LargeQuizCard
              questions={step7_quiz.questions}
              onQuizComplete={() => {
                handleNextStep();
              }}
            />
          ) : (
            <div className="p-6 bg-slate-50 rounded-2xl text-center text-slate-500">
              No MCQ quiz questions configured for this concept.
            </div>
          )}

          <div className="flex justify-between pt-4">
            <button onClick={handlePrevStep} className="px-5 py-3 bg-slate-200 font-bold text-sm rounded-2xl flex items-center space-x-2">
              <ChevronLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
            <button onClick={handleNextStep} className="px-6 py-3.5 bg-purple-600 text-white font-extrabold text-sm rounded-2xl shadow-lg flex items-center space-x-2">
              <span>Next: Step {step8_typing ? '8 Typing Question' : '9 Important Notes'}</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 8: OPTIONAL TYPING QUESTION */}
      {currentStep === 8 && step8_typing && (
        <div className="space-y-6 animate-fadeIn">
          <div className="p-6 sm:p-8 bg-amber-50 rounded-3xl border-2 border-amber-200 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-amber-600 text-white px-3.5 py-1 rounded-full text-xs font-extrabold">
              <FileText className="w-4 h-4" />
              <span>STEP 8 • OPTIONAL ADVANCED TYPING CHECK</span>
            </div>

            <h2 className="text-xl font-extrabold text-amber-950">
              ✏️ {step8_typing.question}
            </h2>

            <div className="space-y-3 max-w-md">
              <input
                type="text"
                value={typingAnswer}
                onChange={(e) => {
                  setTypingAnswer(e.target.value);
                  setTypingSubmitted(false);
                }}
                placeholder="Type your exact numerical or key answer..."
                className="w-full px-4 py-3 border-2 border-slate-300 rounded-2xl font-bold text-base focus:border-amber-500 focus:outline-none"
              />

              <button
                onClick={handleTypingCheck}
                className="w-full py-3 bg-amber-600 text-white font-bold rounded-2xl hover:bg-amber-500 transition"
              >
                Submit Typing Answer
              </button>

              {typingSubmitted && (
                <div className={`p-4 rounded-2xl text-xs sm:text-sm font-bold flex items-center space-x-2 ${
                  typingCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                }`}>
                  {typingCorrect ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span>Spot on! Great math accuracy! +20 XP</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-5 h-5 text-rose-600" />
                      <span>Not quite right. Hint: {step8_typing.hint || "Double check your math calculations!"}</span>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-between">
            <button onClick={handlePrevStep} className="px-5 py-3 bg-slate-200 font-bold text-sm rounded-2xl flex items-center space-x-2">
              <ChevronLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
            <button onClick={handleNextStep} className="px-6 py-3.5 bg-amber-600 text-white font-extrabold text-sm rounded-2xl shadow-lg flex items-center space-x-2">
              <span>Next: Step 9 Important Notes</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 9: IMPORTANT NOTES */}
      {currentStep === 9 && (
        <div className="space-y-6 animate-fadeIn">
          <div className="inline-flex items-center space-x-2 bg-rose-600 text-white px-3.5 py-1 rounded-full text-xs font-extrabold">
            <Key className="w-4 h-4" />
            <span>STEP 9 • IMPORTANT NOTES & QUICK TIPS</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            
            {/* 📌 Key Formula */}
            <div className="p-5 bg-blue-50 rounded-2xl border-2 border-blue-200 space-y-2">
              <div className="flex items-center space-x-2 text-blue-900 font-extrabold text-sm">
                <span className="text-lg">📌</span>
                <span>Key Formula</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 font-medium">
                {step9_notes?.keyFormula || "Distance = √((Δx)² + (Δy)²)"}
              </p>
            </div>

            {/* ⚠ Common Mistake */}
            <div className="p-5 bg-rose-50 rounded-2xl border-2 border-rose-200 space-y-2">
              <div className="flex items-center space-x-2 text-rose-900 font-extrabold text-sm">
                <span className="text-lg">⚠</span>
                <span>Common Mistake</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 font-medium">
                {step9_notes?.commonMistake || "Forgetting to square negative differences before adding."}
              </p>
            </div>

            {/* 💡 Quick Tip */}
            <div className="p-5 bg-amber-50 rounded-2xl border-2 border-amber-200 space-y-2">
              <div className="flex items-center space-x-2 text-amber-900 font-extrabold text-sm">
                <span className="text-lg">💡</span>
                <span>Quick Tip</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 font-medium">
                {step9_notes?.quickTip || "Distance is always positive regardless of direction."}
              </p>
            </div>

            {/* 🎯 Remember */}
            <div className="p-5 bg-emerald-50 rounded-2xl border-2 border-emerald-200 space-y-2">
              <div className="flex items-center space-x-2 text-emerald-900 font-extrabold text-sm">
                <span className="text-lg">🎯</span>
                <span>Remember</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 font-medium">
                {step9_notes?.remember || "The shortest path between two points is a straight line segment."}
              </p>
            </div>

            {/* 🧠 Fun Fact */}
            <div className="p-5 bg-purple-50 rounded-2xl border-2 border-purple-200 space-y-2 md:col-span-2 lg:col-span-1">
              <div className="flex items-center space-x-2 text-purple-900 font-extrabold text-sm">
                <span className="text-lg">🧠</span>
                <span>Fun Fact</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 font-medium">
                {step9_notes?.funFact || "GPS satellites calculate your location using distance formulas in 3D!"}
              </p>
            </div>

          </div>

          <div className="flex justify-between">
            <button onClick={handlePrevStep} className="px-5 py-3 bg-slate-200 font-bold text-sm rounded-2xl flex items-center space-x-2">
              <ChevronLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
            <button onClick={handleNextStep} className="px-6 py-3.5 bg-rose-600 text-white font-extrabold text-sm rounded-2xl shadow-lg flex items-center space-x-2">
              <span>Next: Step 10 Summary & Reward</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 10: SUMMARY & REWARD */}
      {currentStep === 10 && (
        <div className="space-y-6 animate-fadeIn text-center">
          <div className="p-8 sm:p-12 bg-gradient-to-b from-brand-600 to-indigo-700 rounded-3xl text-white space-y-6 shadow-2xl relative overflow-hidden">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-extrabold text-amber-300 border border-white/20">
              <Award className="w-4 h-4" />
              <span>STEP 10 • CONCEPT MASTERED</span>
            </div>

            <div className="text-6xl animate-bounce">🏆</div>

            <h2 className="text-3xl sm:text-4xl font-black">
              Lesson Complete!
            </h2>

            <p className="text-sky-100 max-w-xl mx-auto text-base sm:text-lg">
              You have completed all 10 pedagogical steps for <span className="font-bold text-white">{lessonTitle}</span>!
            </p>

            <div className="inline-flex items-center space-x-3 bg-white text-slate-900 px-6 py-3 rounded-2xl font-black text-xl shadow-lg">
              <Sparkles className="w-6 h-6 text-amber-500 fill-amber-400" />
              <span>+{step10_summary?.xp || 50} XP Earned</span>
            </div>

            {step10_summary?.summaryItems && (
              <div className="max-w-md mx-auto p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 text-left text-xs space-y-2">
                <span className="font-extrabold text-amber-300 uppercase tracking-wider block">Key Concepts Mastered:</span>
                {step10_summary.summaryItems.map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-between items-center">
            <button
              onClick={() => setCurrentStep(1)}
              className="px-5 py-3 bg-slate-200 text-slate-700 font-bold text-sm rounded-2xl flex items-center space-x-2 hover:bg-slate-300 transition"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Restart Lesson Flow</span>
            </button>

            <button
              onClick={() => {
                audioSynth.playSuccess();
                if (onLessonComplete) onLessonComplete();
              }}
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-base rounded-2xl shadow-xl transition transform hover:scale-105 flex items-center space-x-2"
            >
              <span>Complete & Proceed to Next Lesson</span>
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default PedagogicalLessonFlow;
