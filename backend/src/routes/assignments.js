import { Router } from 'express'
import { getStudentAssignments, getTrainerAssignments, getSubmissionsForAssignment,
         createAssignment, submitAssignment, reviewSubmission } from '../controllers/assignmentController.js'
import { protect, authorize } from '../middleware/auth.js'
const router = Router()
router.use(protect)
router.get('/',                         authorize('student'), getStudentAssignments)
router.get('/trainer',                  authorize('trainer','admin'), getTrainerAssignments)
router.get('/:id/submissions',          authorize('trainer','admin'), getSubmissionsForAssignment)
router.post('/',                        authorize('trainer','admin'), createAssignment)
router.post('/:id/submit',              authorize('student'), submitAssignment)
router.patch('/submissions/:subId/review', authorize('trainer','admin'), reviewSubmission)
export default router
