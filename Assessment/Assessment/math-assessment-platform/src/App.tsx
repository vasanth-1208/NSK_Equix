import { useState } from 'react';
import { PlatformView } from './types/question';
import { Navbar } from './components/Navbar';
import { StudentDashboard } from './pages/StudentDashboard';
import { AssessmentList } from './pages/AssessmentList';
import { QuizPage } from './pages/QuizPage';
import { AnalyticsDashboard } from './pages/AnalyticsDashboard';

export function App() {
  const [currentView, setCurrentView] = useState<PlatformView>('dashboard');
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
      {/* Platform Global Navigation Header */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
      />

      {/* Main Container View Switcher */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 my-2">
        {currentView === 'dashboard' && (
          <StudentDashboard
            onNavigate={handleNavigate}
            onSelectAssessment={handleSelectAssessment}
          />
        )}

        {currentView === 'assessments' && (
          <AssessmentList onSelectAssessment={handleSelectAssessment} />
        )}

        {currentView === 'quiz' && (
          <QuizPage
            assessmentId={activeAssessmentId}
            onNavigate={handleNavigate}
          />
        )}

        {currentView === 'analytics' && (
          <AnalyticsDashboard
            onNavigate={handleNavigate}
            onSelectAssessment={handleSelectAssessment}
          />
        )}
      </main>
    </div>
  );
}

export default App;
