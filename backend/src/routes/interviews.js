import { Router } from 'express'
import { getQuestions, getCategories, getMySessions, createSession, updateSession } from '../controllers/interviewController.js'
import { protect, authorize } from '../middleware/auth.js'
const router = Router()
router.get('/questions',   getQuestions)
router.get('/categories',  getCategories)
router.use(protect)
router.get('/sessions',       authorize('student'), getMySessions)
router.post('/sessions',      authorize('student'), createSession)
router.patch('/sessions/:id', authorize('student'), updateSession)
export default router
