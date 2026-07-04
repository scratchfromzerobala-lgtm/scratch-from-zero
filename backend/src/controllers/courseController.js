import { query } from '../config/database.js'

// GET /api/courses
export const getAllCourses = async (req, res, next) => {
  try {
    const { category, level, search } = req.query
    let sql = `
      SELECT c.*, u.name AS trainer_name
      FROM courses c
      LEFT JOIN users u ON c.trainer_id = u.id
      WHERE c.is_active = true
    `
    const params = []
    let idx = 1

    if (category) { sql += ` AND c.category = $${idx++}`; params.push(category) }
    if (level)    { sql += ` AND c.level = $${idx++}`;    params.push(level) }
    if (search)   { sql += ` AND c.title ILIKE $${idx++}`; params.push(`%${search}%`) }

    sql += ' ORDER BY c.created_at DESC'
    const result = await query(sql, params)
    res.json({ courses: result.rows })
  } catch (err) {
    next(err)
  }
}

// GET /api/courses/:slug
export const getCourseBySlug = async (req, res, next) => {
  try {
    const result = await query(
      `SELECT c.*, u.name AS trainer_name
       FROM courses c
       LEFT JOIN users u ON c.trainer_id = u.id
       WHERE c.slug = $1 AND c.is_active = true`,
      [req.params.slug]
    )
    if (!result.rows.length) {
      return res.status(404).json({ message: 'Course not found' })
    }

    const modules = await query(
      `SELECT cm.*, json_agg(l.* ORDER BY l.order_index) AS lessons
       FROM course_modules cm
       LEFT JOIN lessons l ON l.module_id = cm.id
       WHERE cm.course_id = $1
       GROUP BY cm.id
       ORDER BY cm.order_index`,
      [result.rows[0].id]
    )

    res.json({ course: result.rows[0], modules: modules.rows })
  } catch (err) {
    next(err)
  }
}

