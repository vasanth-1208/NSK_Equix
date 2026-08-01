"use client";

import { createContext, useContext, useEffect, useMemo, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { apiService } from "./services/api";
import {
  AdminSeedCourses,
  AdminSeedDatasets,
  AdminSeedLeaderboard,
  AdminSeedStudents,
} from "./seed-data";
import type { Course, QuestionDataset, Student, LeaderboardEntry } from "./types";

interface AdminDashboardContextValue {
  courses: Course[];
  setCourses: Dispatch<SetStateAction<Course[]>>;
  datasets: QuestionDataset[];
  setDatasets: Dispatch<SetStateAction<QuestionDataset[]>>;
  students: Student[];
  setStudents: Dispatch<SetStateAction<Student[]>>;
  leaderboard: LeaderboardEntry[];
  setLeaderboard: Dispatch<SetStateAction<LeaderboardEntry[]>>;
}

const AdminDashboardContext = createContext<AdminDashboardContextValue | null>(null);

export function AdminDashboardProvider({ children }: { children: ReactNode }) {
  const [courses, setCourses] = useState<Course[]>(AdminSeedCourses);
  const [datasets, setDatasets] = useState<QuestionDataset[]>(AdminSeedDatasets);
  const [students, setStudents] = useState<Student[]>(AdminSeedStudents);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(AdminSeedLeaderboard);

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

  return <AdminDashboardContext.Provider value={value}>{children}</AdminDashboardContext.Provider>;
}

export function useAdminDashboard() {
  const context = useContext(AdminDashboardContext);

  if (!context) {
    throw new Error("useAdminDashboard must be used within AdminDashboardProvider");
  }

  return context;
}



