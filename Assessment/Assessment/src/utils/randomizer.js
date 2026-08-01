// Intelligent Randomization Engine for EquiX Assessment Modules

/**
 * Fisher-Yates shuffle array algorithm
 */
export function shuffleArray(array) {
  if (!array || !Array.isArray(array)) return [];
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Randomize questions order and internal choices/pairs
 */
export function randomizeQuestions(questions) {
  if (!questions || !Array.isArray(questions)) return [];

  // Clone questions
  const cloned = questions.map(q => {
    const newQ = { ...q };

    // Shuffle multiple choice / options if present
    if (newQ.options && Array.isArray(newQ.options)) {
      newQ.options = shuffleArray(newQ.options);
    }

    // Shuffle draggable cards if present
    if (newQ.draggableCards && Array.isArray(newQ.draggableCards)) {
      newQ.draggableCards = shuffleArray(newQ.draggableCards);
    }

    // Shuffle draggable labels if present
    if (newQ.draggableLabels && Array.isArray(newQ.draggableLabels)) {
      newQ.draggableLabels = shuffleArray(newQ.draggableLabels);
    }

    // Shuffle shuffledTiles if present
    if (newQ.shuffledTiles && Array.isArray(newQ.shuffledTiles)) {
      newQ.shuffledTiles = shuffleArray(newQ.shuffledTiles);
    }

    return newQ;
  });

  return cloned;
}
