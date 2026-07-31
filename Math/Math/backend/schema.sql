-- EquiX Mathematics Learning & Assessment Platform
-- Production PostgreSQL Database Schema (24 Normalized Tables)

CREATE TYPE difficulty_level AS ENUM ('Beginner', 'Intermediate', 'Advanced');
CREATE TYPE course_status AS ENUM ('Draft', 'Published', 'Archived');
CREATE TYPE question_type AS ENUM (
    'MCQ', 'Multiple Select', 'Fill in Blank', 'Integer', 'True False',
    'Match the Following', 'Graph Question', 'Equation Input',
    'Geometry Construction', 'Short Answer', 'Descriptive'
);
CREATE TYPE bloom_level AS ENUM (
    'Remembering', 'Understanding', 'Applying',
    'Analyzing', 'Evaluating', 'Creating'
);

-- 1. Faculty Table
CREATE TABLE faculty (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    department VARCHAR(100) DEFAULT 'Mathematics',
    profile_picture_url TEXT,
    role VARCHAR(50) DEFAULT 'Faculty',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Students Table
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    roll_number VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    department VARCHAR(100) DEFAULT 'Mathematics',
    grade INTEGER CHECK (grade BETWEEN 6 AND 12),
    section VARCHAR(10) DEFAULT 'A',
    profile_picture_url TEXT,
    learning_streak_days INTEGER DEFAULT 0,
    xp_points INTEGER DEFAULT 0,
    last_login TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Grades & Sections Metadata
CREATE TABLE grades (
    id SERIAL PRIMARY KEY,
    grade_number INTEGER UNIQUE NOT NULL,
    description TEXT
);

-- 4. Courses Table
CREATE TABLE courses (
    id SERIAL PRIMARY KEY,
    faculty_id INTEGER REFERENCES faculty(id) ON DELETE SET NULL,
    name VARCHAR(255) NOT NULL,
    thumbnail_url TEXT,
    description TEXT,
    category VARCHAR(100) DEFAULT 'General Mathematics',
    difficulty difficulty_level DEFAULT 'Intermediate',
    grade INTEGER CHECK (grade BETWEEN 6 AND 12),
    estimated_duration VARCHAR(50),
    lesson_count INTEGER DEFAULT 0,
    exercise_count INTEGER DEFAULT 0,
    quiz_count INTEGER DEFAULT 0,
    status course_status DEFAULT 'Draft',
    tags TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. Course Modules
CREATE TABLE course_modules (
    id SERIAL PRIMARY KEY,
    course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    order_index INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 6. Lessons Table
CREATE TABLE lessons (
    id SERIAL PRIMARY KEY,
    module_id INTEGER REFERENCES course_modules(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    duration_minutes INTEGER DEFAULT 30,
    order_index INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 7. Topics Table
CREATE TABLE topics (
    id SERIAL PRIMARY KEY,
    lesson_id INTEGER REFERENCES lessons(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    order_index INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 8. Subtopics Table
CREATE TABLE subtopics (
    id SERIAL PRIMARY KEY,
    topic_id INTEGER REFERENCES topics(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    order_index INTEGER NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 9. Question Bank Table
CREATE TABLE question_bank (
    id SERIAL PRIMARY KEY,
    question_custom_id VARCHAR(100) UNIQUE NOT NULL,
    topic_id INTEGER REFERENCES topics(id) ON DELETE CASCADE,
    subtopic_id INTEGER REFERENCES subtopics(id) ON DELETE SET NULL,
    difficulty difficulty_level NOT NULL,
    question_type question_type NOT NULL,
    question_text TEXT NOT NULL,
    explanation TEXT,
    marks NUMERIC(5,2) DEFAULT 1.0,
    recommended_time_seconds INTEGER DEFAULT 60,
    bloom_level bloom_level DEFAULT 'Applying',
    hints TEXT[],
    image_url TEXT,
    latex_code TEXT,
    geogebra_id VARCHAR(100),
    tags TEXT[],
    created_by_faculty_id INTEGER REFERENCES faculty(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 10. Question Options (for MCQ & Multiple Select)
CREATE TABLE question_options (
    id SERIAL PRIMARY KEY,
    question_id INTEGER REFERENCES question_bank(id) ON DELETE CASCADE,
    option_key CHAR(1) NOT NULL, -- 'A', 'B', 'C', 'D'
    option_text TEXT NOT NULL,
    is_correct BOOLEAN DEFAULT FALSE
);

-- 11. CSV Upload Logs
CREATE TABLE csv_upload_logs (
    id SERIAL PRIMARY KEY,
    faculty_id INTEGER REFERENCES faculty(id) ON DELETE SET NULL,
    file_name VARCHAR(255) NOT NULL,
    total_rows INTEGER NOT NULL,
    successful_rows INTEGER NOT NULL,
    failed_rows INTEGER NOT NULL,
    status VARCHAR(50) NOT NULL, -- 'Success', 'Failed', 'Partial'
    error_summary JSONB,
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 12. Student Course Enrollment (Many-to-Many)
CREATE TABLE student_course (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
    course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
    enrollment_date TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    completion_percentage NUMERIC(5,2) DEFAULT 0.0,
    status VARCHAR(50) DEFAULT 'Enrolled',
    UNIQUE(student_id, course_id)
);

-- 13. Student Overall Progress
CREATE TABLE student_progress (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
    course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
    lessons_completed INTEGER DEFAULT 0,
    exercises_completed INTEGER DEFAULT 0,
    quiz_average_score NUMERIC(5,2) DEFAULT 0.0,
    accuracy_rate NUMERIC(5,2) DEFAULT 0.0,
    total_time_spent_minutes INTEGER DEFAULT 0,
    mastery_level NUMERIC(5,2) DEFAULT 0.0,
    ai_confidence_score NUMERIC(5,2) DEFAULT 0.0,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 14. Student Lesson Progress
CREATE TABLE student_lesson_progress (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
    lesson_id INTEGER REFERENCES lessons(id) ON DELETE CASCADE,
    completed BOOLEAN DEFAULT FALSE,
    score NUMERIC(5,2),
    completed_at TIMESTAMP WITH TIME ZONE
);

-- 15. Student Topic Progress
CREATE TABLE student_topic_progress (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
    topic_id INTEGER REFERENCES topics(id) ON DELETE CASCADE,
    mastery_score NUMERIC(5,2) DEFAULT 0.0, -- 0 to 100
    questions_attempted INTEGER DEFAULT 0,
    questions_correct INTEGER DEFAULT 0,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 16. Assignments
CREATE TABLE assignments (
    id SERIAL PRIMARY KEY,
    course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    due_date TIMESTAMP WITH TIME ZONE NOT NULL,
    total_marks NUMERIC(5,2) DEFAULT 100.0,
    created_by INTEGER REFERENCES faculty(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 17. Submissions
CREATE TABLE submissions (
    id SERIAL PRIMARY KEY,
    assignment_id INTEGER REFERENCES assignments(id) ON DELETE CASCADE,
    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
    submitted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    obtained_marks NUMERIC(5,2),
    status VARCHAR(50) DEFAULT 'Pending Review', -- 'Submitted', 'Graded', 'Pending Review'
    feedback TEXT
);

-- 18. Leaderboard Table
CREATE TABLE leaderboard (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
    xp INTEGER DEFAULT 0,
    rank_overall INTEGER,
    rank_grade INTEGER,
    rank_weekly INTEGER,
    streak_days INTEGER DEFAULT 0,
    quiz_accuracy NUMERIC(5,2) DEFAULT 0.0,
    period_type VARCHAR(50) DEFAULT 'AllTime', -- 'Weekly', 'Monthly', 'AllTime'
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 19. Analytics Summary Table
CREATE TABLE analytics (
    id SERIAL PRIMARY KEY,
    course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
    grade INTEGER,
    average_score NUMERIC(5,2),
    pass_percentage NUMERIC(5,2),
    fail_percentage NUMERIC(5,2),
    std_deviation NUMERIC(5,2),
    median_score NUMERIC(5,2),
    highest_score NUMERIC(5,2),
    lowest_score NUMERIC(5,2),
    calculated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 20. Notifications Table
CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    faculty_id INTEGER REFERENCES faculty(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) NOT NULL, -- 'CSV_UPLOAD', 'STUDENT_ALERT', 'SUBMISSION', 'SYSTEM'
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 21. Activity Logs Table
CREATE TABLE activity_logs (
    id SERIAL PRIMARY KEY,
    user_id INTEGER,
    user_role VARCHAR(50),
    action VARCHAR(255) NOT NULL,
    details JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 22. Course Images Table
CREATE TABLE course_images (
    id SERIAL PRIMARY KEY,
    course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    compressed_size_kb INTEGER,
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 23. Badges Table
CREATE TABLE badges (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    icon_name VARCHAR(100) NOT NULL,
    description TEXT,
    criteria VARCHAR(255)
);

-- 24. Student Badges Junction
CREATE TABLE student_badges (
    id SERIAL PRIMARY KEY,
    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
    badge_id INTEGER REFERENCES badges(id) ON DELETE CASCADE,
    awarded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for maximum query optimization
CREATE INDEX idx_courses_faculty ON courses(faculty_id);
CREATE INDEX idx_questions_topic ON question_bank(topic_id);
CREATE INDEX idx_student_progress_student ON student_progress(student_id);
CREATE INDEX idx_submissions_assignment ON submissions(assignment_id);
CREATE INDEX idx_leaderboard_xp ON leaderboard(xp DESC);
