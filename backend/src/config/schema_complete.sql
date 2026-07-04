-- ================================================================
-- Scratch From Zero — Database Schema
-- Run this in Supabase SQL Editor (once)
-- ================================================================

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ─── USERS ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(150) UNIQUE NOT NULL,
  phone         VARCHAR(15),
  password_hash VARCHAR(255) NOT NULL,
  role          VARCHAR(20) NOT NULL DEFAULT 'student' CHECK (role IN ('student','trainer','admin')),
  avatar_url    TEXT,
  is_active     BOOLEAN DEFAULT TRUE,
  reset_token   VARCHAR(255),
  reset_expires TIMESTAMPTZ,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ─── COURSES ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS courses (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title         VARCHAR(200) NOT NULL,
  slug          VARCHAR(200) UNIQUE NOT NULL,
  description   TEXT,
  duration      VARCHAR(50),
  level         VARCHAR(50) DEFAULT 'Beginner',
  category      VARCHAR(50),
  thumbnail_url TEXT,
  is_active     BOOLEAN DEFAULT TRUE,
  trainer_id    UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ─── COURSE MODULES ───────────────────────────────────────────
CREATE TABLE IF NOT EXISTS course_modules (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id   UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title       VARCHAR(200) NOT NULL,
  description TEXT,
  order_index INT NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ─── LESSONS ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS lessons (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  module_id       UUID NOT NULL REFERENCES course_modules(id) ON DELETE CASCADE,
  title           VARCHAR(200) NOT NULL,
  type            VARCHAR(20) DEFAULT 'video' CHECK (type IN ('video','document','quiz','assignment')),
  content_url     TEXT,
  duration_mins   INT DEFAULT 0,
  order_index     INT NOT NULL DEFAULT 0,
  is_free_preview BOOLEAN DEFAULT FALSE,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- ─── ENROLLMENTS ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS enrollments (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id  UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id   UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  status      VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active','completed','paused','dropped')),
  enrolled_at TIMESTAMPTZ DEFAULT NOW(),
  completed_at TIMESTAMPTZ,
  UNIQUE(student_id, course_id)
);

-- ─── LESSON PROGRESS ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS lesson_progress (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id  UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id   UUID NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  completed   BOOLEAN DEFAULT FALSE,
  watch_time  INT DEFAULT 0,
  updated_at  TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, lesson_id)
);

-- ─── ASSIGNMENTS ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS assignments (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  course_id    UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  trainer_id   UUID REFERENCES users(id) ON DELETE SET NULL,
  title        VARCHAR(200) NOT NULL,
  description  TEXT,
  due_date     TIMESTAMPTZ,
  max_marks    INT DEFAULT 100,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ─── ASSIGNMENT SUBMISSIONS ────────────────────────────────────
CREATE TABLE IF NOT EXISTS assignment_submissions (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  assignment_id UUID NOT NULL REFERENCES assignments(id) ON DELETE CASCADE,
  student_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  file_url      TEXT,
  notes         TEXT,
  marks         INT,
  feedback      TEXT,
  status        VARCHAR(20) DEFAULT 'submitted' CHECK (status IN ('submitted','reviewed','returned')),
  submitted_at  TIMESTAMPTZ DEFAULT NOW(),
  reviewed_at   TIMESTAMPTZ,
  UNIQUE(assignment_id, student_id)
);

-- ─── CERTIFICATES ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS certificates (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id   UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id    UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  cert_number  VARCHAR(50) UNIQUE NOT NULL,
  issued_at    TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, course_id)
);

-- ─── MOCK INTERVIEWS ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS mock_interviews (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id   UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  trainer_id   UUID REFERENCES users(id) ON DELETE SET NULL,
  scheduled_at TIMESTAMPTZ NOT NULL,
  type         VARCHAR(50) DEFAULT 'technical',
  status       VARCHAR(20) DEFAULT 'scheduled' CHECK (status IN ('scheduled','completed','cancelled')),
  feedback     TEXT,
  score        INT,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ─── CONTACT INQUIRIES ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS contact_inquiries (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(150) NOT NULL,
  phone      VARCHAR(15),
  subject    VARCHAR(200),
  message    TEXT NOT NULL,
  status     VARCHAR(20) DEFAULT 'new' CHECK (status IN ('new','replied','closed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── CLIENT LEADS (Freelancing) ───────────────────────────────
CREATE TABLE IF NOT EXISTS client_leads (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name         VARCHAR(100) NOT NULL,
  company      VARCHAR(150),
  email        VARCHAR(150) NOT NULL,
  phone        VARCHAR(15),
  service_type VARCHAR(100),
  budget       VARCHAR(100),
  description  TEXT,
  status       VARCHAR(30) DEFAULT 'new' CHECK (status IN ('new','contacted','proposal_sent','won','lost')),
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ─── NOTIFICATIONS ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS notifications (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title      VARCHAR(200) NOT NULL,
  message    TEXT,
  type       VARCHAR(30) DEFAULT 'info',
  is_read    BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── INDEXES ──────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_users_email       ON users(email);
CREATE INDEX IF NOT EXISTS idx_enrollments_student ON enrollments(student_id);
CREATE INDEX IF NOT EXISTS idx_enrollments_course  ON enrollments(course_id);
CREATE INDEX IF NOT EXISTS idx_lesson_progress_student ON lesson_progress(student_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id, is_read);

-- ─── UPDATED_AT TRIGGER ───────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at   BEFORE UPDATE ON users   FOR EACH ROW EXECUTE PROCEDURE update_updated_at();
CREATE TRIGGER update_courses_updated_at BEFORE UPDATE ON courses FOR EACH ROW EXECUTE PROCEDURE update_updated_at();
-- ================================================================
-- schema_v2.sql — Add to existing schema (run after schema.sql)
-- ================================================================

-- ─── RESUME DATA ──────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS resumes (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE UNIQUE,
  personal      JSONB DEFAULT '{}',
  education     JSONB DEFAULT '[]',
  experience    JSONB DEFAULT '[]',
  skills        JSONB DEFAULT '[]',
  projects      JSONB DEFAULT '[]',
  certifications JSONB DEFAULT '[]',
  summary       TEXT,
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ─── MOCK INTERVIEW QUESTIONS ─────────────────────────────────
CREATE TABLE IF NOT EXISTS interview_questions (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  category     VARCHAR(50) NOT NULL,
  difficulty   VARCHAR(20) DEFAULT 'medium' CHECK (difficulty IN ('easy','medium','hard')),
  question     TEXT NOT NULL,
  sample_answer TEXT,
  tips         TEXT,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ─── MOCK INTERVIEW SESSIONS ──────────────────────────────────
CREATE TABLE IF NOT EXISTS interview_sessions (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id   UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  trainer_id   UUID REFERENCES users(id) ON DELETE SET NULL,
  session_type VARCHAR(30) DEFAULT 'self' CHECK (session_type IN ('self','trainer','peer')),
  category     VARCHAR(50),
  status       VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending','scheduled','completed','cancelled')),
  scheduled_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  score        INT CHECK (score BETWEEN 0 AND 100),
  feedback     TEXT,
  recording_url TEXT,
  created_at   TIMESTAMPTZ DEFAULT NOW()
);

-- ─── STUDENT NOTES ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS student_notes (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id  UUID REFERENCES lessons(id) ON DELETE CASCADE,
  content    TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── ANNOUNCEMENTS ────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS announcements (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title       VARCHAR(200) NOT NULL,
  content     TEXT NOT NULL,
  target_role VARCHAR(20) DEFAULT 'all',
  created_by  UUID REFERENCES users(id) ON DELETE SET NULL,
  is_active   BOOLEAN DEFAULT TRUE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ─── SEED: Interview Questions ────────────────────────────────
INSERT INTO interview_questions (category, difficulty, question, sample_answer, tips) VALUES
('HR', 'easy', 'Tell me about yourself.', 'Start with your education, then your technical skills, then mention why you are excited about this role.', 'Keep it to 2-3 minutes. Be structured: Past → Present → Future.'),
('HR', 'easy', 'Why do you want to work here?', 'I admire the company''s focus on innovation and I believe my skills in Java development align well with your tech stack.', 'Research the company beforehand. Be specific.'),
('HR', 'medium', 'Where do you see yourself in 5 years?', 'I see myself as a senior developer leading a team and contributing to architectural decisions.', 'Show ambition but also commitment to the role.'),
('HR', 'medium', 'What are your strengths and weaknesses?', 'Strength: problem-solving. Weakness: I used to take on too many tasks, but I now use task management tools to prioritize.', 'For weakness, always show how you are improving it.'),
('Technical', 'easy', 'What is the difference between JDK, JRE and JVM?', 'JVM executes bytecode. JRE = JVM + libraries. JDK = JRE + development tools like javac.', 'Draw it out mentally as a nested structure.'),
('Technical', 'medium', 'Explain OOP principles.', 'Encapsulation, Inheritance, Polymorphism, Abstraction. Encapsulation hides data, Inheritance reuses code, Polymorphism allows method overriding/overloading, Abstraction hides implementation.', 'Always give a real-world analogy.'),
('Technical', 'hard', 'What is the difference between HashMap and ConcurrentHashMap?', 'HashMap is not thread-safe. ConcurrentHashMap allows concurrent reads and partial locking for writes, making it thread-safe.', 'Mention use cases — when would you choose each?'),
('DSA', 'easy', 'What is the time complexity of binary search?', 'O(log n) — it halves the search space each iteration.', 'Always mention best, average, worst case.'),
('DSA', 'medium', 'Explain the difference between BFS and DFS.', 'BFS uses a queue and explores level by level. DFS uses a stack (or recursion) and goes deep first.', 'Mention when to use which — BFS for shortest path, DFS for cycle detection.'),
('Communication', 'easy', 'How do you handle conflict in a team?', 'I listen to understand the other person''s perspective, then propose a solution that benefits the team goal.', 'Use the STAR method: Situation, Task, Action, Result.'),
('SQL', 'medium', 'What is the difference between INNER JOIN and LEFT JOIN?', 'INNER JOIN returns only matching rows. LEFT JOIN returns all rows from left table, NULLs for non-matching right rows.', 'Draw a Venn diagram mentally.'),
('Testing', 'easy', 'What is the difference between functional and non-functional testing?', 'Functional tests verify what the system does (features). Non-functional tests verify how it performs (speed, security, usability).', 'Give examples of each type.')
ON CONFLICT DO NOTHING;

-- ─── INDEXES ──────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_interview_sessions_student ON interview_sessions(student_id);
CREATE INDEX IF NOT EXISTS idx_resumes_student ON resumes(student_id);
CREATE INDEX IF NOT EXISTS idx_interview_questions_category ON interview_questions(category);
