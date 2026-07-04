import { query } from '../config/database.js'

// POST /api/progress/lesson/:lessonId — mark lesson complete
export const markLessonComplete = async (req, res, next) => {
  try {
    const { lessonId } = req.params
    const { watch_time = 0 } = req.body
    const studentId = req.user.id

    const result = await query(
      `INSERT INTO lesson_progress (student_id, lesson_id, completed, watch_time)
       VALUES ($1, $2, true, $3)
       ON CONFLICT (student_id, lesson_id)
       DO UPDATE SET completed = true, watch_time = GREATEST(lesson_progress.watch_time, $3), updated_at = NOW()
       RETURNING *`,
      [studentId, lessonId, watch_time]
    )

    // Check if full course is complete → auto-issue certificate
    await checkAndIssueCertificate(studentId, lessonId)

    res.json({ progress: result.rows[0] })
  } catch (err) {
    next(err)
  }
}

// GET /api/progress/course/:courseId — get progress for a course
export const getCourseProgress = async (req, res, next) => {
  try {
    const { courseId } = req.params
    const studentId = req.user.id

    const result = await query(
      `SELECT
        COUNT(l.id)::int                                              AS total_lessons,
        COUNT(lp.id) FILTER (WHERE lp.completed = true)::int         AS completed_lessons,
        ROUND(
          COUNT(lp.id) FILTER (WHERE lp.completed = true)::numeric /
          NULLIF(COUNT(l.id),0) * 100
        )::int                                                        AS percentage,
        json_agg(json_build_object(
          'lesson_id', l.id,
          'title', l.title,
          'completed', COALESCE(lp.completed, false),
          'watch_time', COALESCE(lp.watch_time, 0)
        ) ORDER BY cm.order_index, l.order_index)                    AS lessons
       FROM course_modules cm
       JOIN lessons l ON l.module_id = cm.id
       LEFT JOIN lesson_progress lp
         ON lp.lesson_id = l.id AND lp.student_id = $1
       WHERE cm.course_id = $2`,
      [studentId, courseId]
    )

    res.json({ progress: result.rows[0] })
  } catch (err) {
    next(err)
  }
}

// GET /api/progress/dashboard — all course progress for student
export const getDashboardProgress = async (req, res, next) => {
  try {
    const studentId = req.user.id

    const courses = await query(
      `SELECT
         c.id, c.title, c.slug, c.thumbnail_url,
         e.enrolled_at, e.status AS enrollment_status,
         COUNT(l.id)::int                                              AS total_lessons,
         COUNT(lp.id) FILTER (WHERE lp.completed = true)::int         AS completed_lessons,
         ROUND(
           COUNT(lp.id) FILTER (WHERE lp.completed = true)::numeric /
           NULLIF(COUNT(l.id),0) * 100
         )::int                                                        AS percentage
       FROM enrollments e
       JOIN courses c ON c.id = e.course_id
       LEFT JOIN course_modules cm ON cm.course_id = c.id
       LEFT JOIN lessons l ON l.module_id = cm.id
       LEFT JOIN lesson_progress lp ON lp.lesson_id = l.id AND lp.student_id = $1
       WHERE e.student_id = $1
       GROUP BY c.id, e.enrolled_at, e.status
       ORDER BY e.enrolled_at DESC`,
      [studentId]
    )

    const stats = await query(
      `SELECT
         COUNT(DISTINCT e.course_id)::int   AS enrolled_courses,
         COUNT(lp.id) FILTER (WHERE lp.completed = true)::int AS completed_lessons,
         COUNT(DISTINCT cert.id)::int       AS certificates,
         COUNT(DISTINCT a.id) FILTER (WHERE a.due_date > NOW() AND sub.id IS NULL)::int AS pending_assignments
       FROM users u
       LEFT JOIN enrollments e ON e.student_id = u.id
       LEFT JOIN course_modules cm ON cm.course_id = e.course_id
       LEFT JOIN lessons l ON l.module_id = cm.id
       LEFT JOIN lesson_progress lp ON lp.lesson_id = l.id AND lp.student_id = u.id
       LEFT JOIN certificates cert ON cert.student_id = u.id
       LEFT JOIN assignments a ON a.course_id = e.course_id
       LEFT JOIN assignment_submissions sub ON sub.assignment_id = a.id AND sub.student_id = u.id
       WHERE u.id = $1`,
      [studentId]
    )

    res.json({ courses: courses.rows, stats: stats.rows[0] })
  } catch (err) {
    next(err)
  }
}

// Internal: auto-issue certificate when course is 100% complete
async function checkAndIssueCertificate(studentId, lessonId) {
  try {
    // Get courseId from lessonId
    const courseRes = await query(
      `SELECT cm.course_id FROM lessons l JOIN course_modules cm ON cm.id = l.module_id WHERE l.id = $1`,
      [lessonId]
    )
    if (!courseRes.rows.length) return
    const courseId = courseRes.rows[0].course_id

    // Check if all lessons complete
    const check = await query(
      `SELECT
         COUNT(l.id)                                           AS total,
         COUNT(lp.id) FILTER (WHERE lp.completed = true)      AS done
       FROM course_modules cm
       JOIN lessons l ON l.module_id = cm.id
       LEFT JOIN lesson_progress lp ON lp.lesson_id = l.id AND lp.student_id = $1
       WHERE cm.course_id = $2`,
      [studentId, courseId]
    )

    const { total, done } = check.rows[0]
    if (parseInt(total) > 0 && parseInt(total) === parseInt(done)) {
      const certNum = `SFZ-${Date.now()}-${Math.random().toString(36).substr(2,6).toUpperCase()}`
      await query(
        `INSERT INTO certificates (student_id, course_id, cert_number)
         VALUES ($1, $2, $3)
         ON CONFLICT (student_id, course_id) DO NOTHING`,
        [studentId, courseId, certNum]
      )
      // Also mark enrollment as completed
      await query(
        `UPDATE enrollments SET status = 'completed', completed_at = NOW()
         WHERE student_id = $1 AND course_id = $2`,
        [studentId, courseId]
      )
    }
  } catch (_) { /* non-critical */ }
}
