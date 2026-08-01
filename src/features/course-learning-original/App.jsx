import React, { useState } from 'react';
import Header from './components/layout/Header';
import MeasuringSeparationPage from './components/page1_separation/MeasuringSeparationPage';
import PythagorasPage from './components/page2_pythagoras/PythagorasPage';
import CirclesPage from './components/page3_circles/CirclesPage';
import AITutorDrawer from './components/common/AITutorDrawer';

export function App({ initialActivePage = 'separation' }) {
  const [activePage, setActivePage] = useState(initialActivePage);
  const [xp, setXp] = useState(150);
  const [stars, setStars] = useState(4);
  const [coins, setCoins] = useState(85);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isAITutorOpen, setIsAITutorOpen] = useState(false);
  const [unreadHint, setUnreadHint] = useState(true);

  const handleAwardXP = (amount) => {
    setXp(prev => prev + amount);
    setStars(prev => prev + 1);
    setCoins(prev => prev + Math.floor(amount / 2));
  };

  const handleLevelComplete = (levelSlug) => {
    if (typeof window === "undefined") {
      return;
    }

    const progressKey = "equix-course-progress:coordinate-geometry";
    try {
      const raw = window.localStorage.getItem(progressKey);
      const completed = raw ? JSON.parse(raw) : [];
      const nextCompleted = Array.isArray(completed) ? completed : [];
      if (!nextCompleted.includes(levelSlug)) {
        nextCompleted.push(levelSlug);
        window.localStorage.setItem(progressKey, JSON.stringify(nextCompleted));
      }
    } catch {
      window.localStorage.setItem(progressKey, JSON.stringify([levelSlug]));
    }
  };

  const getTutorContext = () => {
    if (activePage === 'separation') {
      return {
        topic: 'Measuring Separation & 2D/3D Distance',
        initialHint: "Hi there! I'm EquiBot 🤖. In Level 1, drag Points A and B on the 2D grid to observe distance d = √((x₂-x₁)² + (y₂-y₁)²) live!",
        hint: "Try placing Point A at (0,0) and Point B at (3,4). You will see a clean right triangle with hypotenuse 5 units!",
        formulaExplanation: "The Euclidean distance formula comes directly from Pythagoras: d² = Δx² + Δy²."
      };
    } else if (activePage === 'pythagoras') {
      return {
        topic: "Pythagoras' Theorem (a² + b² = c²)",
        initialHint: "Welcome to Level 6! Drag legs a and b to see the colorful side squares grow & shrink, or test the liquid water fill proof below!",
        hint: "A classic 3-4-5 right triangle has legs 3 and 4 with hypotenuse √(9 + 16) = √25 = 5.",
        formulaExplanation: "a² + b² = c² means the total area of squares on the two shorter sides equals the area of the square on the hypotenuse!"
      };
    } else {
      return {
        topic: 'Circles & Coordinates',
        initialHint: "Welcome to Level 9! Adjust center (h, k) and radius r on the circle graph. Notice how (x-h)² + (y-k)² = r² keeps all points equidistant!",
        hint: "Remember that radius r is always constant around the entire perimeter of a circle!",
        formulaExplanation: "(x - h)² + (y - k)² = r² is just Pythagoras applied from center (h, k) to any point (x, y) on the circle border."
      };
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased text-slate-900 selection:bg-brand-500 selection:text-white">
      
      {/* Top Header Navigation */}
      <Header
        activePage={activePage}
        setActivePage={setActivePage}
        xp={xp}
        stars={stars}
        coins={coins}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        toggleAITutor={() => {
          setIsAITutorOpen(!isAITutorOpen);
          setUnreadHint(false);
        }}
        unreadHint={unreadHint}
      />

      {/* Page Content Viewport */}
      <main className="flex-1">
        {activePage === 'separation' && (
          <MeasuringSeparationPage
            onAwardXP={handleAwardXP}
            onNextPage={(nextId) => setActivePage(nextId)}
            onLevelComplete={() => handleLevelComplete("measuring-separation")}
          />
        )}

        {activePage === 'pythagoras' && (
          <PythagorasPage
            onAwardXP={handleAwardXP}
            onNextPage={(nextId) => setActivePage(nextId)}
            onLevelComplete={() => handleLevelComplete("pythagoras")}
          />
        )}

        {activePage === 'circles' && (
          <CirclesPage
            onAwardXP={handleAwardXP}
            onNextPage={(nextId) => setActivePage(nextId)}
            onLevelComplete={() => handleLevelComplete("circles")}
          />
        )}
      </main>

      {/* AI Tutor Drawer Side Panel */}
      <AITutorDrawer
        isOpen={isAITutorOpen}
        onClose={() => setIsAITutorOpen(false)}
        currentContext={getTutorContext()}
      />

    </div>
  );
}

export default App;

