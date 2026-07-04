import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from '@/context/AuthContext'
import Layout from '@/components/layout/Layout'
import ProtectedRoute from '@/components/common/ProtectedRoute'

// Public Pages
import HomePage            from '@/pages/public/HomePage'
import AboutPage           from '@/pages/public/AboutPage'
import CoursesPage         from '@/pages/public/CoursesPage'
import CourseDetailPage    from '@/pages/public/CourseDetailPage'
import ServicesPage        from '@/pages/public/ServicesPage'
import PortfolioPage       from '@/pages/public/PortfolioPage'
import ContactPage         from '@/pages/public/ContactPage'
import InternshipPage      from '@/pages/public/InternshipPage'
import CareerPage          from '@/pages/public/CareerPage'
import BlogPage            from '@/pages/public/BlogPage'
import PrivacyPolicyPage   from '@/pages/public/PrivacyPolicyPage'
import TermsPage           from '@/pages/public/TermsPage'
import VerifyCertificate   from '@/pages/public/VerifyCertificate'
import NotFoundPage        from '@/pages/public/NotFoundPage'

// Auth Pages
import LoginPage           from '@/pages/auth/LoginPage'
import RegisterPage        from '@/pages/auth/RegisterPage'
import ForgotPasswordPage  from '@/pages/auth/ForgotPasswordPage'

// Student Pages
import StudentDashboard     from '@/pages/student/Dashboard'
import StudentCourses       from '@/pages/student/MyCourses'
import StudentLearning      from '@/pages/student/Learning'
import StudentAssignments   from '@/pages/student/Assignments'
import StudentProfile       from '@/pages/student/Profile'
import StudentResume        from '@/pages/student/ResumeBuilder'
import StudentMockInterview from '@/pages/student/MockInterview'
import StudentCertificates  from '@/pages/student/Certificates'

// Trainer Pages
import TrainerDashboard from '@/pages/trainer/Dashboard'
import TrainerCourses   from '@/pages/trainer/ManageCourses'
import TrainerStudents  from '@/pages/trainer/Students'

// Admin Pages
import AdminDashboard from '@/pages/admin/Dashboard'
import AdminStudents  from '@/pages/admin/Students'
import AdminTrainers  from '@/pages/admin/Trainers'
import AdminCourses   from '@/pages/admin/Courses'
import AdminLeads     from '@/pages/admin/Leads'
import AdminAnalytics from '@/pages/admin/Analytics'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* ── Public (no login required) ── */}
        <Route element={<Layout />}>
          <Route path="/"                              element={<HomePage />} />
          <Route path="/about"                         element={<AboutPage />} />
          <Route path="/courses"                       element={<CoursesPage />} />
          <Route path="/courses/:slug"                 element={<CourseDetailPage />} />
          <Route path="/services"                      element={<ServicesPage />} />
          <Route path="/portfolio"                     element={<PortfolioPage />} />
          <Route path="/contact"                       element={<ContactPage />} />
          <Route path="/internship"                    element={<InternshipPage />} />
          <Route path="/career"                         element={<CareerPage />} />
          <Route path="/blog"                           element={<BlogPage />} />
          <Route path="/privacy"                        element={<PrivacyPolicyPage />} />
          <Route path="/terms"                          element={<TermsPage />} />
          <Route path="*"                              element={<NotFoundPage />} />
        </Route>

        {/* ── Certificate verification — public, no layout ── */}
        <Route path="/verify/:certNumber" element={<VerifyCertificate />} />

        {/* ── Auth ── */}
        <Route path="/login"           element={<LoginPage />} />
        <Route path="/register"        element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        {/* ── Student Portal ── */}
        <Route element={<ProtectedRoute role="student" />}>
          <Route path="/student/dashboard"      element={<StudentDashboard />} />
          <Route path="/student/courses"        element={<StudentCourses />} />
          <Route path="/student/learning/:id"   element={<StudentLearning />} />
          <Route path="/student/assignments"    element={<StudentAssignments />} />
          <Route path="/student/profile"        element={<StudentProfile />} />
          <Route path="/student/resume"         element={<StudentResume />} />
          <Route path="/student/mock-interview" element={<StudentMockInterview />} />
          <Route path="/student/certificates"   element={<StudentCertificates />} />
        </Route>

        {/* ── Trainer Portal ── */}
        <Route element={<ProtectedRoute role="trainer" />}>
          <Route path="/trainer/dashboard" element={<TrainerDashboard />} />
          <Route path="/trainer/courses"   element={<TrainerCourses />} />
          <Route path="/trainer/students"  element={<TrainerStudents />} />
        </Route>

        {/* ── Admin Portal ── */}
        <Route element={<ProtectedRoute role="admin" />}>
          <Route path="/admin/dashboard"  element={<AdminDashboard />} />
          <Route path="/admin/students"   element={<AdminStudents />} />
          <Route path="/admin/trainers"   element={<AdminTrainers />} />
          <Route path="/admin/courses"    element={<AdminCourses />} />
          <Route path="/admin/leads"      element={<AdminLeads />} />
          <Route path="/admin/analytics"  element={<AdminAnalytics />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}