import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './views/HomePage';
import AchievementsPage from './views/AchievementsPage';
import { initialDataset } from '../server/seed/seedData.js';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  // Application Data State initialized with pre-populated rich math dataset
  const [appData, setAppData] = useState({
    courses: initialDataset.courses,
    formulas: initialDataset.formulas,
    mathematicians: initialDataset.mathematicians,
    quotes: initialDataset.quotes,
    gallery: initialDataset.gallery,
    stats: initialDataset.stats,
    testimonials: initialDataset.testimonials,
    achievements: initialDataset.achievements,
  });

  // Dynamically fetch from Express/PostgreSQL API
  useEffect(() => {
    const API_BASE = 'http://localhost:5000/api';

    const fetchData = async () => {
      try {
        const [
          coursesRes,
          formulasRes,
          mathRes,
          quotesRes,
          galleryRes,
          statsRes,
          testimRes,
          profileRes,
          achieveStatsRes,
          timelineRes,
          certsRes,
          badgesRes,
          leaderboardRes,
          analyticsRes,
          goalsRes
        ] = await Promise.all([
          fetch(`${API_BASE}/courses`).then(r => r.json()).catch(() => null),
          fetch(`${API_BASE}/formulas`).then(r => r.json()).catch(() => null),
          fetch(`${API_BASE}/mathematicians`).then(r => r.json()).catch(() => null),
          fetch(`${API_BASE}/quotes`).then(r => r.json()).catch(() => null),
          fetch(`${API_BASE}/gallery`).then(r => r.json()).catch(() => null),
          fetch(`${API_BASE}/stats`).then(r => r.json()).catch(() => null),
          fetch(`${API_BASE}/testimonials`).then(r => r.json()).catch(() => null),
          fetch(`${API_BASE}/achievements/profile`).then(r => r.json()).catch(() => null),
          fetch(`${API_BASE}/achievements/stats`).then(r => r.json()).catch(() => null),
          fetch(`${API_BASE}/achievements/timeline`).then(r => r.json()).catch(() => null),
          fetch(`${API_BASE}/achievements/certificates`).then(r => r.json()).catch(() => null),
          fetch(`${API_BASE}/achievements/badges`).then(r => r.json()).catch(() => null),
          fetch(`${API_BASE}/achievements/leaderboard`).then(r => r.json()).catch(() => null),
          fetch(`${API_BASE}/achievements/analytics`).then(r => r.json()).catch(() => null),
          fetch(`${API_BASE}/achievements/goals`).then(r => r.json()).catch(() => null),
        ]);

        setAppData(prev => ({
          courses: coursesRes?.data || prev.courses,
          formulas: formulasRes?.data || prev.formulas,
          mathematicians: mathRes?.data || prev.mathematicians,
          quotes: quotesRes?.data || prev.quotes,
          gallery: galleryRes?.data || prev.gallery,
          stats: statsRes?.data || prev.stats,
          testimonials: testimRes?.data || prev.testimonials,
          achievements: {
            profile: profileRes?.data || prev.achievements.profile,
            stats: achieveStatsRes?.data || prev.achievements.stats,
            timeline: timelineRes?.data || prev.achievements.timeline,
            certificates: certsRes?.data || prev.achievements.certificates,
            badges: badgesRes?.data || prev.achievements.badges,
            leaderboard: leaderboardRes?.data || prev.achievements.leaderboard,
            analytics: analyticsRes?.data || prev.achievements.analytics,
            goals: goalsRes?.data || prev.achievements.goals,
          }
        }));
      } catch (err) {
        console.warn('[EquiX App] Using default data engine adapter.');
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans antialiased text-slate-800 selection:bg-blue-100 selection:text-blue-900">
      
      {/* Glassmorphism Header Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userProfile={appData.achievements?.profile}
      />

      {/* Main View Router */}
      <main className="flex-1 w-full">
        {activeTab === 'home' ? (
          <HomePage
            data={appData}
            setActiveTab={setActiveTab}
          />
        ) : (
          <AchievementsPage
            achievementsData={appData.achievements}
          />
        )}
      </main>

      {/* Full-width Footer */}
      <Footer setActiveTab={setActiveTab} />

    </div>
  );
}
