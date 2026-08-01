import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuiz } from '../hooks/useQuiz';
import { useTimer } from '../hooks/useTimer';
import { ProgressBar } from '../components/ProgressBar';
import { QuestionCard } from '../components/QuestionCard';
import { QuestionPalette } from '../components/QuestionPalette';
import { ResultPage } from './ResultPage';
import { PlatformView, Question, QuestionState } from '../types/question';
import { awardAssessmentXp } from '../utils/userProgress';
import { CheckCircle, XCircle, Lightbulb, BookOpen, ArrowRight, Award, Star, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';

// Import Linear Algebra questions
import { Q1_DragDropEquation } from '../components/questions/Q1_DragDropEquation';
import { Q2_MatchFollowing } from '../components/questions/Q2_MatchFollowing';
import { Q3_GraphPlotting } from '../components/questions/Q3_GraphPlotting';
import { Q4_BuildEquation } from '../components/questions/Q4_BuildEquation';
import { Q5_IdentifyGraph } from '../components/questions/Q5_IdentifyGraph';
import { Q6_BalanceScale } from '../components/questions/Q6_BalanceScale';
import { Q7_CoordinatePlacement } from '../components/questions/Q7_CoordinatePlacement';
import { Q8_ShadeRegion } from '../components/questions/Q8_ShadeRegion';
import { Q9_MissingStep } from '../components/questions/Q9_MissingStep';
import { Q10_RealWorldChallenge } from '../components/questions/Q10_RealWorldChallenge';

// Import Measuring Separation questions
import { Q1_DistanceMatch } from '../components/questions_separation/Q1_DistanceMatch';
import { Q2_SeparationMatching } from '../components/questions_separation/Q2_SeparationMatching';
import { Q3_GridPlottingSeparation } from '../components/questions_separation/Q3_GridPlottingSeparation';
import { Q4_ConstantVariable } from '../components/questions_separation/Q4_ConstantVariable';
import { Q5_BuildSeparationEq } from '../components/questions_separation/Q5_BuildSeparationEq';
import { Q6_MatchValueToEq } from '../components/questions_separation/Q6_MatchValueToEq';
import { Q7_AreaPerimeterBuilder } from '../components/questions_separation/Q7_AreaPerimeterBuilder';
import { Q8_WaterTankSimulation } from '../components/questions_separation/Q8_WaterTankSimulation';
import { Q9_CityDistanceChallenge } from '../components/questions_separation/Q9_CityDistanceChallenge';
import { Q10_MegaRobotMission } from '../components/questions_separation/Q10_MegaRobotMission';

// Import Circles questions
import { Q1_CirclePartsDragDrop } from '../components/questions_circles/Q1_CirclePartsDragDrop';
import { Q2_CircleConceptMatch } from '../components/questions_circles/Q2_CircleConceptMatch';
import { Q3_PlaygroundDesign } from '../components/questions_circles/Q3_PlaygroundDesign';
import { Q4_SatelliteOrbit } from '../components/questions_circles/Q4_SatelliteOrbit';
import { Q5_BuildCircleAssembly } from '../components/questions_circles/Q5_BuildCircleAssembly';
import { Q6_FerrisWheel } from '../components/questions_circles/Q6_FerrisWheel';
import { Q7_PizzaFactoryArc } from '../components/questions_circles/Q7_PizzaFactoryArc';
import { Q8_CompassDrawingTool } from '../components/questions_circles/Q8_CompassDrawingTool';
import { Q9_CircularGardenFence } from '../components/questions_circles/Q9_CircularGardenFence';
import { Q10_MegaSportsComplex } from '../components/questions_circles/Q10_MegaSportsComplex';

// Import Coordinate Geometry questions
import { Q1_CoordinateGridExplorer } from '../components/questions_coordinate/Q1_CoordinateGridExplorer';
import { Q2_QuadrantIdentifier } from '../components/questions_coordinate/Q2_QuadrantIdentifier';
import { Q3_DistanceMidpointCalc } from '../components/questions_coordinate/Q3_DistanceMidpointCalc';
import { Q4_SlopeRiseRunBuilder } from '../components/questions_coordinate/Q4_SlopeRiseRunBuilder';
import { Q5_ReflectionTransform } from '../components/questions_coordinate/Q5_ReflectionTransform';
import { Q6_LineEquationPlotter } from '../components/questions_coordinate/Q6_LineEquationPlotter';
import { Q7_PolygonPerimeterGrid } from '../components/questions_coordinate/Q7_PolygonPerimeterGrid';
import { Q8_ParallelPerpendicularLines } from '../components/questions_coordinate/Q8_ParallelPerpendicularLines';
import { Q9_VectorTranslation } from '../components/questions_coordinate/Q9_VectorTranslation';
import { Q10_CoordinateCityMission } from '../components/questions_coordinate/Q10_CoordinateCityMission';

// Import Pythagoras questions
import { Q1_TriangleHypotenuseCalc } from '../components/questions_pythagoras/Q1_TriangleHypotenuseCalc';
import { Q2_PythagorasProofSquares } from '../components/questions_pythagoras/Q2_PythagorasProofSquares';
import { Q3_FindMissingLeg } from '../components/questions_pythagoras/Q3_FindMissingLeg';
import { Q4_LadderWallSimulation } from '../components/questions_pythagoras/Q4_LadderWallSimulation';
import { Q5_PythagoreanTripleMatcher } from '../components/questions_pythagoras/Q5_PythagoreanTripleMatcher';
import { Q6_DiagonalDistanceGrid } from '../components/questions_pythagoras/Q6_DiagonalDistanceGrid';
import { Q7_3DRoomDiagonal } from '../components/questions_pythagoras/Q7_3DRoomDiagonal';
import { Q8_IsRightTriangleChecker } from '../components/questions_pythagoras/Q8_IsRightTriangleChecker';
import { Q9_ShadowHeightCalc } from '../components/questions_pythagoras/Q9_ShadowHeightCalc';
import { Q10_PythagorasRescueMission } from '../components/questions_pythagoras/Q10_PythagorasRescueMission';

// Import Probability questions
import { Q1_DragDropProbabilityMatch } from '../components/questions_probability/Q1_DragDropProbabilityMatch';
import { Q2_AnimatedDiceSimulator } from '../components/questions_probability/Q2_AnimatedDiceSimulator';
import { Q3_PlayingCardChallenge } from '../components/questions_probability/Q3_PlayingCardChallenge';
import { Q4_SpinTheWheel } from '../components/questions_probability/Q4_SpinTheWheel';
import { Q5_MarbleBagSimulation } from '../components/questions_probability/Q5_MarbleBagSimulation';
import { Q6_CoinFlipLab } from '../components/questions_probability/Q6_CoinFlipLab';
import { Q7_CountTheOutcomes } from '../components/questions_probability/Q7_CountTheOutcomes';
import { Q8_TreasureChestProbability } from '../components/questions_probability/Q8_TreasureChestProbability';
import { Q9_RealLifeCityProbability } from '../components/questions_probability/Q9_RealLifeCityProbability';
import { Q10_ProbabilityGameArena } from '../components/questions_probability/Q10_ProbabilityGameArena';

interface QuizPageProps {
  assessmentId: string;
  onNavigate: (view: PlatformView) => void;
  setTimerStateProps?: (props: { formattedTime: string; secondsLeft: number; isRunning: boolean; onPauseToggle: () => void }) => void;
}

export const QuizPage: React.FC<QuizPageProps> = ({
  assessmentId,
  onNavigate,
  setTimerStateProps,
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

  const [showExplanation, setShowExplanation] = useState(true);
  const hasAwardedCompletionXp = useRef(false);

  const { formattedTime, secondsLeft, isRunning, pause, resume } = useTimer({
    initialSeconds: 600,
    onTimeUp: () => submitQuiz(),
  });

  const handlePauseToggle = () => {
    if (isRunning) pause();
    else resume();
  };

  React.useEffect(() => {
    if (setTimerStateProps) {
      setTimerStateProps({
        formattedTime,
        secondsLeft,
        isRunning,
        onPauseToggle: handlePauseToggle,
      });
    }
  }, [formattedTime, secondsLeft, isRunning, setTimerStateProps]);

  useEffect(() => {
    if (isSubmitted && !hasAwardedCompletionXp.current) {
      awardAssessmentXp(assessmentId, 60);
      hasAwardedCompletionXp.current = true;
    }
  }, [isSubmitted, assessmentId]);

  useEffect(() => {
    hasAwardedCompletionXp.current = false;
  }, [assessmentId]);

  const handleCustomStateChange = (qId: string | number, userAnswers: any, isCorr: boolean) => {
    if (!currentQuestion) return;
    if (userAnswers !== undefined) {
      selectAnswer(typeof userAnswers === 'string' ? userAnswers : JSON.stringify(userAnswers));
    }
    if (isCorr && answerInteractive) {
      answerInteractive(currentQuestion.correctAnswer || 'Correct');
    }
  };

  // Render custom interactive question module if available
  const renderCustomInteractiveModule = (question: Question) => {
    if (!question) return null;

    const qState: Partial<QuestionState> = currentQuestionState || {};
    const topic = question.topic;
    const rawId = typeof question.id === 'string' ? parseInt(question.id.replace(/\D/g, ''), 10) || 1 : question.id;

    if (topic === 'Measuring Separation') {
      switch (rawId) {
        case 1: return <Q1_DistanceMatch state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 2: return <Q2_SeparationMatching state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 3: return <Q3_GridPlottingSeparation state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 4: return <Q4_ConstantVariable state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 5: return <Q5_BuildSeparationEq state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 6: return <Q6_MatchValueToEq state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 7: return <Q7_AreaPerimeterBuilder state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 8: return <Q8_WaterTankSimulation state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 9: return <Q9_CityDistanceChallenge state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 10: return <Q10_MegaRobotMission state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        default: return null;
      }
    }

    if (topic === 'Coordinate Geometry') {
      switch (rawId) {
        case 1: return <Q1_CoordinateGridExplorer soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 2: return <Q2_QuadrantIdentifier soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 3: return <Q3_DistanceMidpointCalc soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 4: return <Q4_SlopeRiseRunBuilder soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 5: return <Q5_ReflectionTransform soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 6: return <Q6_LineEquationPlotter soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 7: return <Q7_PolygonPerimeterGrid soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 8: return <Q8_ParallelPerpendicularLines soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 9: return <Q9_VectorTranslation soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 10: return <Q10_CoordinateCityMission soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        default: return null;
      }
    }

    if (topic === 'Linear Algebra') {
      switch (rawId) {
        case 1: return <Q1_DragDropEquation state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 2: return <Q2_MatchFollowing state={qState.selectedAnswer} questionData={question} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 3: return <Q3_GraphPlotting state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 4: return <Q4_BuildEquation state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 5: return <Q5_IdentifyGraph state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 6: return <Q6_BalanceScale state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 7: return <Q7_CoordinatePlacement state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 8: return <Q8_ShadeRegion state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 9: return <Q9_MissingStep state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 10: return <Q10_RealWorldChallenge state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        default: return null;
      }
    }

    if (topic === 'Pythagoras') {
      switch (rawId) {
        case 1: return <Q1_TriangleHypotenuseCalc soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 2: return <Q2_PythagorasProofSquares soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 3: return <Q3_FindMissingLeg soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 4: return <Q4_LadderWallSimulation soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 5: return <Q5_PythagoreanTripleMatcher soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 6: return <Q6_DiagonalDistanceGrid soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 7: return <Q7_3DRoomDiagonal soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 8: return <Q8_IsRightTriangleChecker soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 9: return <Q9_ShadowHeightCalc soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 10: return <Q10_PythagorasRescueMission soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        default: return null;
      }
    }

    if (topic === 'Circles') {
      switch (rawId) {
        case 1: return <Q1_CirclePartsDragDrop state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 2: return <Q2_CircleConceptMatch state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 3: return <Q3_PlaygroundDesign state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 4: return <Q4_SatelliteOrbit state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 5: return <Q5_BuildCircleAssembly state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 6: return <Q6_FerrisWheel state={qState.selectedAnswer} soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 7: return <Q7_PizzaFactoryArc soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 8: return <Q8_CompassDrawingTool soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 9: return <Q9_CircularGardenFence soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 10: return <Q10_MegaSportsComplex soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        default: return null;
      }
    }

    if (topic === 'Probability') {
      switch (rawId) {
        case 1: return <Q1_DragDropProbabilityMatch soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 2: return <Q2_AnimatedDiceSimulator soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 3: return <Q3_PlayingCardChallenge soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 4: return <Q4_SpinTheWheel soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 5: return <Q5_MarbleBagSimulation soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 6: return <Q6_CoinFlipLab soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 7: return <Q7_CountTheOutcomes soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 8: return <Q8_TreasureChestProbability soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 9: return <Q9_RealLifeCityProbability soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        case 10: return <Q10_ProbabilityGameArena soundEnabled={false} onStateChange={(ans: any, isCorr: boolean) => handleCustomStateChange(question.id, ans, isCorr)} />;
        default: return null;
      }
    }

    return null;
  };

  if (isSubmitted) {
    return (
      <ResultPage
        summary={summary}
        onRestartRandomized={restartAssessment}
        onNavigate={onNavigate}
      />
    );
  }

  if (isLoading || !currentQuestion) {
    return (
      <div className="min-h-[400px] flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 rounded-full border-4 border-brand-500 border-t-transparent animate-spin" />
        <p className="text-slate-400 font-semibold text-sm">
          Loading EquiX Interactive Assessment Module...
        </p>
      </div>
    );
  }

  const customModule = renderCustomInteractiveModule(currentQuestion);
  const isAttempted = currentQuestionState?.isSubmitted || false;
  const isAnsCorrect = currentQuestionState?.isCorrect ?? null;

  const isLastQuestion = currentIndex >= questions.length - 1;

  return (
    <div className="space-y-6 pb-12">
      {/* Top Progress Bar */}
      <ProgressBar
        currentIndex={currentIndex}
        totalQuestions={questions.length}
        answeredCount={summary.answeredCount}
        correctCount={summary.correctCount}
      />

      {/* Main Responsive Two-Column Desktop Layout (70% Left Workspace / 30% Right Feedback Panel) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN (70% width / 8 cols): Question, Title, Workspace, Options, Action Buttons */}
        <div className="lg:col-span-8 space-y-6">
          <QuestionCard
            question={currentQuestion}
            selectedAnswer={currentQuestionState?.selectedAnswer || null}
            onSelectAnswer={selectAnswer}
            onRemoveAnswer={removeAnswer}
            onInteractiveCorrect={answerInteractive}
            isSubmitted={currentQuestionState?.isSubmitted || false}
            isCorrect={currentQuestionState?.isCorrect}
            state={currentQuestionState}
            onCheck={checkAnswer}
            onRetry={() => jumpToQuestion(currentIndex)}
            onToggleHint={revealHint}
            onNext={nextQuestion}
          >
            {customModule}
          </QuestionCard>
        </div>

        {/* RIGHT COLUMN (30% width / 4 cols): DEDICATED FEEDBACK PANEL & STICKY NEXT BUTTON */}
        <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-20">
          {/* Question Switcher Palette */}
          <QuestionPalette
            questions={questions}
            currentIndex={currentIndex}
            questionStates={questionStates}
            onJumpToQuestion={jumpToQuestion}
          />

          {/* DEDICATED ASSESSMENT FEEDBACK PANEL */}
          <div className="glass-card rounded-3xl p-6 sm:p-7 border border-slate-800 bg-slate-900/95 space-y-4 shadow-2xl relative overflow-hidden">
            <h3 className="text-base font-extrabold text-white flex items-center justify-between border-b border-slate-800 pb-3">
              <span>Assessment Guide</span>
              <span className="text-xs text-brand-400 font-mono">Q{currentIndex + 1} of {questions.length}</span>
            </h3>

            {/* Instant Status Banner */}
            <AnimatePresence mode="wait">
              {isAttempted ? (
                <motion.div
                  key="feedback-status"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className={`p-4 rounded-2xl border text-sm space-y-2 ${
                    isAnsCorrect === true
                      ? 'bg-emerald-950/80 border-emerald-500/60 text-emerald-100 shadow-glow-green'
                      : 'bg-rose-950/80 border-rose-500/60 text-rose-100 shadow-glow-red'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {isAnsCorrect === true ? (
                      <CheckCircle className="w-7 h-7 text-emerald-400 shrink-0" />
                    ) : (
                      <XCircle className="w-7 h-7 text-rose-400 shrink-0" />
                    )}
                    <div>
                      <h4 className="font-extrabold text-base">
                        {isAnsCorrect === true ? 'Outstanding! Correct Answer 🎉' : 'Not Quite Right'}
                      </h4>
                      <p className="text-xs opacity-90 font-medium">
                        {isAnsCorrect === true
                          ? 'Great mathematical problem solving.'
                          : 'Review the hint or read the concept breakdown below.'}
                      </p>
                    </div>
                  </div>

                  {/* XP & Stars Rewards */}
                  {isAnsCorrect === true && (
                    <div className="flex items-center gap-3 pt-2 border-t border-emerald-500/20 text-xs font-bold text-emerald-300">
                      <span className="flex items-center gap-1 bg-emerald-500/20 px-2.5 py-1 rounded-lg">
                        <Award className="w-4 h-4 text-emerald-400" />
                        +{currentQuestion.xp || 60} XP
                      </span>
                      {currentQuestion.stars && (
                        <span className="flex items-center gap-1 bg-yellow-500/20 text-yellow-300 px-2.5 py-1 rounded-lg">
                          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                          +{currentQuestion.stars} Stars
                        </span>
                      )}
                    </div>
                  )}
                </motion.div>
              ) : (
                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 text-xs text-slate-400 text-center leading-relaxed">
                  Select your answer choice on the left, then click <strong className="text-brand-400">Check Answer</strong> to view instant validation &amp; explanations.
                </div>
              )}
            </AnimatePresence>

            {/* Active Hint Component (Right Side) */}
            <AnimatePresence>
              {currentQuestionState?.isHintRevealed && currentQuestion.hint && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-4 rounded-2xl bg-sky-950/90 border border-sky-500/50 text-sky-100 text-xs sm:text-sm flex items-start gap-3 shadow-lg"
                >
                  <Lightbulb className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  <div className="leading-relaxed">
                    <span className="font-bold text-white block mb-0.5">💡 Hint:</span>
                    {currentQuestion.hint}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Detailed Concept Breakdown */}
            {isAttempted && currentQuestion.explanation && (
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <button
                  onClick={() => setShowExplanation(!showExplanation)}
                  className="w-full text-xs font-bold text-cyan-300 hover:text-cyan-200 flex items-center justify-between p-2 rounded-xl bg-slate-950/80 border border-slate-800 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-cyan-400" />
                    <span>Concept Breakdown</span>
                  </div>
                  {showExplanation ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
                </button>

                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs leading-relaxed font-medium space-y-1.5"
                  >
                    {currentQuestion.correctAnswer && (
                      <div className="text-emerald-300 font-bold">
                        Correct Answer: {String(currentQuestion.correctAnswer)}
                      </div>
                    )}
                    <p>{currentQuestion.explanation}</p>
                  </motion.div>
                )}
              </div>
            )}

            {/* PROMINENT LARGE BLUE NEXT QUESTION BUTTON (ALWAYS INSIDE FEEDBACK PANEL) */}
            <div className="pt-3 border-t border-slate-800">
              {!isLastQuestion ? (
                <button
                  onClick={nextQuestion}
                  className="w-full py-3.5 px-5 rounded-2xl font-extrabold text-sm bg-gradient-to-r from-brand-600 via-brand-500 to-accent-cyan hover:from-brand-500 hover:to-cyan-400 text-white shadow-glow-blue transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Next Question</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={submitQuiz}
                  className="w-full py-3.5 px-5 rounded-2xl font-extrabold text-sm bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white shadow-glow-green transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Complete &amp; Submit Assessment</span>
                  <Award className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
