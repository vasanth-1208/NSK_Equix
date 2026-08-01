import { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { Question, QuestionState, QuestionTopic, QuizSummary } from '../types/question';
import { generateRandomizedQuestionSet, fetchAssessmentQuestions } from '../utils/quizEngine';
import { ASSESSMENTS } from '../data/assessments';
import { fireConfetti } from '../utils/confetti';

interface UseQuizOptions {
  assessmentId?: string;
  topicFilter?: QuestionTopic;
  questionCount?: number;
}

export const useQuiz = (options: UseQuizOptions = {}) => {
  const { assessmentId = 'assess-measuring-separation', topicFilter, questionCount = 10 } = options;

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [questionStates, setQuestionStates] = useState<Record<string | number, QuestionState>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const previousQuestionIds = useRef<(string | number)[]>([]);

  // Initialize or re-initialize assessment questions
  const initAssessment = useCallback(async () => {
    setIsLoading(true);
    setIsSubmitted(false);
    setCurrentIndex(0);
    setStartTime(Date.now());

    let fetchedQuestions: Question[];
    if (assessmentId) {
      fetchedQuestions = await fetchAssessmentQuestions(assessmentId, previousQuestionIds.current);
    } else {
      fetchedQuestions = generateRandomizedQuestionSet(questionCount, topicFilter, previousQuestionIds.current);
    }

    setQuestions(fetchedQuestions);
    previousQuestionIds.current = fetchedQuestions.map((question) => question.id);

    const initialMap: Record<string | number, QuestionState> = {};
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

  const removeAnswer = useCallback(() => {
    selectAnswer(null);
  }, [selectAnswer]);

  const checkAnswer = useCallback(() => {
    if (!currentQuestion) return;

    const selected = currentQuestionState?.selectedAnswer;
    const isCorrect = selected ? selected.trim() === (currentQuestion.correctAnswer || '').trim() : currentQuestionState?.tempIsCorrect || false;
    const newAttempts = (currentQuestionState?.attemptsCount || 0) + 1;

    if (isCorrect) {
      fireConfetti();
    }

    setQuestionStates((prev) => {
      const qId = currentQuestion.id;
      const existing: QuestionState = prev[qId] || {
        questionId: qId,
        attemptsCount: 0,
        isHintRevealed: false,
        status: 'current',
      };
      const updatedState: QuestionState = {
        ...existing,
        isSubmitted: true,
        isCorrect,
        attemptsCount: newAttempts,
        status: 'answered',
        isHintRevealed: existing.isHintRevealed || (newAttempts >= 2 && !isCorrect),
      };

      return {
        ...prev,
        [qId]: updatedState,
      };
    });
  }, [currentQuestion, currentQuestionState]);

  const answerInteractive = useCallback((answer: string) => {
    if (!currentQuestion) return;
    fireConfetti();
    setQuestionStates((prev) => {
      const existing: QuestionState = prev[currentQuestion.id] || {
        questionId: currentQuestion.id,
        attemptsCount: 0,
        isHintRevealed: false,
        status: 'current',
      };

      const updatedState: QuestionState = {
        ...existing,
        selectedAnswer: answer,
        isSubmitted: true,
        isCorrect: true,
        attemptsCount: (existing.attemptsCount || 0) + 1,
        status: 'answered',
      };

      return {
        ...prev,
        [currentQuestion.id]: updatedState,
      };
    });
  }, [currentQuestion]);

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

  const submitQuiz = useCallback(() => {
    setIsSubmitted(true);
  }, []);

  const restartAssessment = useCallback(() => {
    initAssessment();
  }, [initAssessment]);

  const summary: QuizSummary = useMemo(() => {
    let answeredCount = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let totalXp = 0;
    let totalStars = 0;
    const topicBreakdown = {} as QuizSummary['topicBreakdown'];

    questions.forEach((q) => {
      const state = questionStates[q.id];
      const selected = state?.selectedAnswer || state?.userAnswers || null;
      const isCorr = state?.isCorrect === true || state?.tempIsCorrect === true;

      if (topicBreakdown && !topicBreakdown[q.topic]) {
        topicBreakdown[q.topic] = { total: 0, correct: 0 };
      }
      if (topicBreakdown && topicBreakdown[q.topic]) {
        topicBreakdown[q.topic].total += 1;
      }

      if (selected || state?.attempted) {
        answeredCount += 1;
      }

      if (isCorr) {
        correctCount += 1;
        totalXp += (q.xp || 80);
        totalStars += (q.stars || 3);
        if (topicBreakdown && topicBreakdown[q.topic]) {
          topicBreakdown[q.topic].correct += 1;
        }
      } else if (state?.isCorrect === false || (state?.attempted && !isCorr)) {
        incorrectCount += 1;
      }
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
      totalXp,
      totalStars,
      topicBreakdown,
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
