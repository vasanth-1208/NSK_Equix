"use client";

import { createContext, useContext, useEffect, useMemo, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { apiService } from "./services/api";
import {
  facultySeedCourses,
  facultySeedDatasets,
  facultySeedLeaderboard,
  facultySeedStudents,
} from "./seed-data";
import type { Course, QuestionDataset, Student, LeaderboardEntry } from "./types";

interface FacultyDashboardContextValue {
  courses: Course[];
  setCourses: Dispatch<SetStateAction<Course[]>>;
  datasets: QuestionDataset[];
  setDatasets: Dispatch<SetStateAction<QuestionDataset[]>>;
  students: Student[];
  setStudents: Dispatch<SetStateAction<Student[]>>;
  leaderboard: LeaderboardEntry[];
  setLeaderboard: Dispatch<SetStateAction<LeaderboardEntry[]>>;
}

const FacultyDashboardContext = createContext<FacultyDashboardContextValue | null>(null);

export function FacultyDashboardProvider({ children }: { children: ReactNode }) {
  const [courses, setCourses] = useState<Course[]>(facultySeedCourses);
  const [datasets, setDatasets] = useState<QuestionDataset[]>(facultySeedDatasets);
  const [students, setStudents] = useState<Student[]>(facultySeedStudents);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(facultySeedLeaderboard);

  useEffect(() => {
    apiService.getCourses().then((data) => {
      if (data.length > 0) setCourses(data);
    });

    apiService.getDatasets().then((data) => {
      if (data.length > 0) setDatasets(data);
    });

    apiService.getStudents().then((data) => {
      if (data.length > 0) setStudents(data);
    });

    apiService.getLeaderboard().then((data) => {
      if (data.length > 0) setLeaderboard(data);
    });
  }, []);

  const value = useMemo(
    () => ({
      courses,
      setCourses,
      datasets,
      setDatasets,
      students,
      setStudents,
      leaderboard,
      setLeaderboard,
    }),
    [courses, datasets, leaderboard, students]
  );

  return <FacultyDashboardContext.Provider value={value}>{children}</FacultyDashboardContext.Provider>;
}

export function useFacultyDashboard() {
  const context = useContext(FacultyDashboardContext);

  if (!context) {
    throw new Error("useFacultyDashboard must be used within FacultyDashboardProvider");
  }

  return context;
}
