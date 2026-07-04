/**
 * seed.js — Run once after schema setup to create initial data
 * Usage: node src/config/seed.js
 */
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import dotenv from 'dotenv'

// Fix dotenv path resolution for ES modules on Windows
const __filename = fileURLToPath(import.meta.url)
const __dirname  = dirname(__filename)
dotenv.config({ path: join(__dirname, '..', '..', '.env') })

import bcrypt from 'bcryptjs'
import { query } from './database.js'

const ADMIN_EMAIL    = 'admin@scratchfromzero.in'
const ADMIN_PASSWORD = 'Admin@123'
const TRAINER_EMAIL  = 'trainer@scratchfromzero.in'

const COURSES = [
  { title: 'Java Full Stack Development', slug: 'java-full-stack',   category: 'Development', level: 'Beginner', duration: '6 Months',
    description: 'Master Java, Spring Boot, Hibernate, React and build enterprise-grade web applications from scratch. Includes live project work and placement support.' },
  { title: 'Python Development',          slug: 'python',            category: 'Development', level: 'Beginner', duration: '4 Months',
    description: 'Django, Flask, scripting, automation and real-world Python project development. Learn data manipulation and web APIs.' },
  { title: '.NET Development',            slug: 'dotnet',            category: 'Development', level: 'Beginner', duration: '5 Months',
    description: 'C#, ASP.NET Core MVC, Web API and enterprise software architecture. Build production-grade .NET applications.' },
  { title: 'Manual Testing',             slug: 'manual-testing',    category: 'Testing',     level: 'Beginner', duration: '2 Months',
    description: 'SDLC, STLC, test case writing, bug lifecycle, Jira and defect management. Master QA fundamentals.' },
  { title: 'Automation Testing',         slug: 'automation-testing', category: 'Testing',    level: 'Intermediate', duration: '3 Months',
    description: 'Selenium WebDriver, TestNG, Cucumber BDD, Maven, CI/CD pipeline integration. Become a QA Automation Engineer.' },
  { title: 'SQL & Database',             slug: 'sql-database',      category: 'Database',    level: 'Beginner', duration: '2 Months',
    description: 'PostgreSQL, MySQL, complex queries, stored procedures, indexing and database design principles.' },
  { title: 'Data Analytics',             slug: 'data-analytics',    category: 'Analytics',   level: 'Beginner', duration: '4 Months',
    description: 'Excel, SQL, Python for analytics, Power BI dashboards and data storytelling. Become a Data Analyst.' },
  { title: 'Interview Preparation & Communication', slug: 'interview-prep', category: 'Career', level: 'All Levels', duration: '6 Weeks',
    description: 'DSA, aptitude, communication skills, HR rounds, resume review and complete placement preparation program.' },
]

async function seed() {
  console.log('🌱 Starting seed...')
  console.log('📡 DATABASE_URL:', process.env.DATABASE_URL ? process.env.DATABASE_URL.replace(/:([^:@]+)@/, ':****@') : 'NOT FOUND ❌')

  if (!process.env.DATABASE_URL) {
    console.error('\n❌ DATABASE_URL is not set!')
    console.error('Make sure your backend/.env file exists and contains DATABASE_URL')
    process.exit(1)
  }

  // Admin user
  const adminExists = await query('SELECT id FROM users WHERE email=$1', [ADMIN_EMAIL])
  if (!adminExists.rows.length) {
    const hash = await bcrypt.hash(ADMIN_PASSWORD, 12)
    await query(
      "INSERT INTO users (name, email, password_hash, role) VALUES ('Admin', $1, $2, 'admin')",
      [ADMIN_EMAIL, hash]
    )
    console.log(`✅ Admin created: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`)
  } else {
    console.log('⏩ Admin already exists')
  }

  // Trainer user
  const trainerExists = await query('SELECT id FROM users WHERE email=$1', [TRAINER_EMAIL])
  if (!trainerExists.rows.length) {
    const hash = await bcrypt.hash('Trainer@123', 12)
    await query(
      "INSERT INTO users (name, email, password_hash, role) VALUES ('Demo Trainer', $1, $2, 'trainer')",
      [TRAINER_EMAIL, hash]
    )
    console.log(`✅ Trainer created: ${TRAINER_EMAIL} / Trainer@123`)
  } else {
    console.log('⏩ Trainer already exists')
  }

  const adminRes = await query("SELECT id FROM users WHERE email=$1", [ADMIN_EMAIL])
  const adminId  = adminRes.rows[0].id

  // Courses
  for (const course of COURSES) {
    const exists = await query('SELECT id FROM courses WHERE slug=$1', [course.slug])
    if (!exists.rows.length) {
      const res = await query(
        `INSERT INTO courses (title, slug, description, category, level, duration, trainer_id)
         VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id`,
        [course.title, course.slug, course.description, course.category, course.level, course.duration, adminId]
      )
      const courseId = res.rows[0].id
      const modRes = await query(
        'INSERT INTO course_modules (course_id, title, order_index) VALUES ($1,$2,0) RETURNING id',
        [courseId, 'Getting Started']
      )
      await query(
        `INSERT INTO lessons (module_id, title, type, order_index, is_free_preview)
         VALUES ($1,'Introduction & Setup','video',0,true)`,
        [modRes.rows[0].id]
      )
      console.log(`✅ Course created: ${course.title}`)
    } else {
      console.log(`⏩ Course exists: ${course.title}`)
    }
  }

  console.log('\n🎉 Seed complete!')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log(`Admin:   ${ADMIN_EMAIL}  /  ${ADMIN_PASSWORD}`)
  console.log(`Trainer: ${TRAINER_EMAIL}  /  Trainer@123`)
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('⚠️  Change passwords immediately after first login!')
  process.exit(0)
}

seed().catch(err => { console.error('Seed failed:', err.message); process.exit(1) })
