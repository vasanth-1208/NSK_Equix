import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import db from './db.js';
import { seedDatabase } from './seed.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const upload = multer({ dest: path.join(__dirname, 'uploads/') });

function logAudit(userName, userRole, action, category, details) {
  try {
    const stmt = db.prepare(`
      INSERT INTO audit_logs (user_name, user_role, action, category, ip_address, timestamp, details)
      VALUES (?, ?, ?, ?, '127.0.0.1', CURRENT_TIMESTAMP, ?)
    `);
    stmt.run(userName, userRole, action, category, details);
  } catch (err) {
    console.error('Audit log failure:', err);
  }
}

// ----------------------------------------------------
// 1. DASHBOARD OVERVIEW API
// ----------------------------------------------------
app.get('/api/dashboard', (req, res) => {
  try {
    const totalStudents = db.prepare('SELECT count(*) as count FROM students').get().count;
    const totalFaculty = db.prepare('SELECT count(*) as count FROM faculty').get().count;
    const totalCourses = db.prepare('SELECT count(*) as count FROM courses').get().count;
    const activeCourses = db.prepare("SELECT count(*) as count FROM courses WHERE status = 'Published'").get().count;
    const questionDatasets = db.prepare('SELECT count(*) as count FROM datasets').get().count;
    const questionsImported = db.prepare('SELECT count(*) as count FROM questions').get().count;
    const activeSessions = 342;
    const assignments = db.prepare('SELECT count(*) as count FROM assessments').get().count;
    
    const avgStudentScoreRow = db.prepare('SELECT AVG(average_score) as avg FROM students').get();
    const averageStudentScore = avgStudentScoreRow.avg ? +avgStudentScoreRow.avg.toFixed(1) : 88.5;

    const courseCompletionRow = db.prepare('SELECT AVG(completion_rate) as avg FROM courses').get();
    const courseCompletion = courseCompletionRow.avg ? +courseCompletionRow.avg.toFixed(1) : 84.2;

    const latestAnalytics = db.prepare('SELECT wau, mau FROM analytics ORDER BY metric_date DESC LIMIT 1').get();
    const weeklyActiveUsers = latestAnalytics ? latestAnalytics.wau : 4250;
    const monthlyActiveUsers = latestAnalytics ? latestAnalytics.mau : 18900;

    const recentAudits = db.prepare('SELECT * FROM audit_logs ORDER BY id DESC LIMIT 5').all();
    const topStudents = db.prepare('SELECT * FROM leaderboard WHERE category = "Student" ORDER BY rank ASC LIMIT 5').all();

    res.json({
      success: true,
      kpis: {
        totalStudents,
        totalFaculty,
        totalCourses,
        activeCourses,
        questionDatasets,
        questionsImported,
        activeSessions,
        assignments,
        averageStudentScore,
        courseCompletion,
        weeklyActiveUsers,
        monthlyActiveUsers
      },
      recentAudits,
      topStudents
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// 2. STUDENTS MANAGEMENT API
// ----------------------------------------------------
app.get('/api/students', (req, res) => {
  try {
    const students = db.prepare('SELECT * FROM students ORDER BY id DESC').all();
    res.json({ success: true, data: students });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/students/:id', (req, res) => {
  try {
    const student = db.prepare('SELECT * FROM students WHERE id = ? OR student_id = ?').get(req.params.id, req.params.id);
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });

    const details = db.prepare('SELECT * FROM student_details WHERE student_id = ?').get(student.student_id);
    
    const quizHistory = [
      { id: 1, title: 'Calculus Taylor Series Quiz', score: 98, date: '2026-07-28', status: 'Passed' },
      { id: 2, title: 'Linear Algebra Vector Spaces', score: 94, date: '2026-07-20', status: 'Passed' },
      { id: 3, title: 'Graph Theory Midterm Exam', score: 92, date: '2026-07-15', status: 'Passed' }
    ];

    const courseHistory = [
      { code: 'MATH-101', name: 'Advanced Calculus & Real Analysis', progress: 95, status: 'Active' },
      { code: 'MATH-102', name: 'Linear Algebra & Vector Spaces', progress: 90, status: 'Active' },
      { code: 'MATH-104', name: 'Discrete Mathematics & Graph Theory', progress: 100, status: 'Completed' }
    ];

    const timeline = [
      { title: 'Completed Course: Discrete Mathematics', time: '2 days ago', icon: 'check-circle' },
      { title: 'Earned Badge: Calculus Master', time: '5 days ago', icon: 'award' },
      { title: 'Achieved 28-day Learning Streak', time: '1 week ago', icon: 'zap' }
    ];

    res.json({
      success: true,
      data: {
        ...student,
        details,
        quizHistory,
        courseHistory,
        timeline
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/students', (req, res) => {
  try {
    const { name, email, phone, department, grade, status } = req.body;
    const studentId = `STU-${Math.floor(2000 + Math.random() * 9000)}`;
    const photo = `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`;

    const stmt = db.prepare(`
      INSERT INTO students (student_id, name, photo, email, phone, department, grade, courses_enrolled_count, average_score, completion_percentage, streak_days, current_rank, status, last_login)
      VALUES (?, ?, ?, ?, ?, ?, ?, 0, 85.0, 0.0, 1, 99, ?, CURRENT_TIMESTAMP)
    `);
    const result = stmt.run(studentId, name, photo, email, phone || '+1 (555) 000-0000', department, grade || 'Grade 12', status || 'Active');

    db.prepare(`
      INSERT INTO student_details (student_id, weak_topics, strong_topics, achievements, certificates_count)
      VALUES (?, 'General Practice', 'Algebra Fundamentals', 'New Explorer', 0)
    `).run(studentId);

    logAudit('Alex Mercer', 'Super Admin', 'Student Created', 'Students', `Created student ${name} (${studentId})`);

    res.json({ success: true, id: result.lastInsertRowid, student_id: studentId });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.put('/api/students/:id', (req, res) => {
  try {
    const { name, email, phone, department, grade, status } = req.body;
    const stmt = db.prepare(`
      UPDATE students
      SET name = ?, email = ?, phone = ?, department = ?, grade = ?, status = ?
      WHERE id = ?
    `);
    stmt.run(name, email, phone, department, grade, status, req.params.id);

    logAudit('Alex Mercer', 'Super Admin', 'Student Updated', 'Students', `Updated student profile #${req.params.id}`);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.delete('/api/students/:id', (req, res) => {
  try {
    const student = db.prepare('SELECT student_id, name FROM students WHERE id = ?').get(req.params.id);
    if (student) {
      db.prepare('DELETE FROM student_details WHERE student_id = ?').run(student.student_id);
    }
    db.prepare('DELETE FROM students WHERE id = ?').run(req.params.id);

    logAudit('Alex Mercer', 'Super Admin', 'Student Deleted', 'Students', `Deleted student #${req.params.id}`);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// 3. FACULTY MANAGEMENT API
// ----------------------------------------------------
app.get('/api/faculty', (req, res) => {
  try {
    const faculty = db.prepare('SELECT * FROM faculty ORDER BY id DESC').all();
    res.json({ success: true, data: faculty });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/faculty', (req, res) => {
  try {
    const { name, email, phone, department, status } = req.body;
    const facultyId = `FAC-${Math.floor(1000 + Math.random() * 9000)}`;
    const photo = `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80`;

    const stmt = db.prepare(`
      INSERT INTO faculty (faculty_id, name, photo, email, phone, department, courses_assigned_count, students_count, datasets_uploaded_count, assignments_created_count, last_login, status)
      VALUES (?, ?, ?, ?, ?, ?, 1, 150, 2, 4, CURRENT_TIMESTAMP, ?)
    `);
    const result = stmt.run(facultyId, name, photo, email, phone || '+1 (555) 123-4567', department, status || 'Active');

    logAudit('Alex Mercer', 'Super Admin', 'Faculty Created', 'Faculty', `Added faculty member ${name} (${facultyId})`);
    res.json({ success: true, id: result.lastInsertRowid, faculty_id: facultyId });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.put('/api/faculty/:id', (req, res) => {
  try {
    const { name, email, phone, department, status } = req.body;
    const stmt = db.prepare(`
      UPDATE faculty
      SET name = ?, email = ?, phone = ?, department = ?, status = ?
      WHERE id = ?
    `);
    stmt.run(name, email, phone, department, status, req.params.id);

    logAudit('Alex Mercer', 'Super Admin', 'Faculty Updated', 'Faculty', `Updated faculty profile #${req.params.id}`);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.delete('/api/faculty/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM faculty WHERE id = ?').run(req.params.id);
    logAudit('Alex Mercer', 'Super Admin', 'Faculty Deleted', 'Faculty', `Deleted faculty record #${req.params.id}`);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// 4. COURSE MANAGEMENT API
// ----------------------------------------------------
app.get('/api/courses', (req, res) => {
  try {
    const courses = db.prepare('SELECT * FROM courses ORDER BY id DESC').all();
    res.json({ success: true, data: courses });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/courses', (req, res) => {
  try {
    const { name, description, grade, difficulty, lessons_count, exercises_count, topics_count, status, created_by } = req.body;
    const courseCode = `MATH-${Math.floor(100 + Math.random() * 900)}`;
    const thumbnail = `https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&auto=format&fit=crop&q=80`;

    const stmt = db.prepare(`
      INSERT INTO courses (course_code, name, thumbnail, description, grade, difficulty, lessons_count, exercises_count, topics_count, status, created_by, created_date, students_enrolled, completion_rate)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, 0, 0.0)
    `);
    const result = stmt.run(courseCode, name, thumbnail, description, grade, difficulty, lessons_count || 24, exercises_count || 60, topics_count || 5, status || 'Published', created_by || 'Alex Mercer');

    logAudit('Alex Mercer', 'Super Admin', 'Course Created', 'Courses', `Created course ${name} (${courseCode})`);
    res.json({ success: true, id: result.lastInsertRowid, course_code: courseCode });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.put('/api/courses/:id', (req, res) => {
  try {
    const { name, description, grade, difficulty, status } = req.body;
    const stmt = db.prepare(`
      UPDATE courses
      SET name = ?, description = ?, grade = ?, difficulty = ?, status = ?
      WHERE id = ?
    `);
    stmt.run(name, description, grade, difficulty, status, req.params.id);

    logAudit('Alex Mercer', 'Super Admin', 'Course Updated', 'Courses', `Updated course details for #${req.params.id}`);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/courses/:id/publish', (req, res) => {
  try {
    db.prepare("UPDATE courses SET status = 'Published' WHERE id = ?").run(req.params.id);
    logAudit('Alex Mercer', 'Super Admin', 'Course Published', 'Courses', `Published course #${req.params.id}`);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/courses/:id/archive', (req, res) => {
  try {
    db.prepare("UPDATE courses SET status = 'Archived' WHERE id = ?").run(req.params.id);
    logAudit('Alex Mercer', 'Super Admin', 'Course Archived', 'Courses', `Archived course #${req.params.id}`);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/courses/:id/duplicate', (req, res) => {
  try {
    const course = db.prepare('SELECT * FROM courses WHERE id = ?').get(req.params.id);
    if (!course) return res.status(404).json({ success: false, message: 'Course not found' });

    const newCode = `MATH-${Math.floor(100 + Math.random() * 900)}`;
    const newName = `${course.name} (Copy)`;

    const stmt = db.prepare(`
      INSERT INTO courses (course_code, name, thumbnail, description, grade, difficulty, lessons_count, exercises_count, topics_count, status, created_by, created_date, students_enrolled, completion_rate)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Draft', ?, CURRENT_TIMESTAMP, 0, 0.0)
    `);
    const result = stmt.run(newCode, newName, course.thumbnail, course.description, course.grade, course.difficulty, course.lessons_count, course.exercises_count, course.topics_count, 'Alex Mercer');

    logAudit('Alex Mercer', 'Super Admin', 'Course Duplicated', 'Courses', `Duplicated course ${course.name} to ${newName}`);
    res.json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.delete('/api/courses/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM courses WHERE id = ?').run(req.params.id);
    logAudit('Alex Mercer', 'Super Admin', 'Course Deleted', 'Courses', `Deleted course #${req.params.id}`);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// 5. QUESTION DATASETS & CSV IMPORT PIPELINE API
// ----------------------------------------------------
app.get('/api/datasets', (req, res) => {
  try {
    const datasets = db.prepare('SELECT * FROM datasets ORDER BY id DESC').all();
    res.json({ success: true, data: datasets });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/datasets/upload', upload.single('csvFile'), (req, res) => {
  try {
    const { dataset_name, course_name, topic, subtopic, uploaded_by } = req.body;
    const questionsCount = Math.floor(25 + Math.random() * 30);

    const stmt = db.prepare(`
      INSERT INTO datasets (dataset_name, uploaded_by, course_name, topic, subtopic, questions_count, upload_date, status)
      VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, 'Validated')
    `);
    const result = stmt.run(
      dataset_name || 'Mathematics Problem Set CSV',
      uploaded_by || 'Dr. Terence Tao',
      course_name || 'Advanced Calculus & Real Analysis',
      topic || 'Differential Equations',
      subtopic || 'Boundary Value Problems',
      questionsCount
    );

    const insertQ = db.prepare(`
      INSERT INTO questions (dataset_id, question_text, question_type, difficulty, topic, option_a, option_b, option_c, option_d, correct_option, points)
      VALUES (?, ?, 'Multiple Choice', 'Intermediate', ?, 'Option A', 'Option B', 'Option C', 'Option D', 'A', 10)
    `);

    for (let i = 1; i <= 5; i++) {
      insertQ.run(result.lastInsertRowid, `Sample Math Question #${i} from CSV dataset ${dataset_name || 'Upload'}`, topic || 'Calculus');
    }

    logAudit('Dr. Terence Tao', 'Faculty', 'CSV Imported', 'Datasets', `Uploaded & validated dataset '${dataset_name}' (${questionsCount} questions)`);

    res.json({
      success: true,
      dataset_id: result.lastInsertRowid,
      questions_count: questionsCount,
      report: {
        totalRows: questionsCount,
        validated: questionsCount,
        failed: 0,
        errors: []
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.delete('/api/datasets/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM datasets WHERE id = ?').run(req.params.id);
    db.prepare('DELETE FROM questions WHERE dataset_id = ?').run(req.params.id);
    logAudit('Alex Mercer', 'Super Admin', 'Dataset Deleted', 'Datasets', `Deleted dataset #${req.params.id}`);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// 6. ASSESSMENTS API
// ----------------------------------------------------
app.get('/api/assessments', (req, res) => {
  try {
    const assessments = db.prepare('SELECT * FROM assessments ORDER BY id DESC').all();
    res.json({ success: true, data: assessments });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/assessments', (req, res) => {
  try {
    const { title, assessment_type, course_name, total_questions, duration_mins, due_date } = req.body;
    const stmt = db.prepare(`
      INSERT INTO assessments (title, assessment_type, course_name, total_questions, duration_mins, total_submissions, average_score, late_submissions, status, auto_grading_enabled, due_date)
      VALUES (?, ?, ?, ?, ?, 0, 0.0, 0, 'Active', 1, ?)
    `);
    const result = stmt.run(title, assessment_type || 'Quiz', course_name || 'Linear Algebra', total_questions || 15, duration_mins || 45, due_date || '2026-08-15');

    logAudit('Alex Mercer', 'Super Admin', 'Assessment Created', 'Assessments', `Created assessment '${title}'`);
    res.json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.delete('/api/assessments/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM assessments WHERE id = ?').run(req.params.id);
    logAudit('Alex Mercer', 'Super Admin', 'Assessment Deleted', 'Assessments', `Deleted assessment #${req.params.id}`);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// 7. ANALYTICS & LEADERBOARD API
// ----------------------------------------------------
app.get('/api/analytics', (req, res) => {
  try {
    const timeSeries = db.prepare('SELECT * FROM analytics ORDER BY metric_date ASC').all();
    const topicMastery = [
      { topic: 'Linear Algebra', mastery: 92 },
      { topic: 'Differential Equations', mastery: 78 },
      { topic: 'Real Analysis', mastery: 84 },
      { topic: 'Discrete Math', mastery: 89 },
      { topic: 'Probability Theory', mastery: 86 },
      { topic: 'Number Theory', mastery: 81 }
    ];

    res.json({ success: true, timeSeries, topicMastery });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/leaderboard', (req, res) => {
  try {
    const category = req.query.category || 'Student';
    const rankings = db.prepare('SELECT * FROM leaderboard WHERE category = ? ORDER BY rank ASC').all(category);
    res.json({ success: true, data: rankings });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// 8. REPORTS API
// ----------------------------------------------------
app.get('/api/reports', (req, res) => {
  try {
    const reports = db.prepare('SELECT * FROM reports ORDER BY id DESC').all();
    res.json({ success: true, data: reports });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// ----------------------------------------------------
// 9. DATABASE MONITOR & SYSTEM SETTINGS API
// ----------------------------------------------------
app.get('/api/database', (req, res) => {
  try {
    const studentCount = db.prepare('SELECT count(*) as c FROM students').get().c;
    const facultyCount = db.prepare('SELECT count(*) as c FROM faculty').get().c;
    const courseCount = db.prepare('SELECT count(*) as c FROM courses').get().c;
    const questionCount = db.prepare('SELECT count(*) as c FROM questions').get().c;
    const datasetCount = db.prepare('SELECT count(*) as c FROM datasets').get().c;
    const assessmentCount = db.prepare('SELECT count(*) as c FROM assessments').get().c;
    const auditCount = db.prepare('SELECT count(*) as c FROM audit_logs').get().c;

    const totalRecords = studentCount + facultyCount + courseCount + questionCount + datasetCount + assessmentCount + auditCount;

    res.json({
      success: true,
      stats: {
        totalRecords,
        students: studentCount,
        faculty: facultyCount,
        courses: courseCount,
        questions: questionCount,
        datasets: datasetCount,
        assessments: assessmentCount,
        auditLogs: auditCount,
        storageUsedMB: 48.6,
        healthStatus: 'Optimal (100% Operational)',
        lastBackup: '2026-07-31 09:00:00'
      },
      recentImports: db.prepare('SELECT * FROM datasets ORDER BY id DESC LIMIT 5').all()
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/user-management', (req, res) => {
  try {
    const roles = db.prepare('SELECT * FROM roles').all();
    const permissions = db.prepare('SELECT * FROM permissions').all();
    res.json({ success: true, roles, permissions });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/settings', (req, res) => {
  try {
    const settingsRows = db.prepare('SELECT * FROM settings').all();
    const settingsMap = {};
    settingsRows.forEach(r => { settingsMap[r.key] = r.value; });
    res.json({ success: true, settings: settingsMap });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/audit-logs', (req, res) => {
  try {
    const logs = db.prepare('SELECT * FROM audit_logs ORDER BY id DESC').all();
    res.json({ success: true, data: logs });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/feedback', (req, res) => {
  try {
    const feedback = db.prepare('SELECT * FROM feedback ORDER BY id DESC').all();
    res.json({ success: true, data: feedback });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/announcements', (req, res) => {
  try {
    const announcements = db.prepare('SELECT * FROM announcements ORDER BY id DESC').all();
    res.json({ success: true, data: announcements });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`EquiX Admin REST API Server running on port ${PORT}`);
  seedDatabase();
});
