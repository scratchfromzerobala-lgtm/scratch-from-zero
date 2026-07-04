# What changed in this pass

## 🔴 Security — do this regardless of anything else
`backend/.env` in the original zip had **real, live credentials**: a Supabase
DB password, connection string, and JWT secret in plaintext. It's `.gitignore`'d
so it likely never reached GitHub, but it was inside the zip you uploaded.
**Rotate the Supabase password and JWT secret.** This repackaged project ships
with `.env` reset to the placeholder template — fill in fresh values.

## Confirmed functional bugs (not just polish)

1. **Admin couldn't create or edit courses.** The backend only had a `POST
   /api/courses` endpoint that nothing in the UI called — the admin Courses
   page was read-only and its own empty state literally said "add courses via
   the API or database." Added `PATCH`/`DELETE /api/courses/:id`, a
   `GET /api/courses/admin/all` endpoint (so admins see inactive courses too,
   which the public endpoint hides), and a real create/edit modal in the UI.

2. **No way to create a trainer account anywhere.** Register always creates a
   `student` (correct for public signup), but there was no admin endpoint or
   UI to create trainer/admin accounts — only direct DB access. Added
   `POST /api/admin/trainers` + a working "Add Trainer" modal.

3. **Phone number validation was silently rejecting real input.** Both the
   register and contact forms show placeholder text like `+91 99999 99999`,
   but `isMobilePhone()` rejects spaces — so anyone who typed a phone number
   the way the placeholder suggested got a confusing failed submission. Phone
   input is now normalized (spaces/dashes stripped) before validation.

4. **Trainers had no way to add their own course**, even though the backend
   already supported it (`trainer_id` auto-assigned server-side). Added a
   "Propose Course" flow on the trainer dashboard.

## Responsive fixes
Several forms/stat grids used a fixed `grid-cols-2` / `grid-cols-3` with no
mobile breakpoint, so they got squeezed on narrow phones: the contact form's
name/phone row, the trainer dashboard's 3 stat cards, mock interview's 3 stat
cards, and three field-rows in the Resume Builder. All now collapse to a
single column below the `sm` breakpoint.

## Still genuinely incomplete (labeled honestly in the app, not hidden)
- Resume Builder PDF export ("coming soon" stub)
- Some Learning page content types ("coming soon" stub)
- Admin Analytics is stats only — no charts yet (Recharts is already a listed
  dependency for this, just not wired up)

## Not changed
Navbar, mobile drawer, dashboard sidebar, auth flow, and the overall dark
visual design were already solid and responsive — I left those alone rather
than rewriting things that worked, per your "append-only, don't break what's
working" preference.
