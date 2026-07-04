import bcrypt from 'bcryptjs'
import { query } from '../config/database.js'
import { sendWelcomeEmail } from '../services/emailService.js'

// GET /api/admin/stats
export const getDashboardStats = async (req, res, next) => {
  try {
    const [students, courses, inquiries, leads] = await Promise.all([
      query("SELECT COUNT(*) FROM users WHERE role = 'student'"),
      query("SELECT COUNT(*) FROM courses WHERE is_active = true"),
      query("SELECT COUNT(*) FROM contact_inquiries WHERE status = 'new'"),
      query("SELECT COUNT(*) FROM client_leads WHERE status = 'new'"),
    ])

    res.json({
      stats: {
        totalStudents:    parseInt(students.rows[0].count),
        totalCourses:     parseInt(courses.rows[0].count),
        newInquiries:     parseInt(inquiries.rows[0].count),
        newLeads:         parseInt(leads.rows[0].count),
      }
    })
  } catch (err) {
    next(err)
  }
}

// GET /api/admin/students
export const getAllStudents = async (req, res, next) => {
  try {
    const result = await query(
      `SELECT u.id, u.name, u.email, u.phone, u.created_at, u.is_active,
        COUNT(e.id)::int AS enrolled_courses
       FROM users u
       LEFT JOIN enrollments e ON e.student_id = u.id
       WHERE u.role = 'student'
       GROUP BY u.id
       ORDER BY u.created_at DESC`
    )
    res.json({ students: result.rows })
  } catch (err) {
    next(err)
  }
}

// GET /api/admin/trainers
export const getAllTrainers = async (req, res, next) => {
  try {
    const result = await query(
      `SELECT u.id, u.name, u.email, u.is_active, u.created_at,
        COUNT(c.id)::int AS courses_assigned
       FROM users u
       LEFT JOIN courses c ON c.trainer_id = u.id
       WHERE u.role = 'trainer'
       GROUP BY u.id
       ORDER BY u.created_at DESC`
    )
    res.json({ trainers: result.rows })
  } catch (err) {
    next(err)
  }
}

// PATCH /api/admin/users/:id/toggle-active
export const toggleUserActive = async (req, res, next) => {
  try {
    const result = await query(
      'UPDATE users SET is_active = NOT is_active WHERE id = $1 RETURNING id, name, is_active',
      [req.params.id]
    )
    if (!result.rows.length) return res.status(404).json({ message: 'User not found' })
    res.json({ user: result.rows[0] })
  } catch (err) {
    next(err)
  }
}

// GET /api/admin/leads
export const getAllLeads = async (req, res, next) => {
  try {
    const result = await query('SELECT * FROM client_leads ORDER BY created_at DESC')
    res.json({ leads: result.rows })
  } catch (err) {
    next(err)
  }
}

// POST /api/admin/trainers — admin only. Previously there was no way to
// create a trainer account except direct DB access; the admin panel listed
// trainers but had no way to add one.
export const createTrainer = async (req, res, next) => {
  try {
    const { name, email, phone, password } = req.body
    const exists = await query('SELECT id FROM users WHERE email=$1', [email])
    if (exists.rows.length) return res.status(409).json({ message: 'An account with this email already exists' })
    const password_hash = await bcrypt.hash(password, 12)
    const result = await query(
      `INSERT INTO users (name, email, phone, password_hash, role)
       VALUES ($1,$2,$3,$4,'trainer') RETURNING id,name,email,phone,role,is_active,created_at`,
      [name.trim(), email.toLowerCase().trim(), phone || null, password_hash]
    )
    const trainer = result.rows[0]
    sendWelcomeEmail(trainer).catch(() => {})
    res.status(201).json({ trainer, courses_assigned: 0 })
  } catch (err) { next(err) }
}

// PATCH /api/admin/leads/:id/status
export const updateLeadStatus = async (req, res, next) => {
  try {
    const { status } = req.body
    const result = await query(
      'UPDATE client_leads SET status = $1 WHERE id = $2 RETURNING *',
      [status, req.params.id]
    )
    if (!result.rows.length) return res.status(404).json({ message: 'Lead not found' })
    res.json({ lead: result.rows[0] })
  } catch (err) {
    next(err)
  }
}
