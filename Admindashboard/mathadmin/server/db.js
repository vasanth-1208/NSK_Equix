import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'equix_database.db');
const db = new Database(dbPath);

// Enable Foreign Keys and WAL Mode for high performance
db.pragma('foreign_keys = ON');
db.pragma('journal_mode = WAL');

function initDatabase() {
  db.exec(`
    -- Admins Table
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      role TEXT DEFAULT 'Super Admin',
      avatar TEXT,
      last_login DATETIME DEFAULT CURRENT_TIMESTAMP,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Faculty Table
    CREATE TABLE IF NOT EXISTS faculty (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      faculty_id TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      photo TEXT,
      email TEXT UNIQUE NOT NULL,
      phone TEXT,
      department TEXT NOT NULL,
      courses_assigned_count INTEGER DEFAULT 0,
      students_count INTEGER DEFAULT 0,
      datasets_uploaded_count INTEGER DEFAULT 0,
      assignments_created_count INTEGER DEFAULT 0,
      last_login DATETIME,
      status TEXT DEFAULT 'Active'
    );

    -- Students Table
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_id TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      photo TEXT,
      email TEXT UNIQUE NOT NULL,
      phone TEXT,
      department TEXT NOT NULL,
      grade TEXT NOT NULL,
      courses_enrolled_count INTEGER DEFAULT 0,
      average_score REAL DEFAULT 0.0,
      completion_percentage REAL DEFAULT 0.0,
      streak_days INTEGER DEFAULT 0,
      current_rank INTEGER DEFAULT 0,
      status TEXT DEFAULT 'Active',
      last_login DATETIME
    );

    -- Student Detail Extensions
    CREATE TABLE IF NOT EXISTS student_details (
      student_id TEXT PRIMARY KEY,
      weak_topics TEXT,
      strong_topics TEXT,
      achievements TEXT,
      certificates_count INTEGER DEFAULT 0,
      FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE
    );

    -- Courses Table
    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      course_code TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      thumbnail TEXT,
      description TEXT,
      grade TEXT NOT NULL,
      difficulty TEXT NOT NULL,
      lessons_count INTEGER DEFAULT 0,
      exercises_count INTEGER DEFAULT 0,
      topics_count INTEGER DEFAULT 0,
      status TEXT DEFAULT 'Published',
      created_by TEXT,
      created_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      students_enrolled INTEGER DEFAULT 0,
      completion_rate REAL DEFAULT 0.0
    );

    -- Modules Table
    CREATE TABLE IF NOT EXISTS modules (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      course_id INTEGER,
      module_name TEXT NOT NULL,
      order_index INTEGER DEFAULT 1,
      FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
    );

    -- Lessons Table
    CREATE TABLE IF NOT EXISTS lessons (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      module_id INTEGER,
      lesson_title TEXT NOT NULL,
      duration_mins INTEGER DEFAULT 30,
      FOREIGN KEY (module_id) REFERENCES modules(id) ON DELETE CASCADE
    );

    -- Topics Table
    CREATE TABLE IF NOT EXISTS topics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      course_id INTEGER,
      name TEXT NOT NULL,
      category TEXT,
      mastery_level REAL DEFAULT 0.0,
      FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
    );

    -- Datasets Table
    CREATE TABLE IF NOT EXISTS datasets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      dataset_name TEXT NOT NULL,
      uploaded_by TEXT NOT NULL,
      course_name TEXT NOT NULL,
      topic TEXT NOT NULL,
      subtopic TEXT NOT NULL,
      questions_count INTEGER DEFAULT 0,
      upload_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      status TEXT DEFAULT 'Validated'
    );

    -- Questions Table
    CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      dataset_id INTEGER,
      question_text TEXT NOT NULL,
      question_type TEXT DEFAULT 'Multiple Choice',
      difficulty TEXT DEFAULT 'Intermediate',
      topic TEXT NOT NULL,
      option_a TEXT,
      option_b TEXT,
      option_c TEXT,
      option_d TEXT,
      correct_option TEXT,
      points INTEGER DEFAULT 10,
      FOREIGN KEY (dataset_id) REFERENCES datasets(id) ON DELETE CASCADE
    );

    -- Assessments Table
    CREATE TABLE IF NOT EXISTS assessments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      assessment_type TEXT NOT NULL,
      course_name TEXT NOT NULL,
      total_questions INTEGER DEFAULT 10,
      duration_mins INTEGER DEFAULT 45,
      total_submissions INTEGER DEFAULT 0,
      average_score REAL DEFAULT 0.0,
      late_submissions INTEGER DEFAULT 0,
      status TEXT DEFAULT 'Active',
      auto_grading_enabled INTEGER DEFAULT 1,
      due_date DATETIME
    );

    -- Leaderboard Table
    CREATE TABLE IF NOT EXISTS leaderboard (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,
      entity_name TEXT NOT NULL,
      entity_type TEXT NOT NULL,
      rank INTEGER NOT NULL,
      xp INTEGER DEFAULT 0,
      average_score REAL DEFAULT 0.0,
      completion_rate REAL DEFAULT 0.0,
      accuracy_rate REAL DEFAULT 0.0,
      streak INTEGER DEFAULT 0
    );

    -- Analytics Time Series Table
    CREATE TABLE IF NOT EXISTS analytics (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      metric_date DATE NOT NULL,
      dau INTEGER DEFAULT 0,
      wau INTEGER DEFAULT 0,
      mau INTEGER DEFAULT 0,
      avg_score REAL DEFAULT 0.0,
      total_completions INTEGER DEFAULT 0,
      active_courses INTEGER DEFAULT 0
    );

    -- Reports Table
    CREATE TABLE IF NOT EXISTS reports (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      report_title TEXT NOT NULL,
      report_type TEXT NOT NULL,
      generated_by TEXT NOT NULL,
      file_format TEXT NOT NULL,
      records_count INTEGER DEFAULT 0,
      generated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    -- Audit Logs Table
    CREATE TABLE IF NOT EXISTS audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_name TEXT NOT NULL,
      user_role TEXT NOT NULL,
      action TEXT NOT NULL,
      category TEXT NOT NULL,
      ip_address TEXT DEFAULT '127.0.0.1',
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      details TEXT
    );

    -- Roles Table
    CREATE TABLE IF NOT EXISTS roles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      role_name TEXT UNIQUE NOT NULL,
      description TEXT,
      user_count INTEGER DEFAULT 0
    );

    -- Permissions Table
    CREATE TABLE IF NOT EXISTS permissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      role_name TEXT NOT NULL,
      module_name TEXT NOT NULL,
      can_create INTEGER DEFAULT 1,
      can_read INTEGER DEFAULT 1,
      can_update INTEGER DEFAULT 1,
      can_delete INTEGER DEFAULT 1
    );

    -- Feedback Table
    CREATE TABLE IF NOT EXISTS feedback (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_name TEXT NOT NULL,
      role TEXT NOT NULL,
      category TEXT NOT NULL,
      message TEXT NOT NULL,
      rating INTEGER DEFAULT 5,
      date DATETIME DEFAULT CURRENT_TIMESTAMP,
      status TEXT DEFAULT 'Open'
    );

    -- Announcements Table
    CREATE TABLE IF NOT EXISTS announcements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      message TEXT NOT NULL,
      target_audience TEXT DEFAULT 'All Users',
      priority TEXT DEFAULT 'Normal',
      created_by TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      status TEXT DEFAULT 'Active'
    );

    -- System Settings Table
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);
}

initDatabase();

export default db;
