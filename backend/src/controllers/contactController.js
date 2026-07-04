import { query } from '../config/database.js'
import { sendContactNotification } from '../services/emailService.js'

// POST /api/contact
export const submitContact = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body
    const result = await query(
      `INSERT INTO contact_inquiries (name, email, phone, subject, message)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [name, email, phone || null, subject, message]
    )
    // Send email notification to admin (non-blocking)
    sendContactNotification({ name, email, phone, subject, message }).catch(() => {})
    res.status(201).json({ message: "Inquiry submitted! We'll respond within 24 hours." })
  } catch (err) { next(err) }
}

// GET /api/admin/contacts
export const getAllContacts = async (req, res, next) => {
  try {
    const { status } = req.query
    let sql = 'SELECT * FROM contact_inquiries'
    const params = []
    if (status) { sql += ' WHERE status=$1'; params.push(status) }
    sql += ' ORDER BY created_at DESC'
    const result = await query(sql, params)
    res.json({ contacts: result.rows })
  } catch (err) { next(err) }
}

// PATCH /api/contact/:id/status
export const updateContactStatus = async (req, res, next) => {
  try {
    const { status } = req.body
    await query('UPDATE contact_inquiries SET status=$1 WHERE id=$2', [status, req.params.id])
    res.json({ message: 'Status updated' })
  } catch (err) { next(err) }
}
