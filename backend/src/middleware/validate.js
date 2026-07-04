import { body, validationResult } from 'express-validator'

// Reusable validation runner
export const validate = (req, res, next) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(422).json({
      message: errors.array()[0].msg,
      errors: errors.array().map(e => ({ field: e.path, message: e.msg })),
    })
  }
  next()
}

// Users naturally type phone numbers with spaces/dashes ("+91 99999 99999").
// isMobilePhone() rejects those formatting characters outright, which was
// silently failing registration/contact submissions with a 422. Strip
// everything except a leading "+" and digits before validating.
const normalizePhone = value => (value ? value.replace(/(?!^\+)[^\d]/g, '') : value)

// Auth validations
export const registerRules = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ min: 2, max: 100 }).withMessage('Name must be 2–100 characters'),
  body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  body('phone').optional({ checkFalsy: true }).customSanitizer(normalizePhone).isMobilePhone('any').withMessage('Invalid phone number'),
]

export const loginRules = [
  body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
]

export const forgotRules = [
  body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
]

// Contact form validations
export const contactRules = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('phone').optional({ checkFalsy: true }).customSanitizer(normalizePhone).isMobilePhone('any').withMessage('Invalid phone number'),
  body('subject').trim().notEmpty().withMessage('Subject is required'),
  body('message').trim().isLength({ min: 10, max: 2000 }).withMessage('Message must be 10–2000 characters'),
]

// Assignment validations
export const assignmentRules = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('course_id').isUUID().withMessage('Valid course ID is required'),
]

// Trainer account creation (admin only)
export const createTrainerRules = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ min: 2, max: 100 }),
  body('email').trim().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  body('phone').optional({ checkFalsy: true }).customSanitizer(normalizePhone).isMobilePhone('any').withMessage('Invalid phone number'),
]

// Course create/update (admin/trainer)
export const courseRules = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 150 }),
  body('slug').trim().notEmpty().withMessage('Slug is required')
    .matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).withMessage('Slug can only contain lowercase letters, numbers and hyphens'),
  body('category').trim().notEmpty().withMessage('Category is required'),
  body('level').trim().notEmpty().withMessage('Level is required'),
  body('duration').trim().notEmpty().withMessage('Duration is required'),
  body('description').optional({ checkFalsy: true }).isLength({ max: 3000 }),
]

// Chat widget (public)
export const chatRules = [
  body('message').trim().notEmpty().withMessage('Message is required').isLength({ max: 500 }).withMessage('Message is too long (max 500 characters)'),
  body('history').optional().isArray({ max: 20 }).withMessage('Invalid history'),
]