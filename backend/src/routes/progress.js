import { Router } from 'express'
import { markLessonComplete, getCourseProgress, getDashboardProgress } from '../controllers/progressController.js'
import { protect, authorize } from '../middleware/auth.js'

const router = Router()
router.use(protect)
router.get('/dashboard',           authorize('student'), getDashboardProgress)
router.get('/course/:courseId',    authorize('student'), getCourseProgress)
router.post('/lesson/:lessonId',   authorize('student'), markLessonComplete)
export default router
