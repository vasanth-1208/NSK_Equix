import confetti from 'canvas-confetti';

export const triggerSuccessConfetti = () => {
  const count = 200;
  const defaults = {
    origin: { y: 0.7 }
  };

  function fire(particleRatio: number, opts: confetti.Options) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio)
    });
  }

  fire(0.25, {
    spread: 26,
    startVelocity: 55,
    colors: ['#3B82F6', '#60A5FA', '#93C5FD']
  });

  fire(0.2, {
    spread: 60,
    colors: ['#10B981', '#34D399', '#A7F3D0']
  });

  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 0.8
  });

  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    colors: ['#F59E0B', '#FBBF24', '#FCD34D']
  });

  fire(0.1, {
    spread: 120,
    startVelocity: 45,
  });
};
