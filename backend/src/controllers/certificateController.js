import { query } from '../config/database.js'

// GET /api/certificates — student's certificates
export const getMyCertificates = async (req, res, next) => {
  try {
    const result = await query(
      `SELECT cert.*, c.title AS course_title, c.slug AS course_slug,
         u.name AS student_name
       FROM certificates cert
       JOIN courses c ON c.id = cert.course_id
       JOIN users u ON u.id = cert.student_id
       WHERE cert.student_id=$1
       ORDER BY cert.issued_at DESC`,
      [req.user.id]
    )
    res.json({ certificates: result.rows })
  } catch (err) { next(err) }
}

// GET /api/certificates/verify/:certNumber — public verify
export const verifyCertificate = async (req, res, next) => {
  try {
    const result = await query(
      `SELECT cert.cert_number, cert.issued_at, u.name AS student_name,
         c.title AS course_title
       FROM certificates cert
       JOIN users u ON u.id = cert.student_id
       JOIN courses c ON c.id = cert.course_id
       WHERE cert.cert_number=$1`,
      [req.params.certNumber]
    )
    if (!result.rows.length) {
      return res.status(404).json({ valid: false, message: 'Certificate not found' })
    }
    res.json({ valid: true, certificate: result.rows[0] })
  } catch (err) { next(err) }
}
