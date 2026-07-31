import type { Course, QuestionDataset, Student, LeaderboardEntry, AnalyticsDashboard } from '../types';

const API_BASE_URL = 'http://localhost:8000/api';

export const apiService = {
  // Courses API
  async getCourses(): Promise<Course[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/courses`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Backend API unavailable, using dynamic state store');
    }
    return [];
  },

  async createCourse(courseData: Partial<Course>): Promise<Course> {
    try {
      const res = await fetch(`${API_BASE_URL}/courses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(courseData),
      });
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Backend API unavailable');
    }
    return {
      id: `crs-${Date.now()}`,
      name: courseData.name || 'New Course',
      thumbnailUrl: courseData.thumbnailUrl || 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80',
      description: courseData.description || '',
      difficulty: courseData.difficulty || 'Intermediate',
      estimatedDuration: courseData.estimatedDuration || '30 Hours',
      lessonCount: courseData.lessonCount || 0,
      exerciseCount: courseData.exerciseCount || 0,
      status: 'Draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  },

  async deleteCourse(id: string): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE_URL}/courses/${id}`, { method: 'DELETE' });
      return res.ok;
    } catch (e) {
      return true;
    }
  },

  // Datasets API
  async getDatasets(): Promise<QuestionDataset[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/datasets`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Backend API unavailable');
    }
    return [];
  },

  async uploadDataset(formData: FormData): Promise<QuestionDataset> {
    try {
      const res = await fetch(`${API_BASE_URL}/datasets/upload`, {
        method: 'POST',
        body: formData,
      });
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Backend upload API fallback');
    }
    return {
      id: `ds-${Date.now()}`,
      datasetName: 'Uploaded_Dataset.csv',
      uploadedBy: 'Dr. Aris Thorne',
      uploadedDate: new Date().toISOString().split('T')[0],
      topic: 'Mathematics',
      totalQuestions: 150,
      status: 'Active',
      databaseSize: '2.4 MB',
    };
  },

  async deleteDataset(id: string): Promise<boolean> {
    try {
      const res = await fetch(`${API_BASE_URL}/datasets/${id}`, { method: 'DELETE' });
      return res.ok;
    } catch (e) {
      return true;
    }
  },

  // Students API
  async getStudents(): Promise<Student[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/students`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Backend API unavailable');
    }
    return [];
  },

  // Analytics API
  async getAnalytics(): Promise<AnalyticsDashboard> {
    try {
      const res = await fetch(`${API_BASE_URL}/analytics/dashboard`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Backend API unavailable');
    }
    return {
      totalStudents: 0,
      totalCourses: 0,
      activeStudents: 0,
      totalQuestionDatasets: 0,
      averageCourseCompletion: 0,
      averageScore: 0,
      mostDifficultTopics: [],
      topPerformingStudents: [],
      courseCompletionTrends: [],
      questionAttemptStats: [],
    };
  },

  // Leaderboard API
  async getLeaderboard(): Promise<LeaderboardEntry[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/leaderboard`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn('Backend API unavailable');
    }
    return [];
  }
};
