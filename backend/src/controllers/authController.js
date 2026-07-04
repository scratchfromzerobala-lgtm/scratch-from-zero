import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import crypto from 'crypto'
import { query } from '../config/database.js'
import { sendWelcomeEmail, sendPasswordResetEmail } from '../services/emailService.js'

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' })

// POST /api/auth/register
export const register = async (req, res, next) => {
  try {
    const { name, email, phone, password } = req.body
    const exists = await query('SELECT id FROM users WHERE email=$1', [email])
    if (exists.rows.length) return res.status(409).json({ message: 'An account with this email already exists' })
    const password_hash = await bcrypt.hash(password, 12)
    const result = await query(
      `INSERT INTO users (name, email, phone, password_hash, role)
       VALUES ($1,$2,$3,$4,'student') RETURNING id,name,email,phone,role,created_at`,
      [name.trim(), email.toLowerCase().trim(), phone||null, password_hash]
    )
    const user = result.rows[0]
    const token = signToken(user.id)
    sendWelcomeEmail(user).catch(() => {})
    res.status(201).json({ token, user })
  } catch (err) { next(err) }
}

// POST /api/auth/login
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body
    const result = await query(
      'SELECT id,name,email,role,password_hash,is_active FROM users WHERE email=$1',
      [email.toLowerCase().trim()]
    )
    const user = result.rows[0]
    if (!user || !await bcrypt.compare(password, user.password_hash))
      return res.status(401).json({ message: 'Invalid email or password' })
    if (!user.is_active)
      return res.status(403).json({ message: 'Your account is deactivated. Contact support.' })
    const { password_hash: _, ...safeUser } = user
    res.json({ token: signToken(user.id), user: safeUser })
  } catch (err) { next(err) }
}

// GET /api/auth/me
export const getMe = async (req, res, next) => {
  try {
    const result = await query(
      'SELECT id,name,email,phone,role,avatar_url,created_at FROM users WHERE id=$1',
      [req.user.id]
    )
    res.json({ user: result.rows[0] })
  } catch (err) { next(err) }
}

// PATCH /api/auth/profile
export const updateProfile = async (req, res, next) => {
  try {
    const { name, phone } = req.body
    const result = await query(
      'UPDATE users SET name=$1, phone=$2, updated_at=NOW() WHERE id=$3 RETURNING id,name,email,phone,role',
      [name, phone||null, req.user.id]
    )
    res.json({ user: result.rows[0], message: 'Profile updated' })
  } catch (err) { next(err) }
}

// POST /api/auth/forgot-password
export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body
    const result = await query('SELECT id FROM users WHERE email=$1', [email.toLowerCase()])
    if (result.rows.length) {
      const token   = crypto.randomBytes(32).toString('hex')
      const expires = new Date(Date.now() + 60*60*1000)
      await query('UPDATE users SET reset_token=$1,reset_expires=$2 WHERE id=$3', [token, expires, result.rows[0].id])
      sendPasswordResetEmail(email, token).catch(() => {})
    }
    res.json({ message: 'If that email exists, a reset link has been sent.' })
  } catch (err) { next(err) }
}
