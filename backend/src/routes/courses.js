import { Router } from 'express'
import {
  getAllCourses, getCourseBySlug, getCourseById, getAllCoursesAdmin,
  createCourse, updateCourse, deleteCourse, getEnrolledCourses, enrollCourse
} from '../controllers/courseController.js'
import { protect, authorize } from '../middleware/auth.js'
import { validate, courseRules } from '../middleware/validate.js'

const router = Router()

// NOTE: specific paths must be registered before the '/:slug' catch-all
router.get('/',              getAllCourses)
router.get('/admin/all',     protect, authorize('admin'), getAllCoursesAdmin)
router.get('/enrolled',      protect, authorize('student'), getEnrolledCourses)
router.get('/id/:id',        getCourseById)           // UUID lookup for learning page
router.get('/:slug',         getCourseBySlug)          // slug lookup for course detail page
router.post('/',             protect, authorize('admin','trainer'), courseRules, validate, createCourse)
router.patch('/:id',         protect, authorize('admin','trainer'), updateCourse)
router.delete('/:id',        protect, authorize('admin'), deleteCourse)
router.post('/:id/enroll',   protect, authorize('student'), enrollCourse)

export default router
