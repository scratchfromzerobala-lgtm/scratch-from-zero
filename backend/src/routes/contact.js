import { Router } from 'express'
import { submitContact, updateContactStatus } from '../controllers/contactController.js'
import { protect, authorize } from '../middleware/auth.js'
import { validate, contactRules } from '../middleware/validate.js'

const router = Router()
router.post('/',              contactRules, validate, submitContact)
router.patch('/:id/status',   protect, authorize('admin'), updateContactStatus)
export default router
