import React, { useState } from 'react';
import { PlatformView } from './types/question';
import { Navbar } from './components/Navbar';
import { AssessmentList } from './pages/AssessmentList';
import { QuizPage } from './pages/QuizPage';

export default function App() {
  const [currentView, setCurrentView] = useState<PlatformView>('assessments');
  const [activeAssessmentId, setActiveAssessmentId] = useState<string>('assess-measuring-separation');

  const handleNavigate = (view: PlatformView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAssessment = (assessmentId: string) => {
    setActiveAssessmentId(assessmentId);
    setCurrentView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex flex-col font-sans">
      <Navbar
      />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 my-2">
        {currentView === 'assessments' && (
          <AssessmentList onSelectAssessment={handleSelectAssessment} />
        )}

        {currentView === 'quiz' && (
          <QuizPage
            assessmentId={activeAssessmentId}
            onNavigate={handleNavigate}
          />
        )}
      </main>
    </div>
  );
}
