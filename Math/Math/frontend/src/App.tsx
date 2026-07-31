import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';

import { DashboardHome } from './pages/DashboardHome';
import { CourseManagement } from './pages/CourseManagement';
import { QuestionDatasetPage } from './pages/QuestionDataset';
import { StudentManagement } from './pages/StudentManagement';
import { GradeAnalytics } from './pages/GradeAnalytics';
import { Leaderboard } from './pages/Leaderboard';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';
import { Profile } from './pages/Profile';

import type { Course, QuestionDataset, Student, LeaderboardEntry } from './types';
import { apiService } from './services/api';

export function App() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const [courses, setCourses] = useState<Course[]>([]);
  const [datasets, setDatasets] = useState<QuestionDataset[]>([]);
  const [students, setStudents] = useState<Student[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    // Initial fetch from backend REST APIs
    apiService.getCourses().then((data) => {
      if (data && data.length > 0) setCourses(data);
      else setCourses([
        {
          id: 'crs-101',
          name: 'Linear Algebra & Vector Spaces',
          thumbnailUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80',
          description: 'Matrix transformations, eigenvalues, and vector space geometry.',
          difficulty: 'Advanced',
          estimatedDuration: '40 Hours',
          lessonCount: 24,
          exerciseCount: 120,
          status: 'Published',
          createdAt: '2026-06-15T10:00:00Z',
          updatedAt: '2026-07-28T14:30:00Z'
        },
        {
          id: 'crs-102',
          name: 'Differential Calculus & Rate of Change',
          thumbnailUrl: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80',
          description: 'Derivative rules, limits, continuity, and optimization applications.',
          difficulty: 'Intermediate',
          estimatedDuration: '35 Hours',
          lessonCount: 18,
          exerciseCount: 90,
          status: 'Published',
          createdAt: '2026-05-10T08:00:00Z',
          updatedAt: '2026-07-29T11:00:00Z'
        }
      ]);
    });

    apiService.getDatasets().then((data) => {
      if (data && data.length > 0) setDatasets(data);
      else setDatasets([
        {
          id: 'ds-1',
          datasetName: 'Vector_Space_Matrix_Bank_2026.csv',
          uploadedBy: 'Dr. Aris Thorne',
          uploadedDate: '2026-07-30',
          courseName: 'Linear Algebra & Vector Spaces',
          topic: 'Matrices',
          subtopic: 'Eigenvalues',
          totalQuestions: 120,
          status: 'Active',
          databaseSize: '3.4 MB'
        },
        {
          id: 'ds-2',
          datasetName: 'Calculus_Derivatives_Mastery_Bank.csv',
          uploadedBy: 'Dr. Aris Thorne',
          uploadedDate: '2026-07-25',
          courseName: 'Differential Calculus',
          topic: 'Derivatives',
          subtopic: 'Power Rule',
          totalQuestions: 85,
          status: 'Active',
          databaseSize: '2.1 MB'
        }
      ]);
    });

    apiService.getStudents().then((data) => {
      if (data && data.length > 0) setStudents(data);
      else setStudents([
        {
          id: 'std-1',
          registerNumber: 'EQX-2026-001',
          name: 'Sophia Montgomery',
          email: 'sophia.m@equix.edu',
          avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
          currentCourses: ['Linear Algebra & Vector Spaces'],
          averageScore: 96.2,
          completionPercentage: 94.5,
          currentTopic: 'Matrix Diagonalization',
          timeSpentHours: 48.5,
          learningStreakDays: 19,
          lastLogin: '2026-07-31T12:45:00Z',
          xpPoints: 4850,
          rank: 1,
          weakTopics: ['Polar Coordinates'],
          strongTopics: ['Eigenvalues', 'Matrix Multiplication'],
          moduleProgress: [
            { moduleName: 'Module 1: Vector Spaces', progress: 100 },
            { moduleName: 'Module 2: Eigenvalues', progress: 88 }
          ],
          lessonProgress: [
            { lessonName: 'Lesson 1.1 Matrix Transformation', progress: 100 }
          ],
          quizAccuracy: 98.4,
          exercisesCompleted: 140
        },
        {
          id: 'std-2',
          registerNumber: 'EQX-2026-002',
          name: 'Ethan Vance',
          email: 'ethan.v@equix.edu',
          avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
          currentCourses: ['Differential Calculus'],
          averageScore: 91.8,
          completionPercentage: 88.2,
          currentTopic: 'Optimization Problems',
          timeSpentHours: 42.0,
          learningStreakDays: 14,
          lastLogin: '2026-07-31T14:10:00Z',
          xpPoints: 4210,
          rank: 2,
          weakTopics: ['Integration by Parts'],
          strongTopics: ['Limits', 'Chain Rule'],
          moduleProgress: [
            { moduleName: 'Module 1: Limits & Continuity', progress: 95 }
          ],
          lessonProgress: [
            { lessonName: 'Lesson 1.1 Limit Axioms', progress: 90 }
          ],
          quizAccuracy: 92.1,
          exercisesCompleted: 115
        }
      ]);
    });

    apiService.getLeaderboard().then((data) => {
      if (data && data.length > 0) setLeaderboard(data);
      else setLeaderboard([
        {
          rank: 1,
          studentId: 'std-1',
          studentName: 'Sophia Montgomery',
          avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
          registerNumber: 'EQX-2026-001',
          xp: 4850,
          averageScore: 96.2,
          completionPercentage: 94.5,
          exercisesCompleted: 140,
          accuracy: 98.4,
          streakDays: 19
        },
        {
          rank: 2,
          studentId: 'std-2',
          studentName: 'Ethan Vance',
          avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
          registerNumber: 'EQX-2026-002',
          xp: 4210,
          averageScore: 91.8,
          completionPercentage: 88.2,
          exercisesCompleted: 115,
          accuracy: 92.1,
          streakDays: 14
        }
      ]);
    });
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex">
        {/* Left Sidebar Navigation */}
        <Sidebar
          isCollapsed={isCollapsed}
          setIsCollapsed={setIsCollapsed}
          isMobileOpen={isMobileOpen}
          setIsMobileOpen={setIsMobileOpen}
        />

        {/* Main Content Workspace stretching 100% full fluid viewport */}
        <div
          className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
            isCollapsed ? 'lg:ml-20' : 'lg:ml-64'
          }`}
        >
          {/* Top Header */}
          <Header setIsMobileOpen={setIsMobileOpen} />

          {/* Viewport Content Container - Full Fluid Width */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 w-full max-w-full">
            <Routes>
              <Route
                path="/"
                element={<DashboardHome courses={courses} students={students} datasets={datasets} />}
              />
              <Route
                path="/courses"
                element={<CourseManagement courses={courses} setCourses={setCourses} />}
              />
              <Route
                path="/datasets"
                element={<QuestionDatasetPage datasets={datasets} setDatasets={setDatasets} />}
              />
              <Route
                path="/students"
                element={<StudentManagement students={students} />}
              />
              <Route
                path="/analytics"
                element={<GradeAnalytics />}
              />
              <Route
                path="/leaderboard"
                element={<Leaderboard entries={leaderboard} />}
              />
              <Route
                path="/reports"
                element={<Reports students={students} courses={courses} />}
              />
              <Route
                path="/settings"
                element={<Settings />}
              />
              <Route
                path="/profile"
                element={<Profile />}
              />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
