import { Router } from 'express'
import { getMyCertificates, verifyCertificate } from '../controllers/certificateController.js'
import { protect, authorize } from '../middleware/auth.js'
const router = Router()
router.get('/verify/:certNumber', verifyCertificate)
router.get('/', protect, authorize('student'), getMyCertificates)
export default router
