import { Router } from 'express'
import { chatWithBot } from '../controllers/chatController.js'
import { validate, chatRules } from '../middleware/validate.js'

const router = Router()
router.post('/', chatRules, validate, chatWithBot)
export default router