import pg from 'pg'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

// Fix dotenv path for ES modules on Windows
const __filename = fileURLToPath(import.meta.url)
const __dirname  = dirname(__filename)
dotenv.config({ path: join(__dirname, '..', '..', '.env') })

const { Pool } = pg

// Supabase always requires SSL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
})

pool.on('connect', () => {
  if (process.env.NODE_ENV !== 'production') {
    console.log('✅ PostgreSQL connected')
  }
})

pool.on('error', (err) => {
  console.error('❌ PostgreSQL pool error:', err.message)
})

export const query = (text, params) => pool.query(text, params)
export const getClient = () => pool.connect()
export default pool
