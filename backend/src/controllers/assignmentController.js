import { query } from '../config/database.js'
import { sendAssignmentSubmittedEmail } from '../services/emailService.js'

// GET /api/assignments — student sees their assignments
export const getStudentAssignments = async (req, res, next) => {
  try {
    const result = await query(
      `SELECT
         a.*,
         c.title AS course_title,
         sub.id AS submission_id,
         sub.status AS submission_status,
         sub.marks,
         sub.feedback,
         sub.submitted_at
       FROM assignments a
       JOIN courses c ON c.id = a.course_id
       JOIN enrollments e ON e.course_id = a.course_id AND e.student_id = $1
       LEFT JOIN assignment_submissions sub
         ON sub.assignment_id = a.id AND sub.student_id = $1
       ORDER BY a.due_date ASC NULLS LAST`,
      [req.user.id]
    )
    res.json({ assignments: result.rows })
  } catch (err) { next(err) }
}

// GET /api/assignments/trainer — trainer sees all for their courses
export const getTrainerAssignments = async (req, res, next) => {
  try {
    const result = await query(
      `SELECT a.*, c.title AS course_title,
         COUNT(sub.id)::int AS total_submissions,
         COUNT(sub.id) FILTER (WHERE sub.status = 'reviewed')::int AS reviewed
       FROM assignments a
       JOIN courses c ON c.id = a.course_id
       LEFT JOIN assignment_submissions sub ON sub.assignment_id = a.id
       WHERE a.trainer_id = $1
       GROUP BY a.id, c.title
       ORDER BY a.created_at DESC`,
      [req.user.id]
    )
    res.json({ assignments: result.rows })
  } catch (err) { next(err) }
}

// GET /api/assignments/:id/submissions — trainer sees all submissions for one assignment
export const getSubmissionsForAssignment = async (req, res, next) => {
  try {
    const result = await query(
      `SELECT sub.*, u.name AS student_name, u.email AS student_email
       FROM assignment_submissions sub
       JOIN users u ON u.id = sub.student_id
       WHERE sub.assignment_id = $1
       ORDER BY sub.submitted_at DESC`,
      [req.params.id]
    )
    res.json({ submissions: result.rows })
  } catch (err) { next(err) }
}

// POST /api/assignments — trainer creates assignment
export const createAssignment = async (req, res, next) => {
  try {
    const { course_id, title, description, due_date, max_marks } = req.body
    const result = await query(
      `INSERT INTO assignments (course_id, trainer_id, title, description, due_date, max_marks)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [course_id, req.user.id, title, description, due_date || null, max_marks || 100]
    )
    res.status(201).json({ assignment: result.rows[0] })
  } catch (err) { next(err) }
}

// POST /api/assignments/:id/submit — student submits
export const submitAssignment = async (req, res, next) => {
  try {
    const { notes, file_url } = req.body
    const studentId = req.user.id
    const { id: assignmentId } = req.params

    const existing = await query(
      'SELECT id FROM assignment_submissions WHERE assignment_id=$1 AND student_id=$2',
      [assignmentId, studentId]
    )
    if (existing.rows.length) {
      return res.status(409).json({ message: 'You already submitted this assignment.' })
    }

    const result = await query(
      `INSERT INTO assignment_submissions (assignment_id, student_id, notes, file_url)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [assignmentId, studentId, notes || null, file_url || null]
    )

    // Notify trainer
    const trainerQ = await query(
      `SELECT u.email, a.title FROM assignments a
       JOIN users u ON u.id = a.trainer_id
       WHERE a.id = $1`, [assignmentId]
    )
    if (trainerQ.rows.length) {
      const student = await query('SELECT name FROM users WHERE id=$1', [studentId])
      sendAssignmentSubmittedEmail(trainerQ.rows[0].email, {
        assignmentTitle: trainerQ.rows[0].title,
        studentName: student.rows[0]?.name || 'A student',
      }).catch(() => {})
    }

    res.status(201).json({ submission: result.rows[0] })
  } catch (err) { next(err) }
}

// PATCH /api/assignments/submissions/:subId/review — trainer reviews
export const reviewSubmission = async (req, res, next) => {
  try {
    const { marks, feedback } = req.body
    const result = await query(
      `UPDATE assignment_submissions
       SET marks=$1, feedback=$2, status='reviewed', reviewed_at=NOW()
       WHERE id=$3 RETURNING *`,
      [marks, feedback, req.params.subId]
    )
    if (!result.rows.length) return res.status(404).json({ message: 'Submission not found' })
    res.json({ submission: result.rows[0] })
  } catch (err) { next(err) }
}
