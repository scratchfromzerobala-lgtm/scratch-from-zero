# 🚀 Deployment Guide — Scratch From Zero
## 100% Free Hosting Stack

| Service   | What it runs          | Free Tier                     |
|-----------|-----------------------|-------------------------------|
| Vercel    | React frontend        | Unlimited personal projects   |
| Render    | Node.js backend       | 750 hrs/month (always-on)     |
| Supabase  | PostgreSQL database   | 500 MB, 2 projects            |
| Cloudinary| File/image uploads    | 25 GB storage, 25 GB/month    |

---

## STEP 1 — Set Up Database (Supabase)

1. Go to **https://supabase.com** → Sign up (free)
2. Click **"New Project"** → name it `scratch-from-zero`
3. Choose a region closest to India (e.g. Singapore `ap-southeast-1`)
4. Set a strong DB password → **Save it somewhere safe**
5. Once project is ready → go to:
   - **Settings → Database → Connection String → URI**
   - Copy the full URI (replace `[YOUR-PASSWORD]` with your password)
   - It looks like: `postgresql://postgres:PASSWORD@db.XXXX.supabase.co:5432/postgres`
6. Go to **SQL Editor** → click **"New Query"**
7. Paste the entire contents of `backend/src/config/schema.sql`
8. Click **Run** → all tables are created ✅

---

## STEP 2 — Deploy Backend (Render)

1. Push your code to **GitHub** (create a repo, push the `backend/` folder)
2. Go to **https://render.com** → Sign up with GitHub
3. Click **"New +"** → **"Web Service"**
4. Connect your GitHub repo → select `backend` root directory
5. Settings:
   - **Name**: `scratch-from-zero-api`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free
6. Click **"Environment"** → Add these variables:

```
NODE_ENV        = production
DATABASE_URL    = (paste your Supabase connection string)
JWT_SECRET      = (generate a random 32+ char string — use: openssl rand -hex 32)
CLIENT_URL      = (your Vercel URL — add after Step 3, e.g. https://sfz.vercel.app)
EMAIL_HOST      = smtp.gmail.com
EMAIL_PORT      = 587
EMAIL_USER      = your@gmail.com
EMAIL_PASS      = (Gmail App Password — see note below)
EMAIL_FROM      = Scratch From Zero <your@gmail.com>
```

7. Click **"Create Web Service"** → Wait for deploy (2–3 min)
8. Your backend URL: `https://scratch-from-zero-api.onrender.com`
9. Test: visit `https://scratch-from-zero-api.onrender.com/health` → should return `{"status":"ok"}`

> **Gmail App Password**: Gmail → Security → 2-Step Verification → App passwords → generate one for "Mail"

---

## STEP 3 — Deploy Frontend (Vercel)

1. Push `frontend/` folder to GitHub (same or separate repo)
2. Go to **https://vercel.com** → Sign up with GitHub
3. Click **"Add New Project"** → import your frontend repo
4. Settings:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend` (if monorepo) or leave blank
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **"Environment Variables"** → Add:

```
VITE_API_URL = https://scratch-from-zero-api.onrender.com/api
```

6. Click **"Deploy"** → Wait ~1 min
7. Your site: `https://your-project.vercel.app`

8. **Go back to Render** → Update `CLIENT_URL` env var with your Vercel URL

---

## STEP 4 — Custom Domain (Optional, Free)

### On Vercel:
- Project → Settings → Domains → Add your domain
- Update DNS A record at your registrar to Vercel's IPs

### Freenom (free .tk/.ml domains):
- https://freenom.com → register a free domain
- Point nameservers to Vercel

---

## STEP 5 — Cloudinary (File Uploads)

1. Go to **https://cloudinary.com** → Sign up free
2. Dashboard → copy: Cloud Name, API Key, API Secret
3. Add to Render environment variables:
```
CLOUDINARY_CLOUD_NAME = your_cloud_name
CLOUDINARY_API_KEY    = your_api_key
CLOUDINARY_API_SECRET = your_api_secret
```

---

## Local Development

### Start backend:
```bash
cd backend
cp .env.example .env
# Fill in .env with your values
npm install
npm run dev
# Runs on http://localhost:5000
```

### Start frontend:
```bash
cd frontend
cp .env.example .env.local
# .env.local: VITE_API_URL=http://localhost:5000/api
npm install
npm run dev
# Runs on http://localhost:3000
```

---

## Architecture Overview

```
Browser (React + Vite)
    ↓ HTTPS
Vercel CDN (Global Edge Network)
    ↓ API calls to /api/*
Render (Node.js + Express)
    ↓ SQL queries
Supabase (PostgreSQL)

File uploads → Cloudinary
Emails → Gmail SMTP (Nodemailer)
```

---

## Important Notes

- **Render free tier** spins down after 15 min of inactivity → first request after idle takes ~30 sec
  - Fix: Use a free uptime monitor like https://uptimerobot.com to ping `/health` every 14 min
- **Supabase free tier**: 500MB storage, pauses after 1 week of inactivity → visit dashboard weekly
- All services are production-grade and can be upgraded when you need more capacity

---

## STEP 6 — Seed Initial Data (Admin + Courses)

After running the schema, seed the database with initial admin user and all 8 courses:

```bash
cd backend
npm run seed
```

This creates:
- **Admin**: `admin@scratchfromzero.in` / `Admin@123`
- **Trainer**: `trainer@scratchfromzero.in` / `Trainer@123`
- All **8 courses** with sample modules and lessons

> ⚠️ Change both passwords immediately after first login!

---

## API Reference (Quick)

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | None | Register student |
| POST | `/api/auth/login` | None | Login |
| GET | `/api/auth/me` | JWT | Get current user |
| GET | `/api/courses` | None | List all courses |
| GET | `/api/courses/:slug` | None | Course detail |
| POST | `/api/courses/:id/enroll` | Student | Enroll in course |
| GET | `/api/progress/dashboard` | Student | All course progress |
| POST | `/api/progress/lesson/:id` | Student | Mark lesson complete |
| GET | `/api/assignments` | Student | My assignments |
| POST | `/api/assignments/:id/submit` | Student | Submit assignment |
| GET | `/api/interviews/questions` | None | Practice questions |
| GET | `/api/resume` | Student | Get resume data |
| PUT | `/api/resume` | Student | Save resume |
| GET | `/api/certificates` | Student | My certificates |
| GET | `/api/certificates/verify/:num` | None | Verify certificate |
| GET | `/api/admin/stats` | Admin | Dashboard stats |
| GET | `/api/admin/students` | Admin | All students |
| GET | `/api/admin/leads` | Admin | Client leads |
| POST | `/api/contact` | None | Submit contact form |
| GET | `/api/notifications` | JWT | My notifications |
