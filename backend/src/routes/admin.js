import { Router } from 'express'
import {
  getDashboardStats, getAllStudents, getAllTrainers, createTrainer,
  toggleUserActive, getAllLeads, updateLeadStatus
} from '../controllers/adminController.js'
import { protect, authorize } from '../middleware/auth.js'
import { validate, createTrainerRules } from '../middleware/validate.js'
import { getAllContacts } from '../controllers/contactController.js'

const router = Router()

// All admin routes require auth + admin role
router.use(protect, authorize('admin'))

router.get('/stats',                  getDashboardStats)
router.get('/students',               getAllStudents)
router.get('/trainers',               getAllTrainers)
router.post('/trainers',              createTrainerRules, validate, createTrainer)
router.patch('/users/:id/toggle',     toggleUserActive)
router.get('/leads',                  getAllLeads)
router.patch('/leads/:id/status',     updateLeadStatus)
router.get('/contacts',               getAllContacts)

export default router
