import React from 'react';
import { useQuiz } from '../hooks/useQuiz';
import { useTimer } from '../hooks/useTimer';
import { ProgressBar } from '../components/ProgressBar';
import { QuestionCard } from '../components/QuestionCard';
import { FeedbackPanel } from '../components/FeedbackPanel';
import { QuestionPalette } from '../components/QuestionPalette';
import { QuizControls } from '../components/QuizControls';
import { ResultPage } from './ResultPage';
import { PlatformView } from '../types/question';

interface QuizPageProps {
  assessmentId: string;
  onNavigate: (view: PlatformView) => void;
  setTimerStateProps?: (props: { formattedTime: string; secondsLeft: number; isRunning: boolean; onPauseToggle: () => void }) => void;
}

export const QuizPage: React.FC<QuizPageProps> = ({
  assessmentId,
  onNavigate,
}) => {
  const {
    questions,
    currentIndex,
    currentQuestion,
    currentQuestionState,
    questionStates,
    isSubmitted,
    isLoading,
    summary,
    selectAnswer,
    removeAnswer,
    checkAnswer,
    answerInteractive,
    revealHint,
    jumpToQuestion,
    nextQuestion,
    prevQuestion,
    submitQuiz,
    restartAssessment,
  } = useQuiz({ assessmentId });

  const { formattedTime, secondsLeft, isRunning, pause, resume } = useTimer({
    initialSeconds: 600,
    onTimeUp: () => submitQuiz(),
  });

  const handlePauseToggle = () => {
    if (isRunning) pause();
    else resume();
  };

  // Render Result Page if Quiz Submitted
  if (isSubmitted) {
    return (
      <ResultPage
        summary={summary}
        onRestartRandomized={restartAssessment}
        onNavigate={onNavigate}
      />
    );
  }

  // Render Loading State
  if (isLoading || !currentQuestion) {
    return (
      <div className="min-h-[400px] flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 rounded-full border-4 border-brand-500 border-t-transparent animate-spin" />
        <p className="text-slate-400 font-semibold text-sm">
          Generating randomized assessment question set...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Top Progress Bar */}
      <ProgressBar
        currentIndex={currentIndex}
        totalQuestions={questions.length}
        answeredCount={summary.answeredCount}
        correctCount={summary.correctCount}
      />

      {/* Main 2-Column Quiz Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Drag & Drop Question Card + Feedback + Controls */}
        <div className="lg:col-span-8 space-y-6">
          <QuestionCard
            question={currentQuestion}
            selectedAnswer={currentQuestionState?.selectedAnswer || null}
            onSelectAnswer={selectAnswer}
            onRemoveAnswer={removeAnswer}
            onInteractiveCorrect={answerInteractive}
            isSubmitted={currentQuestionState?.isSubmitted || false}
            isCorrect={currentQuestionState?.isCorrect}
          />

          <FeedbackPanel
            question={currentQuestion}
            isSubmitted={currentQuestionState?.isSubmitted || false}
            isCorrect={currentQuestionState?.isCorrect || null}
            attemptsCount={currentQuestionState?.attemptsCount || 0}
            isHintRevealed={currentQuestionState?.isHintRevealed || false}
            onRevealHint={revealHint}
          />

          <QuizControls
            currentIndex={currentIndex}
            totalQuestions={questions.length}
            hasSelectedOption={!!currentQuestionState?.selectedAnswer}
            isSubmitted={currentQuestionState?.isSubmitted || false}
            onPrev={prevQuestion}
            onNext={nextQuestion}
            onCheckAnswer={checkAnswer}
            onSubmitQuiz={submitQuiz}
          />
        </div>

        {/* Right Column: Question Navigation Palette */}
        <div className="lg:col-span-4">
          <QuestionPalette
            questions={questions}
            currentIndex={currentIndex}
            questionStates={questionStates}
            onJumpToQuestion={jumpToQuestion}
          />
        </div>
      </div>
    </div>
  );
};
