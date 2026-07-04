import { query } from '../config/database.js'

// GET /api/resume — get student's resume
export const getResume = async (req, res, next) => {
  try {
    const result = await query(
      'SELECT * FROM resumes WHERE student_id = $1',
      [req.user.id]
    )
    if (!result.rows.length) {
      // Return empty resume template
      return res.json({
        resume: {
          student_id: req.user.id,
          personal: { name: req.user.name, email: req.user.email, phone: '', location: '', linkedin: '', github: '', portfolio: '' },
          education: [],
          experience: [],
          skills: [],
          projects: [],
          certifications: [],
          summary: '',
        }
      })
    }
    res.json({ resume: result.rows[0] })
  } catch (err) { next(err) }
}

// PUT /api/resume — save/update resume
export const saveResume = async (req, res, next) => {
  try {
    const { personal, education, experience, skills, projects, certifications, summary } = req.body
    const result = await query(
      `INSERT INTO resumes (student_id, personal, education, experience, skills, projects, certifications, summary)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
       ON CONFLICT (student_id) DO UPDATE SET
         personal=$2, education=$3, experience=$4, skills=$5,
         projects=$6, certifications=$7, summary=$8, updated_at=NOW()
       RETURNING *`,
      [
        req.user.id,
        JSON.stringify(personal || {}),
        JSON.stringify(education || []),
        JSON.stringify(experience || []),
        JSON.stringify(skills || []),
        JSON.stringify(projects || []),
        JSON.stringify(certifications || []),
        summary || '',
      ]
    )
    res.json({ resume: result.rows[0], message: 'Resume saved successfully' })
  } catch (err) { next(err) }
}
