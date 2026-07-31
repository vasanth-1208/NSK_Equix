const API_BASE = 'http://localhost:5000/api';

export async function fetchDashboard() {
  const res = await fetch(`${API_BASE}/dashboard`);
  return res.json();
}

export async function fetchStudents() {
  const res = await fetch(`${API_BASE}/students`);
  return res.json();
}

export async function fetchStudentDetails(id) {
  const res = await fetch(`${API_BASE}/students/${id}`);
  return res.json();
}

export async function createStudent(data) {
  const res = await fetch(`${API_BASE}/students`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function updateStudent(id, data) {
  const res = await fetch(`${API_BASE}/students/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function deleteStudent(id) {
  const res = await fetch(`${API_BASE}/students/${id}`, { method: 'DELETE' });
  return res.json();
}

export async function fetchFaculty() {
  const res = await fetch(`${API_BASE}/faculty`);
  return res.json();
}

export async function createFaculty(data) {
  const res = await fetch(`${API_BASE}/faculty`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function updateFaculty(id, data) {
  const res = await fetch(`${API_BASE}/faculty/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function deleteFaculty(id) {
  const res = await fetch(`${API_BASE}/faculty/${id}`, { method: 'DELETE' });
  return res.json();
}

export async function fetchCourses() {
  const res = await fetch(`${API_BASE}/courses`);
  return res.json();
}

export async function createCourse(data) {
  const res = await fetch(`${API_BASE}/courses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function updateCourse(id, data) {
  const res = await fetch(`${API_BASE}/courses/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function publishCourse(id) {
  const res = await fetch(`${API_BASE}/courses/${id}/publish`, { method: 'POST' });
  return res.json();
}

export async function archiveCourse(id) {
  const res = await fetch(`${API_BASE}/courses/${id}/archive`, { method: 'POST' });
  return res.json();
}

export async function duplicateCourse(id) {
  const res = await fetch(`${API_BASE}/courses/${id}/duplicate`, { method: 'POST' });
  return res.json();
}

export async function deleteCourse(id) {
  const res = await fetch(`${API_BASE}/courses/${id}`, { method: 'DELETE' });
  return res.json();
}

export async function fetchDatasets() {
  const res = await fetch(`${API_BASE}/datasets`);
  return res.json();
}

export async function uploadDataset(formData) {
  const res = await fetch(`${API_BASE}/datasets/upload`, {
    method: 'POST',
    body: formData
  });
  return res.json();
}

export async function deleteDataset(id) {
  const res = await fetch(`${API_BASE}/datasets/${id}`, { method: 'DELETE' });
  return res.json();
}

export async function fetchAssessments() {
  const res = await fetch(`${API_BASE}/assessments`);
  return res.json();
}

export async function createAssessment(data) {
  const res = await fetch(`${API_BASE}/assessments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
}

export async function deleteAssessment(id) {
  const res = await fetch(`${API_BASE}/assessments/${id}`, { method: 'DELETE' });
  return res.json();
}

export async function fetchAnalytics() {
  const res = await fetch(`${API_BASE}/analytics`);
  return res.json();
}

export async function fetchLeaderboard(category = 'Student') {
  const res = await fetch(`${API_BASE}/leaderboard?category=${category}`);
  return res.json();
}

export async function fetchReports() {
  const res = await fetch(`${API_BASE}/reports`);
  return res.json();
}

export async function fetchDatabaseStats() {
  const res = await fetch(`${API_BASE}/database`);
  return res.json();
}

export async function fetchUserManagement() {
  const res = await fetch(`${API_BASE}/user-management`);
  return res.json();
}

export async function fetchSettings() {
  const res = await fetch(`${API_BASE}/settings`);
  return res.json();
}

export async function fetchAuditLogs() {
  const res = await fetch(`${API_BASE}/audit-logs`);
  return res.json();
}

export async function fetchFeedback() {
  const res = await fetch(`${API_BASE}/feedback`);
  return res.json();
}

export async function fetchAnnouncements() {
  const res = await fetch(`${API_BASE}/announcements`);
  return res.json();
}
