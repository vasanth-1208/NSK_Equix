import db from './db.js';

export function seedDatabase() {
  console.log('Seeding EquiX Database...');

  const adminCount = db.prepare('SELECT count(*) as count FROM admins').get();
  if (adminCount.count > 0) {
    console.log('Database already populated with initial records.');
    return;
  }

  // 1. Admins
  const insertAdmin = db.prepare(`
    INSERT INTO admins (name, email, role, avatar, last_login)
    VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)
  `);
  insertAdmin.run('Alex Mercer', 'alex.mercer@equix.edu', 'Super Admin', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80');
  insertAdmin.run('Elena Rostova', 'elena.rostova@equix.edu', 'Admin', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80');

  // 2. Faculty
  const insertFaculty = db.prepare(`
    INSERT INTO faculty (faculty_id, name, photo, email, phone, department, courses_assigned_count, students_count, datasets_uploaded_count, assignments_created_count, last_login, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const facultyData = [
    ['FAC-1001', 'Dr. Robert Langlands', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', 'robert.langlands@equix.edu', '+1 (555) 234-5678', 'Pure Mathematics', 4, 380, 12, 18, '2026-07-31 09:30:00', 'Active'],
    ['FAC-1002', 'Prof. Maryam Mirzakhani', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80', 'maryam.m@equix.edu', '+1 (555) 876-5432', 'Geometry & Topology', 3, 290, 8, 14, '2026-07-31 11:15:00', 'Active'],
    ['FAC-1003', 'Dr. Terence Tao', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80', 'terence.tao@equix.edu', '+1 (555) 345-6789', 'Applied Mathematics', 5, 450, 15, 22, '2026-07-30 16:45:00', 'Active'],
    ['FAC-1004', 'Prof. Andrew Wiles', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80', 'andrew.wiles@equix.edu', '+1 (555) 456-7890', 'Number Theory', 2, 180, 6, 10, '2026-07-29 14:20:00', 'Active'],
    ['FAC-1005', 'Dr. Katherine Johnson', 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80', 'katherine.j@equix.edu', '+1 (555) 567-8901', 'Computational Math', 4, 320, 10, 16, '2026-07-31 08:10:00', 'Active'],
    ['FAC-1006', 'Dr. Srinivasa Ramanujan', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80', 'ramanujan@equix.edu', '+1 (555) 678-9012', 'Analysis & Series', 3, 210, 7, 12, '2026-07-28 10:00:00', 'Active'],
    ['FAC-1007', 'Prof. Emmy Noether', 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80', 'emmy.noether@equix.edu', '+1 (555) 789-0123', 'Abstract Algebra', 3, 260, 9, 11, '2026-07-27 15:30:00', 'Active'],
    ['FAC-1008', 'Dr. Alan Turing', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80', 'alan.turing@equix.edu', '+1 (555) 890-1234', 'Discrete Mathematics', 4, 390, 11, 19, '2026-07-31 10:50:00', 'Active']
  ];

  for (const f of facultyData) {
    insertFaculty.run(...f);
  }

  // 3. Students
  const insertStudent = db.prepare(`
    INSERT INTO students (student_id, name, photo, email, phone, department, grade, courses_enrolled_count, average_score, completion_percentage, streak_days, current_rank, status, last_login)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertStudentDetail = db.prepare(`
    INSERT INTO student_details (student_id, weak_topics, strong_topics, achievements, certificates_count)
    VALUES (?, ?, ?, ?, ?)
  `);

  const studentsData = [
    ['STU-2001', 'Sophia Chen', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', 'sophia.chen@student.equix.edu', '+1 (555) 111-2233', 'Mathematics & CS', 'Grade 12', 5, 96.8, 94.5, 28, 1, 'Active', '2026-07-31 16:30:00', 'Vector Calculus, Topology', 'Linear Algebra, Differential Equations', 'Math Olympiad Gold, Master of Calculus', 4],
    ['STU-2002', 'Marcus Vance', 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80', 'marcus.vance@student.equix.edu', '+1 (555) 222-3344', 'Applied Mathematics', 'Grade 11', 4, 94.2, 88.0, 19, 2, 'Active', '2026-07-31 15:45:00', 'Complex Analysis', 'Probability Theory, Discrete Math', 'Analytics Prodigy', 3],
    ['STU-2003', 'Aisha Patel', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80', 'aisha.patel@student.equix.edu', '+1 (555) 333-4455', 'Pure Mathematics', 'Grade 12', 6, 92.5, 91.2, 22, 3, 'Active', '2026-07-31 14:20:00', 'Abstract Algebra', 'Real Analysis, Number Theory', 'Number Theory Scholar', 3],
    ['STU-2004', 'Liam Gallagher', 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80', 'liam.g@student.equix.edu', '+1 (555) 444-5566', 'Physics & Math', 'Grade 11', 4, 89.4, 82.5, 14, 4, 'Active', '2026-07-30 18:10:00', 'Non-Euclidean Geometry', 'Fourier Transforms, Kinematics Math', 'Physics Math Champ', 2],
    ['STU-2005', 'Emma Watson', 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80', 'emma.watson@student.equix.edu', '+1 (555) 555-6677', 'Mathematics & CS', 'Grade 10', 3, 88.0, 79.5, 11, 5, 'Active', '2026-07-31 12:00:00', 'Eigenvalues', 'Polynomial Equations, Graph Theory', 'Rising Star 2026', 2],
    ['STU-2006', 'Lucas Rodriguez', 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80', 'lucas.r@student.equix.edu', '+1 (555) 666-7788', 'Statistics & Data Science', 'Grade 12', 5, 86.5, 84.0, 8, 6, 'Active', '2026-07-29 11:30:00', 'Stochastic Processes', 'Bayesian Inference, Linear Models', 'Data Wizard', 2],
    ['STU-2007', 'Zoe Kravitz', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', 'zoe.k@student.equix.edu', '+1 (555) 777-8899', 'Applied Mathematics', 'Grade 10', 3, 85.0, 75.0, 6, 7, 'Active', '2026-07-28 17:00:00', 'Partial Derivatives', 'Integral Calculus, Trigonometry', 'Consistent Learner', 1],
    ['STU-2008', 'Ethan Hunt', 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80', 'ethan.hunt@student.equix.edu', '+1 (555) 888-9900', 'Computational Math', 'Grade 11', 4, 82.3, 71.8, 5, 8, 'Active', '2026-07-31 09:15:00', 'Numerical Optimization', 'Matrix Decompositions, Algorithms', 'Algorithm Runner', 1],
    ['STU-2009', 'Chloe Bennett', 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=150&auto=format&fit=crop&q=80', 'chloe.b@student.equix.edu', '+1 (555) 999-0011', 'Pure Mathematics', 'Grade 10', 3, 78.5, 68.0, 3, 9, 'Inactive', '2026-07-20 14:00:00', 'Combinatorics', 'Euclidean Geometry', 'Math Explorer', 1],
    ['STU-2010', 'Daniel Kim', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80', 'daniel.kim@student.equix.edu', '+1 (555) 000-1122', 'Mathematics & CS', 'Grade 12', 4, 91.0, 89.5, 17, 10, 'Active', '2026-07-31 13:50:00', 'Cryptography', 'Number Theory, Logic', 'Logic Master', 3]
  ];

  for (const s of studentsData) {
    insertStudent.run(s[0], s[1], s[2], s[3], s[4], s[5], s[6], s[7], s[8], s[9], s[10], s[11], s[12], s[13]);
    insertStudentDetail.run(s[0], s[14], s[15], s[16], s[17]);
  }

  // 4. Courses
  const insertCourse = db.prepare(`
    INSERT INTO courses (course_code, name, thumbnail, description, grade, difficulty, lessons_count, exercises_count, topics_count, status, created_by, created_date, students_enrolled, completion_rate)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const coursesData = [
    ['MATH-101', 'Advanced Calculus & Real Analysis', 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&auto=format&fit=crop&q=80', 'Rigorous study of limits, continuity, differentiation, integration, and infinite sequences.', 'Grade 12', 'Advanced', 42, 120, 8, 'Published', 'Dr. Terence Tao', '2026-01-15', 380, 84.5],
    ['MATH-102', 'Linear Algebra & Vector Spaces', 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=400&auto=format&fit=crop&q=80', 'Vectors, matrices, linear transformations, eigenvalues, eigenvectors, and inner product spaces.', 'Grade 11', 'Intermediate', 36, 95, 6, 'Published', 'Dr. Robert Langlands', '2026-02-01', 450, 89.2],
    ['MATH-103', 'Multivariable & Vector Calculus', 'https://images.unsplash.com/photo-1596495578065-6e0763fa1178?w=400&auto=format&fit=crop&q=80', 'Partial derivatives, multiple integrals, line integrals, Stokes theorem, and divergence theorem.', 'Grade 12', 'Advanced', 40, 110, 7, 'Published', 'Prof. Maryam Mirzakhani', '2026-02-10', 290, 78.4],
    ['MATH-104', 'Discrete Mathematics & Graph Theory', 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&auto=format&fit=crop&q=80', 'Logic, set theory, combinatorics, graph theory, proof techniques, and recurrence relations.', 'Grade 10', 'Intermediate', 30, 80, 6, 'Published', 'Dr. Alan Turing', '2026-03-05', 390, 91.0],
    ['MATH-105', 'Differential Equations & Dynamical Systems', 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&auto=format&fit=crop&q=80', 'First-order and higher-order ODEs, Laplace transforms, Fourier series, and chaotic dynamics.', 'Grade 12', 'Olympiad', 48, 140, 9, 'Published', 'Dr. Terence Tao', '2026-03-20', 210, 72.8],
    ['MATH-106', 'Probability Theory & Mathematical Statistics', 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&auto=format&fit=crop&q=80', 'Random variables, distributions, central limit theorem, hypothesis testing, and Bayesian analysis.', 'Grade 11', 'Intermediate', 34, 90, 6, 'Published', 'Dr. Katherine Johnson', '2026-04-02', 320, 86.3],
    ['MATH-107', 'Number Theory & Cryptography', 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&auto=format&fit=crop&q=80', 'Primes, congruences, Fermat Little Theorem, RSA encryption, and elliptic curve cryptography.', 'Grade 12', 'Olympiad', 38, 105, 7, 'Published', 'Prof. Andrew Wiles', '2026-04-18', 180, 81.0],
    ['MATH-108', 'Abstract Algebra & Field Theory', 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?w=400&auto=format&fit=crop&q=80', 'Groups, rings, fields, homomorphisms, polynomial rings, and Galois theory foundations.', 'Grade 12', 'Olympiad', 44, 130, 8, 'Published', 'Prof. Emmy Noether', '2026-05-01', 260, 76.5]
  ];

  for (const c of coursesData) {
    insertCourse.run(...c);
  }

  // 5. Datasets
  const insertDataset = db.prepare(`
    INSERT INTO datasets (dataset_name, uploaded_by, course_name, topic, subtopic, questions_count, upload_date, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const datasetsData = [
    ['Linear Algebra - Matrix Transformations v2', 'Dr. Robert Langlands', 'Linear Algebra & Vector Spaces', 'Matrix Transformations', 'Eigenvalues & Diagonalization', 45, '2026-07-25 14:00:00', 'Validated'],
    ['Calculus - Integration Techniques & Series', 'Dr. Terence Tao', 'Advanced Calculus & Real Analysis', 'Integration', 'Taylor Series Expansion', 60, '2026-07-28 10:30:00', 'Validated'],
    ['Discrete Math - Graph Algorithms & Proofs', 'Dr. Alan Turing', 'Discrete Mathematics & Graph Theory', 'Graph Theory', 'Eulerean & Hamiltonian Paths', 35, '2026-07-20 16:15:00', 'Validated'],
    ['Probability - Bayesian Inference & Distributions', 'Dr. Katherine Johnson', 'Probability Theory & Mathematical Statistics', 'Probability Distributions', 'Bayesian Estimation', 40, '2026-07-29 09:45:00', 'Validated'],
    ['DiffEq - Partial Differential Equations Pool', 'Dr. Terence Tao', 'Differential Equations & Dynamical Systems', 'PDEs', 'Heat & Wave Equations', 50, '2026-07-30 11:20:00', 'Validated'],
    ['Number Theory - Modular Arithmetic & Primes', 'Prof. Andrew Wiles', 'Number Theory & Cryptography', 'Modular Arithmetic', 'RSA Key Generation', 30, '2026-07-15 13:00:00', 'Validated']
  ];

  for (const d of datasetsData) {
    insertDataset.run(...d);
  }

  // 6. Questions Sample
  const insertQuestion = db.prepare(`
    INSERT INTO questions (dataset_id, question_text, question_type, difficulty, topic, option_a, option_b, option_c, option_d, correct_option, points)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const sampleQuestions = [
    [1, 'What is the characteristic polynomial of a 2x2 identity matrix I?', 'Multiple Choice', 'Intermediate', 'Eigenvalues', 'λ² - 2λ + 1', 'λ² - 1', 'λ² + λ + 1', 'λ - 1', 'A', 10],
    [1, 'If A is an n x n invertible matrix, what is det(A⁻¹)?', 'Multiple Choice', 'Intermediate', 'Determinants', 'det(A)', '1 / det(A)', '-det(A)', '0', 'B', 10],
    [2, 'What is the limit of sin(x)/x as x approaches 0?', 'Multiple Choice', 'Beginner', 'Limits', '0', '1', 'Infinity', 'Undefined', 'B', 10],
    [2, 'Which test guarantees convergence of ∑ 1/n²?', 'Multiple Choice', 'Intermediate', 'Infinite Series', 'Ratio Test', 'p-Series Test', 'Divergence Test', 'Root Test', 'B', 10],
    [3, 'In a simple connected planar graph with V vertices and E edges, what is V - E + F?', 'Multiple Choice', 'Intermediate', 'Euler Formula', '0', '1', '2', '4', 'C', 10]
  ];

  for (const q of sampleQuestions) {
    insertQuestion.run(...q);
  }

  // 7. Assessments
  const insertAssessment = db.prepare(`
    INSERT INTO assessments (title, assessment_type, course_name, total_questions, duration_mins, total_submissions, average_score, late_submissions, status, auto_grading_enabled, due_date)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const assessmentsData = [
    ['Midterm Exam: Linear Algebra & Matrix Analysis', 'Exam', 'Linear Algebra & Vector Spaces', 25, 90, 430, 86.4, 4, 'Active', 1, '2026-08-05 23:59:00'],
    ['Quiz 4: Taylor Series & Convergence Tests', 'Quiz', 'Advanced Calculus & Real Analysis', 10, 30, 375, 91.2, 2, 'Active', 1, '2026-08-02 23:59:00'],
    ['Assignment 3: Graph Coloring & Trees', 'Assignment', 'Discrete Mathematics & Graph Theory', 15, 60, 382, 88.5, 7, 'Active', 1, '2026-08-03 23:59:00'],
    ['Final Assessment: Differential Equations', 'Exam', 'Differential Equations & Dynamical Systems', 30, 120, 198, 79.8, 1, 'Active', 1, '2026-08-10 23:59:00'],
    ['Quiz 2: Bayesian Networks & Probability', 'Quiz', 'Probability Theory & Mathematical Statistics', 12, 35, 310, 84.0, 5, 'Active', 1, '2026-08-01 23:59:00']
  ];

  for (const a of assessmentsData) {
    insertAssessment.run(...a);
  }

  // 8. Leaderboard
  const insertLeaderboard = db.prepare(`
    INSERT INTO leaderboard (category, entity_name, entity_type, rank, xp, average_score, completion_rate, accuracy_rate, streak)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const leaderboardData = [
    ['Student', 'Sophia Chen', 'Grade 12', 1, 14850, 96.8, 94.5, 98.2, 28],
    ['Student', 'Marcus Vance', 'Grade 11', 2, 13400, 94.2, 88.0, 95.1, 19],
    ['Student', 'Aisha Patel', 'Grade 12', 3, 12950, 92.5, 91.2, 94.0, 22],
    ['Student', 'Liam Gallagher', 'Grade 11', 4, 11800, 89.4, 82.5, 91.6, 14],
    ['Student', 'Emma Watson', 'Grade 10', 5, 10900, 88.0, 79.5, 89.4, 11],
    
    ['Faculty', 'Dr. Terence Tao', 'Applied Math', 1, 38500, 94.6, 92.0, 97.5, 45],
    ['Faculty', 'Dr. Robert Langlands', 'Pure Math', 2, 34200, 91.8, 89.5, 95.0, 38],
    ['Faculty', 'Prof. Maryam Mirzakhani', 'Geometry', 3, 31800, 90.2, 86.4, 93.8, 30],

    ['Department', 'Pure Mathematics', 'Academic Dept', 1, 98500, 93.4, 90.2, 96.0, 50],
    ['Department', 'Applied Mathematics', 'Academic Dept', 2, 91200, 91.0, 87.8, 94.2, 42],
    ['Department', 'Discrete Mathematics', 'Academic Dept', 3, 84500, 89.5, 85.0, 92.5, 36]
  ];

  for (const l of leaderboardData) {
    insertLeaderboard.run(...l);
  }

  // 9. Analytics Time Series
  const insertAnalytics = db.prepare(`
    INSERT INTO analytics (metric_date, dau, wau, mau, avg_score, total_completions, active_courses)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const startDate = new Date('2026-07-01');
  for (let i = 0; i < 31; i++) {
    const d = new Date(startDate);
    d.setDate(d.getDate() + i);
    const dateStr = d.toISOString().split('T')[0];
    const dau = 1200 + Math.floor(Math.sin(i) * 300) + Math.floor(Math.random() * 100);
    const wau = 3800 + Math.floor(i * 45);
    const mau = 14200 + Math.floor(i * 120);
    const avgScore = +(84 + Math.sin(i / 2) * 4 + Math.random() * 2).toFixed(1);
    const completions = 40 + Math.floor(Math.random() * 25);
    insertAnalytics.run(dateStr, dau, wau, mau, avgScore, completions, 8);
  }

  // 10. Audit Logs
  const insertAudit = db.prepare(`
    INSERT INTO audit_logs (user_name, user_role, action, category, ip_address, timestamp, details)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const auditEntries = [
    ['Alex Mercer', 'Super Admin', 'System Settings Updated', 'System', '192.168.1.100', '2026-07-31 16:45:00', 'Updated platform security policies and session timeouts'],
    ['Dr. Robert Langlands', 'Faculty', 'Dataset Uploaded', 'Dataset', '10.0.4.12', '2026-07-31 14:30:00', 'Uploaded dataset Linear Algebra - Matrix Transformations v2 (45 questions)'],
    ['Elena Rostova', 'Admin', 'Faculty Role Created', 'User Management', '192.168.1.105', '2026-07-31 13:10:00', 'Assigned course MATH-103 to Prof. Maryam Mirzakhani'],
    ['Sophia Chen', 'Student', 'Assessment Submitted', 'Assessment', '172.16.2.45', '2026-07-31 12:15:00', 'Completed Midterm Exam: Linear Algebra with score 98%'],
    ['Alex Mercer', 'Super Admin', 'Backup Created', 'Database', '192.168.1.100', '2026-07-31 09:00:00', 'Created automated full database backup equix_backup_20260731.sql'],
    ['Dr. Terence Tao', 'Faculty', 'Course Published', 'Course', '10.0.4.18', '2026-07-30 17:20:00', 'Published course Differential Equations & Dynamical Systems'],
    ['Elena Rostova', 'Admin', 'Report Exported', 'Reports', '192.168.1.105', '2026-07-30 15:00:00', 'Generated and downloaded Monthly Analytics PDF Report']
  ];

  for (const a of auditEntries) {
    insertAudit.run(...a);
  }

  // 11. Roles & Permissions
  const insertRole = db.prepare('INSERT INTO roles (role_name, description, user_count) VALUES (?, ?, ?)');
  insertRole.run('Super Admin', 'Full system control, database access, and global settings', 2);
  insertRole.run('Admin', 'User management, course administration, and reports generation', 5);
  insertRole.run('Faculty', 'Course authoring, dataset uploading, auto-grading, and student review', 48);
  insertRole.run('Student', 'Course enrollment, quiz submissions, leaderboard view', 1250);

  const insertPerm = db.prepare('INSERT INTO permissions (role_name, module_name, can_create, can_read, can_update, can_delete) VALUES (?, ?, ?, ?, ?, ?)');
  const modules = ['Students', 'Faculty', 'Courses', 'Datasets', 'Assessments', 'Analytics', 'Reports', 'Settings', 'Database'];

  for (const m of modules) {
    insertPerm.run('Super Admin', m, 1, 1, 1, 1);
    insertPerm.run('Admin', m, 1, 1, 1, m === 'Settings' || m === 'Database' ? 0 : 1);
    insertPerm.run('Faculty', m, m === 'Courses' || m === 'Datasets' || m === 'Assessments' ? 1 : 0, 1, m === 'Courses' ? 1 : 0, 0);
    insertPerm.run('Student', m, 0, m === 'Courses' || m === 'Assessments' || m === 'Analytics' ? 1 : 0, 0, 0);
  }

  // 12. Feedback & Announcements
  const insertFeedback = db.prepare(`
    INSERT INTO feedback (user_name, role, category, message, rating, date, status)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  insertFeedback.run('Sophia Chen', 'Student', 'UI/UX Improvement', 'The LaTeX equation rendering in Calculus practice sets is incredibly clear! Would love dark mode for late night studying.', 5, '2026-07-30 18:20:00', 'Reviewed');
  insertFeedback.run('Dr. Robert Langlands', 'Faculty', 'Dataset Importer', 'The CSV auto-validation saved me hours of manual question formatting. Highly impressed with auto-grading.', 5, '2026-07-29 11:10:00', 'Resolved');

  const insertAnnouncement = db.prepare(`
    INSERT INTO announcements (title, message, target_audience, priority, created_by, created_at, status)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  insertAnnouncement.run('EquiX v4.2 Mathematics Engine Live!', 'We have upgraded the symbolical algebra step-by-step resolution engine for all Calculus & Differential Equations courses.', 'All Users', 'High', 'Alex Mercer', '2026-07-31 08:00:00', 'Active');

  // 13. Settings
  const insertSetting = db.prepare('INSERT INTO settings (key, value) VALUES (?, ?)');
  insertSetting.run('platform_name', 'EquiX');
  insertSetting.run('tagline', 'AI-Powered Mathematics Learning & Assessment Platform');
  insertSetting.run('theme', 'White Mode (#2563EB)');
  insertSetting.run('academic_year', '2026-2027');
  insertSetting.run('maintenance_mode', 'false');

  console.log('EquiX Database successfully seeded!');
}

seedDatabase();