// POST /api/courses — admin/trainer only
export const createCourse = async (req, res, next) => {
  try {
    const { title, slug, description, duration, level, category, trainer_id } = req.body
    // Admins may assign any trainer; trainers can only create courses for themselves.
    const assignedTrainer = req.user.role === 'admin' ? (trainer_id || null) : req.user.id
    const exists = await query('SELECT id FROM courses WHERE slug=$1', [slug])
    if (exists.rows.length) return res.status(409).json({ message: 'A course with this slug already exists' })
    const result = await query(
      `INSERT INTO courses (title, slug, description, duration, level, category, trainer_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [title, slug, description || null, duration, level, category, assignedTrainer]
    )
    res.status(201).json({ course: result.rows[0] })
  } catch (err) {
    next(err)
  }
}

// GET /api/courses/admin/all — admin only, includes inactive courses
export const getAllCoursesAdmin = async (req, res, next) => {
  try {
    const result = await query(
      `SELECT c.*, u.name AS trainer_name
       FROM courses c
       LEFT JOIN users u ON c.trainer_id = u.id
       ORDER BY c.created_at DESC`
    )
    res.json({ courses: result.rows })
  } catch (err) { next(err) }
}

// PATCH /api/courses/:id — admin, or the trainer who owns the course
export const updateCourse = async (req, res, next) => {
  try {
    const existing = await query('SELECT * FROM courses WHERE id=$1', [req.params.id])
    if (!existing.rows.length) return res.status(404).json({ message: 'Course not found' })
    if (req.user.role === 'trainer' && existing.rows[0].trainer_id !== req.user.id) {
      return res.status(403).json({ message: 'You can only edit your own courses' })
    }

    const { title, slug, description, duration, level, category, trainer_id, is_active } = req.body
    if (slug && slug !== existing.rows[0].slug) {
      const clash = await query('SELECT id FROM courses WHERE slug=$1 AND id<>$2', [slug, req.params.id])
      if (clash.rows.length) return res.status(409).json({ message: 'A course with this slug already exists' })
    }

    const result = await query(
      `UPDATE courses SET
         title=COALESCE($1,title), slug=COALESCE($2,slug), description=COALESCE($3,description),
         duration=COALESCE($4,duration), level=COALESCE($5,level), category=COALESCE($6,category),
         trainer_id=CASE WHEN $7::text IS NOT NULL THEN $7::uuid ELSE trainer_id END,
         is_active=COALESCE($8,is_active), updated_at=NOW()
       WHERE id=$9 RETURNING *`,
      [title, slug, description, duration, level, category,
       req.user.role === 'admin' ? (trainer_id || null) : null,
       typeof is_active === 'boolean' ? is_active : null,
       req.params.id]
    )
    res.json({ course: result.rows[0] })
  } catch (err) { next(err) }
}

// DELETE /api/courses/:id — admin only. Soft-deletes if students are enrolled,
// hard-deletes otherwise so admins aren't left with unremovable test data.
export const deleteCourse = async (req, res, next) => {
  try {
    const enrolled = await query('SELECT COUNT(*) FROM enrollments WHERE course_id=$1', [req.params.id])
    if (parseInt(enrolled.rows[0].count) > 0) {
      const result = await query('UPDATE courses SET is_active=false, updated_at=NOW() WHERE id=$1 RETURNING id', [req.params.id])
      if (!result.rows.length) return res.status(404).json({ message: 'Course not found' })
      return res.json({ message: 'Course has enrolled students, so it was deactivated instead of deleted' })
    }
    const result = await query('DELETE FROM courses WHERE id=$1 RETURNING id', [req.params.id])
    if (!result.rows.length) return res.status(404).json({ message: 'Course not found' })
    res.json({ message: 'Course deleted' })
  } catch (err) { next(err) }
}

// GET /api/courses/enrolled — student's enrolled courses
export const getEnrolledCourses = async (req, res, next) => {
  try {
    const result = await query(
      `SELECT c.*, e.status AS enrollment_status, e.enrolled_at,
        (SELECT COUNT(*) FROM lesson_progress lp
         JOIN lessons l ON l.id = lp.lesson_id
         JOIN course_modules cm ON cm.id = l.module_id
         WHERE cm.course_id = c.id AND lp.student_id = $1 AND lp.completed = true
        )::int AS completed_lessons,
        (SELECT COUNT(*) FROM lessons l
         JOIN course_modules cm ON cm.id = l.module_id
         WHERE cm.course_id = c.id
        )::int AS total_lessons
       FROM enrollments e
       JOIN courses c ON c.id = e.course_id
       WHERE e.student_id = $1
       ORDER BY e.enrolled_at DESC`,
      [req.user.id]
    )
    res.json({ courses: result.rows })
  } catch (err) {
    next(err)
  }
}

// POST /api/courses/:id/enroll
export const enrollCourse = async (req, res, next) => {
  try {
    const exists = await query(
      'SELECT id FROM enrollments WHERE student_id = $1 AND course_id = $2',
      [req.user.id, req.params.id]
    )
    if (exists.rows.length) {
      return res.status(409).json({ message: 'Already enrolled in this course' })
    }
    const result = await query(
      'INSERT INTO enrollments (student_id, course_id) VALUES ($1, $2) RETURNING *',
      [req.user.id, req.params.id]
    )
    res.status(201).json({ enrollment: result.rows[0] })
  } catch (err) {
    next(err)
  }
}

// GET /api/courses/id/:id — lookup by UUID (used by learning page)
export const getCourseById = async (req, res, next) => {
  try {
    const result = await query(
      `SELECT c.*, u.name AS trainer_name
       FROM courses c
       LEFT JOIN users u ON c.trainer_id = u.id
       WHERE c.id = $1 AND c.is_active = true`,
      [req.params.id]
    )
    if (!result.rows.length) return res.status(404).json({ message: 'Course not found' })

    const modules = await query(
      `SELECT cm.*, COALESCE(
         json_agg(
           json_build_object(
             'id', l.id,
             'title', l.title,
             'type', l.type,
             'content_url', l.content_url,
             'duration_mins', l.duration_mins,
             'order_index', l.order_index,
             'is_free_preview', l.is_free_preview
           ) ORDER BY l.order_index
         ) FILTER (WHERE l.id IS NOT NULL),
         '[]'
       ) AS lessons
       FROM course_modules cm
       LEFT JOIN lessons l ON l.module_id = cm.id
       WHERE cm.course_id = $1
       GROUP BY cm.id
       ORDER BY cm.order_index`,
      [result.rows[0].id]
    )
    res.json({ course: result.rows[0], modules: modules.rows })
  } catch (err) { next(err) }
}
