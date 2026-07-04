import { query } from '../config/database.js'

// GET /api/notifications
export const getNotifications = async (req, res, next) => {
  try {
    const result = await query(
      `SELECT * FROM notifications WHERE user_id=$1 ORDER BY created_at DESC LIMIT 50`,
      [req.user.id]
    )
    const unread = result.rows.filter(n => !n.is_read).length
    res.json({ notifications: result.rows, unread })
  } catch (err) { next(err) }
}

// PATCH /api/notifications/read-all
export const markAllRead = async (req, res, next) => {
  try {
    await query(
      'UPDATE notifications SET is_read=true WHERE user_id=$1',
      [req.user.id]
    )
    res.json({ message: 'All notifications marked as read' })
  } catch (err) { next(err) }
}

// PATCH /api/notifications/:id/read
export const markOneRead = async (req, res, next) => {
  try {
    await query(
      'UPDATE notifications SET is_read=true WHERE id=$1 AND user_id=$2',
      [req.params.id, req.user.id]
    )
    res.json({ message: 'Notification marked as read' })
  } catch (err) { next(err) }
}

// Utility: create notification programmatically (used internally)
export const createNotification = async (userId, title, message, type = 'info') => {
  try {
    await query(
      'INSERT INTO notifications (user_id, title, message, type) VALUES ($1,$2,$3,$4)',
      [userId, title, message, type]
    )
  } catch (_) {}
}

// POST /api/admin/notifications/broadcast — admin sends to all/role
export const broadcastNotification = async (req, res, next) => {
  try {
    const { title, message, type = 'info', target_role = 'all' } = req.body
    let userQ
    if (target_role === 'all') {
      userQ = await query('SELECT id FROM users WHERE is_active=true')
    } else {
      userQ = await query('SELECT id FROM users WHERE role=$1 AND is_active=true', [target_role])
    }
    const ids = userQ.rows.map(r => r.id)
    // Batch insert
    for (const uid of ids) {
      await query(
        'INSERT INTO notifications (user_id, title, message, type) VALUES ($1,$2,$3,$4)',
        [uid, title, message, type]
      )
    }
    res.json({ message: `Notification sent to ${ids.length} users` })
  } catch (err) { next(err) }
}
