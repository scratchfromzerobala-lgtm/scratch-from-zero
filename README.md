# Scratch From Zero — Full Platform

> **"Build Skills. Build Career. Start From Zero."**

A hybrid platform combining a Technology Training Institute + Software Development Company + Career Building Platform.

---

## 🗂️ Project Structure

```
scratch-from-zero/
├── frontend/          # React.js (Vite) — deployed to Vercel
├── backend/           # Node.js + Express — deployed to Render
└── docs/              # SRS & project documentation
```

## 🛠️ Tech Stack

| Layer | Technology | Hosting |
|-------|-----------|---------|
| Frontend | React.js (Vite) + Tailwind CSS | Vercel (Free) |
| Backend | Node.js + Express.js | Render (Free) |
| Database | PostgreSQL | Supabase (Free) |
| Auth | JWT + bcrypt | — |
| Storage | Cloudinary (Free tier) | — |

## 🚀 Quick Start

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
npm install
cp .env.example .env   # fill in your values
npm run dev
```

## 🌍 Deployment Guide

See `docs/DEPLOYMENT.md` for step-by-step free deployment instructions.

## 📄 Documentation

See `docs/SRS.md` for the full Software Requirements Specification.
