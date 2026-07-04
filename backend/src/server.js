import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

import authRoutes          from './routes/auth.js'
import courseRoutes        from './routes/courses.js'
import contactRoutes       from './routes/contact.js'
import adminRoutes         from './routes/admin.js'
import progressRoutes      from './routes/progress.js'
import assignmentRoutes    from './routes/assignments.js'
import resumeRoutes        from './routes/resume.js'
import interviewRoutes     from './routes/interviews.js'
import notificationRoutes  from './routes/notifications.js'
import certificateRoutes   from './routes/certificates.js'
import chatRoutes          from './routes/chat.js'
import { notFound, errorHandler } from './middleware/errorHandler.js'

// Resolve .env relative to this file, not process.cwd() — plain
// dotenv.config() only finds backend/.env if the process happens to be
// *started* with backend/ as its working directory. Depending on how you
// run it (npm script, nodemon, PM2, Render's start command, a VS Code debug
// config with a different cwd), that's not guaranteed, and env vars end up
// silently undefined with no error. This matches the same robust pattern
// already used in config/database.js.
const __filename = fileURLToPath(import.meta.url)
const __dirname  = dirname(__filename)
dotenv.config({ path: join(__dirname, '..', '.env') })

const app  = express()
const PORT = process.env.PORT || 5000

app.use(helmet())
app.use(cors({
  origin: [process.env.CLIENT_URL || 'http://localhost:3000', /\.vercel\.app$/],
  credentials: true,
}))

const limiter = rateLimit({ windowMs: 15*60*1000, max: 200 })
const authLimiter = rateLimit({ windowMs: 15*60*1000, max: 10 })
// Public, unauthenticated, and hits a metered third-party API — keep it tight.
const chatLimiter = rateLimit({ windowMs: 15*60*1000, max: 20, message: { message: 'Too many messages — please wait a bit before trying again.' } })
app.use('/api/', limiter)
app.use('/api/auth/login',    authLimiter)
app.use('/api/auth/register', authLimiter)
app.use('/api/chat',          chatLimiter)

app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))
if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'))

app.get('/health', (_req, res) => res.json({ status: 'ok', service: 'Scratch From Zero API', ts: new Date().toISOString() }))

app.use('/api/auth',          authRoutes)
app.use('/api/courses',       courseRoutes)
app.use('/api/contact',       contactRoutes)
app.use('/api/admin',         adminRoutes)
app.use('/api/progress',      progressRoutes)
app.use('/api/assignments',   assignmentRoutes)
app.use('/api/resume',        resumeRoutes)
app.use('/api/interviews',    interviewRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/certificates',  certificateRoutes)
app.use('/api/chat',          chatRoutes)

app.use(notFound)
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(`\n🚀 Scratch From Zero API — port ${PORT}`)
  console.log(`   ENV: ${process.env.NODE_ENV || 'development'}\n`)
})

export default app