import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { Question, QuestionState, QuestionTopic, QuizSummary } from '../types/question';
import { generateRandomizedQuestionSet, fetchAssessmentQuestions } from '../utils/quizEngine';
import { ASSESSMENTS } from '../data/assessments';
import { triggerSuccessConfetti } from '../utils/confetti';

interface UseQuizOptions {
  assessmentId?: string;
  topicFilter?: QuestionTopic;
  questionCount?: number;
}

export const useQuiz = (options: UseQuizOptions = {}) => {
  const { assessmentId = 'assess-measuring-separation', topicFilter, questionCount = 10 } = options;

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [questionStates, setQuestionStates] = useState<Record<string, QuestionState>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const previousQuestionIds = useRef<string[]>([]);

  // Initialize or re-initialize randomized questions
  const initAssessment = useCallback(async () => {
    setIsLoading(true);
    setIsSubmitted(false);
    setCurrentIndex(0);
    setStartTime(Date.now());

    // Fetch randomized questions (supports async backend swap)
    let fetchedQuestions: Question[];
    if (assessmentId) {
      fetchedQuestions = await fetchAssessmentQuestions(assessmentId, previousQuestionIds.current);
    } else {
      fetchedQuestions = generateRandomizedQuestionSet(questionCount, topicFilter, previousQuestionIds.current);
    }

    setQuestions(fetchedQuestions);
    previousQuestionIds.current = fetchedQuestions.map((question) => question.id);

    // Build question state map
    const initialMap: Record<string, QuestionState> = {};
    fetchedQuestions.forEach((q, idx) => {
      initialMap[q.id] = {
        questionId: q.id,
        selectedAnswer: null,
        isSubmitted: false,
        isCorrect: null,
        attemptsCount: 0,
        isHintRevealed: false,
        status: idx === 0 ? 'current' : 'unvisited',
      };
    });

    setQuestionStates(initialMap);
    setIsLoading(false);
  }, [assessmentId, topicFilter, questionCount]);

  useEffect(() => {
    initAssessment();
  }, [initAssessment]);

  const currentQuestion = useMemo(
    () => questions[currentIndex] || null,
    [questions, currentIndex]
  );

  const currentQuestionState = useMemo(
    () => (currentQuestion ? questionStates[currentQuestion.id] || null : null),
    [questionStates, currentQuestion]
  );

  // Select drag & drop answer
  const selectAnswer = useCallback((answer: string | null) => {
    if (!currentQuestion) return;
    setQuestionStates((prev) => {
      const qId = currentQuestion.id;
      const existing = prev[qId];
      if (!existing) return prev;

      return {
        ...prev,
        [qId]: {
          ...existing,
          selectedAnswer: answer,
          isCorrect: existing.isSubmitted ? existing.isCorrect : null,
        },
      };
    });
  }, [currentQuestion]);

  // Remove selected answer
  const removeAnswer = useCallback(() => {
    selectAnswer(null);
  }, [selectAnswer]);

  // Check Answer logic
  const checkAnswer = useCallback(() => {
    if (!currentQuestion || !currentQuestionState?.selectedAnswer) return;

    const isCorrect = currentQuestionState.selectedAnswer.trim() === currentQuestion.correctAnswer.trim();
    const newAttempts = currentQuestionState.attemptsCount + 1;

    if (isCorrect) {
      triggerSuccessConfetti();
    }

    setQuestionStates((prev) => {
      const qId = currentQuestion.id;
      const existing = prev[qId];

      return {
        ...prev,
        [qId]: {
          ...existing,
          isSubmitted: true,
          isCorrect,
          attemptsCount: newAttempts,
          status: 'answered',
          isHintRevealed: existing.isHintRevealed || (newAttempts >= 2 && !isCorrect),
        },
      };
    });
  }, [currentQuestion, currentQuestionState]);

  const answerInteractive = useCallback((answer: string) => {
    if (!currentQuestion || answer !== currentQuestion.correctAnswer) return;
    triggerSuccessConfetti();
    setQuestionStates((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        ...prev[currentQuestion.id],
        selectedAnswer: answer,
        isSubmitted: true,
        isCorrect: true,
        attemptsCount: prev[currentQuestion.id].attemptsCount + 1,
        status: 'answered',
      },
    }));
  }, [currentQuestion]);

  // Reveal hint
  const revealHint = useCallback(() => {
    if (!currentQuestion) return;
    setQuestionStates((prev) => ({
      ...prev,
      [currentQuestion.id]: {
        ...prev[currentQuestion.id],
        isHintRevealed: true,
      },
    }));
  }, [currentQuestion]);

  // Navigation
  const jumpToQuestion = useCallback((index: number) => {
    if (index < 0 || index >= questions.length) return;
    setCurrentIndex(index);
    setQuestionStates((prev) => {
      const targetId = questions[index].id;
      const updated = { ...prev };

      Object.keys(updated).forEach((id) => {
        if (updated[id].status === 'current') {
          updated[id].status = updated[id].selectedAnswer ? 'answered' : 'skipped';
        }
      });

      if (updated[targetId]) {
        updated[targetId].status = 'current';
      }

      return updated;
    });
  }, [questions]);

  const nextQuestion = useCallback(() => {
    if (currentIndex < questions.length - 1) {
      jumpToQuestion(currentIndex + 1);
    }
  }, [currentIndex, questions.length, jumpToQuestion]);

  const prevQuestion = useCallback(() => {
    if (currentIndex > 0) {
      jumpToQuestion(currentIndex - 1);
    }
  }, [currentIndex, jumpToQuestion]);

  // Submit assessment
  const submitQuiz = useCallback(() => {
    setIsSubmitted(true);
  }, []);

  // Restart assessment generates BRAND NEW randomized questions + shuffled options!
  const restartAssessment = useCallback(() => {
    initAssessment();
  }, [initAssessment]);

  // Summary statistics
  const summary: QuizSummary = useMemo(() => {
    let answeredCount = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    const topicBreakdown = {} as QuizSummary['topicBreakdown'];
    const userAnswers = {} as QuizSummary['userAnswers'];

    questions.forEach((q) => {
      const state = questionStates[q.id];
      const selected = state?.selectedAnswer || null;
      const isCorr = state?.isCorrect === true;

      if (!topicBreakdown[q.topic]) {
        topicBreakdown[q.topic] = { total: 0, correct: 0 };
      }
      topicBreakdown[q.topic].total += 1;

      if (selected) {
        answeredCount += 1;
      }

      if (isCorr) {
        correctCount += 1;
        topicBreakdown[q.topic].correct += 1;
      } else if (state?.isCorrect === false) {
        incorrectCount += 1;
      }

      userAnswers[q.id] = {
        selected,
        correct: q.correctAnswer,
        isCorrect: isCorr,
      };
    });

    const totalQuestions = questions.length || 1;
    const scorePercentage = Math.round((correctCount / totalQuestions) * 100);
    const totalTimeSpentSeconds = Math.round((Date.now() - startTime) / 1000);

    return {
      assessmentId,
      assessmentTitle: ASSESSMENTS.find((assessment) => assessment.id === assessmentId)?.title ?? 'Mathematics Interactive Assessment',
      totalQuestions: questions.length,
      answeredCount,
      correctCount,
      incorrectCount,
      scorePercentage,
      totalTimeSpentSeconds,
      topicBreakdown,
      userAnswers,
    };
  }, [questions, questionStates, startTime, assessmentId]);

  return {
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
  };
};
