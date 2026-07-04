import { query } from '../config/database.js'

// GET /api/interviews/questions?category=HR&difficulty=medium
export const getQuestions = async (req, res, next) => {
  try {
    const { category, difficulty, limit = 10 } = req.query
    let sql = 'SELECT * FROM interview_questions WHERE true'
    const params = []
    let i = 1
    if (category)   { sql += ` AND category=$${i++}`;   params.push(category) }
    if (difficulty) { sql += ` AND difficulty=$${i++}`; params.push(difficulty) }
    sql += ` ORDER BY RANDOM() LIMIT $${i}`
    params.push(parseInt(limit))
    const result = await query(sql, params)
    res.json({ questions: result.rows })
  } catch (err) { next(err) }
}

// GET /api/interviews/categories
export const getCategories = async (req, res, next) => {
  try {
    const result = await query(
      `SELECT category, COUNT(*)::int AS total,
         COUNT(*) FILTER (WHERE difficulty='easy')::int   AS easy,
         COUNT(*) FILTER (WHERE difficulty='medium')::int AS medium,
         COUNT(*) FILTER (WHERE difficulty='hard')::int   AS hard
       FROM interview_questions GROUP BY category ORDER BY category`
    )
    res.json({ categories: result.rows })
  } catch (err) { next(err) }
}

// GET /api/interviews/sessions — student's sessions
export const getMySessions = async (req, res, next) => {
  try {
    const result = await query(
      `SELECT s.*, u.name AS trainer_name
       FROM interview_sessions s
       LEFT JOIN users u ON u.id = s.trainer_id
       WHERE s.student_id=$1
       ORDER BY s.created_at DESC`,
      [req.user.id]
    )
    res.json({ sessions: result.rows })
  } catch (err) { next(err) }
}

// POST /api/interviews/sessions — start a self-practice session
export const createSession = async (req, res, next) => {
  try {
    const { category, session_type = 'self', scheduled_at } = req.body
    const result = await query(
      `INSERT INTO interview_sessions (student_id, category, session_type, scheduled_at, status)
       VALUES ($1,$2,$3,$4, $5) RETURNING *`,
      [req.user.id, category, session_type, scheduled_at || null, session_type === 'self' ? 'completed' : 'scheduled']
    )
    res.status(201).json({ session: result.rows[0] })
  } catch (err) { next(err) }
}

// PATCH /api/interviews/sessions/:id — submit score + feedback (self-assessment)
export const updateSession = async (req, res, next) => {
  try {
    const { score, feedback } = req.body
    const result = await query(
      `UPDATE interview_sessions
       SET score=$1, feedback=$2, status='completed', completed_at=NOW()
       WHERE id=$3 AND student_id=$4 RETURNING *`,
      [score, feedback, req.params.id, req.user.id]
    )
    if (!result.rows.length) return res.status(404).json({ message: 'Session not found' })
    res.json({ session: result.rows[0] })
  } catch (err) { next(err) }
}
