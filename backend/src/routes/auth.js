import { Router } from 'express'
import { register, login, getMe, forgotPassword, updateProfile } from '../controllers/authController.js'
import { protect } from '../middleware/auth.js'
import { validate, registerRules, loginRules, forgotRules } from '../middleware/validate.js'

const router = Router()
router.post('/register',        registerRules, validate, register)
router.post('/login',           loginRules,    validate, login)
router.post('/forgot-password', forgotRules,   validate, forgotPassword)
router.get('/me',               protect, getMe)
router.patch('/profile',        protect, updateProfile)
export default router
