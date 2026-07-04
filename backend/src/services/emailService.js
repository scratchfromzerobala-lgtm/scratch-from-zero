import nodemailer from 'nodemailer'

const createTransporter = () =>
  nodemailer.createTransport({
    host:   process.env.EMAIL_HOST  || 'smtp.gmail.com',
    port:   parseInt(process.env.EMAIL_PORT || '587'),
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  })

const FROM = process.env.EMAIL_FROM || 'Scratch From Zero <no-reply@scratchfromzero.in>'

/* ── Generic send ─────────────────────────────────────── */
export const sendMail = async ({ to, subject, html, text }) => {
  if (!process.env.EMAIL_USER) {
    console.warn('[Email] EMAIL_USER not set — skipping email send')
    return
  }
  const transporter = createTransporter()
  await transporter.sendMail({ from: FROM, to, subject, html, text })
}

/* ── Welcome email after registration ────────────────── */
export const sendWelcomeEmail = (user) =>
  sendMail({
    to: user.email,
    subject: '🎉 Welcome to Scratch From Zero!',
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:auto;padding:32px;background:#0f1729;color:#e2e8f0;border-radius:16px">
        <div style="text-align:center;margin-bottom:24px">
          <div style="display:inline-block;background:linear-gradient(135deg,#3370f5,#1a50ea);padding:12px 20px;border-radius:12px">
            <span style="color:#fff;font-weight:900;font-size:20px">SZ</span>
          </div>
        </div>
        <h2 style="color:#fff;margin-bottom:8px">Welcome, ${user.name}! 🚀</h2>
        <p style="color:#94a3b8;line-height:1.6">You've successfully joined <strong style="color:#6fa3ff">Scratch From Zero</strong>. Your journey from zero to job-ready starts now.</p>
        <div style="background:#161f3a;border-radius:12px;padding:20px;margin:24px 0">
          <p style="color:#94a3b8;margin:0 0 8px 0;font-size:14px">Your account:</p>
          <p style="color:#fff;margin:0;font-size:16px;font-weight:600">${user.email}</p>
          <p style="color:#94a3b8;margin:4px 0 0 0;font-size:13px">Role: ${user.role}</p>
        </div>
        <a href="${process.env.CLIENT_URL}/student/dashboard" style="display:inline-block;background:linear-gradient(135deg,#3370f5,#1a50ea);color:#fff;text-decoration:none;padding:14px 28px;border-radius:10px;font-weight:600;margin-top:8px">Go to Dashboard →</a>
        <p style="color:#475569;font-size:12px;margin-top:32px">© ${new Date().getFullYear()} Scratch From Zero. All rights reserved.</p>
      </div>
    `,
  })

/* ── Contact form notification to admin ──────────────── */
export const sendContactNotification = (inquiry) =>
  sendMail({
    to: process.env.EMAIL_USER,
    subject: `📬 New Contact Inquiry: ${inquiry.subject}`,
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:auto;padding:32px;background:#0f1729;color:#e2e8f0;border-radius:16px">
        <h2 style="color:#fff">New Contact Inquiry</h2>
        <table style="width:100%;border-collapse:collapse">
          ${[['Name',inquiry.name],['Email',inquiry.email],['Phone',inquiry.phone||'—'],['Subject',inquiry.subject]].map(([k,v])=>`
          <tr><td style="color:#94a3b8;padding:8px 0;width:80px">${k}</td><td style="color:#fff;padding:8px 0">${v}</td></tr>`).join('')}
        </table>
        <div style="background:#161f3a;border-radius:12px;padding:16px;margin-top:16px">
          <p style="color:#94a3b8;margin:0 0 8px 0;font-size:12px">MESSAGE</p>
          <p style="color:#e2e8f0;margin:0;line-height:1.6">${inquiry.message}</p>
        </div>
        <a href="${process.env.CLIENT_URL?.replace('3000','5000') || 'http://localhost:5000'}/api/admin/contacts" style="display:inline-block;background:#3370f5;color:#fff;text-decoration:none;padding:12px 24px;border-radius:10px;font-weight:600;margin-top:20px">View in Admin →</a>
      </div>
    `,
  })

/* ── Password reset ───────────────────────────────────── */
export const sendPasswordResetEmail = (email, token) =>
  sendMail({
    to: email,
    subject: '🔐 Reset Your Password — Scratch From Zero',
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:auto;padding:32px;background:#0f1729;color:#e2e8f0;border-radius:16px">
        <h2 style="color:#fff">Reset Your Password</h2>
        <p style="color:#94a3b8">Click the link below to reset your password. This link expires in 1 hour.</p>
        <a href="${process.env.CLIENT_URL}/reset-password?token=${token}" style="display:inline-block;background:linear-gradient(135deg,#3370f5,#1a50ea);color:#fff;text-decoration:none;padding:14px 28px;border-radius:10px;font-weight:600;margin:20px 0">Reset Password →</a>
        <p style="color:#475569;font-size:12px;margin-top:24px">If you didn't request this, ignore this email.</p>
      </div>
    `,
  })

/* ── Assignment submission notification ───────────────── */
export const sendAssignmentSubmittedEmail = (trainerEmail, data) =>
  sendMail({
    to: trainerEmail,
    subject: `📋 Assignment Submitted: ${data.assignmentTitle}`,
    html: `
      <div style="font-family:sans-serif;max-width:560px;margin:auto;padding:32px;background:#0f1729;color:#e2e8f0;border-radius:16px">
        <h2 style="color:#fff">New Assignment Submission</h2>
        <p style="color:#94a3b8"><strong style="color:#6fa3ff">${data.studentName}</strong> has submitted <strong style="color:#fff">${data.assignmentTitle}</strong>.</p>
        <a href="${process.env.CLIENT_URL}/trainer/assignments" style="display:inline-block;background:#3370f5;color:#fff;text-decoration:none;padding:12px 24px;border-radius:10px;font-weight:600;margin-top:16px">Review Submission →</a>
      </div>
    `,
  })
