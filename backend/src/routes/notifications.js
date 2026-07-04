import { Router } from 'express'
import { getNotifications, markAllRead, markOneRead, broadcastNotification } from '../controllers/notificationController.js'
import { protect, authorize } from '../middleware/auth.js'
const router = Router()
router.use(protect)
router.get('/',              getNotifications)
router.patch('/read-all',    markAllRead)
router.patch('/:id/read',   markOneRead)
router.post('/broadcast',    authorize('admin'), broadcastNotification)
export default router
