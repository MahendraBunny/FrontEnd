import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import ScrollToTop from '../components/ScrollToTop'

// Lazy load components for better performance
const LandingPage = lazy(() => import('../pages/LandingPage'))
const SignInPage = lazy(() => import('../pages/SignInPage'))
const SignUpPage = lazy(() => import('../pages/SignUpPage'))
const Register = lazy(() => import('../pages/Register'))
const Login = lazy(() => import('../pages/Login'))
const TermsPage = lazy(() => import('../pages/TermsPage'))
const PrivacyPage = lazy(() => import('../pages/PrivacyPage'))
const WhatIsAgenticAIPage = lazy(() => import('../pages/WhatIsAgenticAIPage'))
const Dashboard = lazy(() => import('../pages/Dashboard'))
const ProtectedDashboard = lazy(() => import('../pages/ProtectedDashboard'))
const UploadPage = lazy(() => import('../pages/UploadPage'))
const TutorPage = lazy(() => import('../pages/TutorPage'))
const QuizSubjectsPage = lazy(() => import('../pages/QuizSubjectsPage'))
const QuizTopicsPage = lazy(() => import('../pages/QuizTopicsPage'))
const QuizQuestionsPage = lazy(() => import('../pages/QuizQuestionsPage'))
const QuizResultsPage = lazy(() => import('../pages/QuizResultsPage'))
const ProfilePage = lazy(() => import('../pages/ProfilePage'))
const SettingsPage = lazy(() => import('../pages/SettingsPage'))
const HelpSupportPage = lazy(() => import('../pages/HelpSupportPage'))
const LiveChatPage = lazy(() => import('../pages/LiveChatPage'))
const ForgotPasswordPage = lazy(() => import('../pages/ForgotPasswordPage'))
const VerifyOTPPage = lazy(() => import('../pages/VerifyOTPPage'))
const ResetPasswordPage = lazy(() => import('../pages/ResetPasswordPage'))
const VerificationPage = lazy(() => import('../pages/VerificationPage'))

// Loading component
function LoadingSpinner() {
  return (
    <div className="min-h-screen bg-[#0A0F1F] flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-400">Loading...</p>
      </div>
    </div>
  )
}

export function App() {
  return (
    <div className="min-h-screen bg-[#0A0F1F]">
      <Router>
        <ScrollToTop />
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            {/* Landing & Auth Pages */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/signin" element={<SignInPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/verify-otp" element={<VerifyOTPPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/verification" element={<VerificationPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/what-is-agentic-ai" element={<WhatIsAgenticAIPage />} />

            {/* Dashboard & App Pages */}
            <Route path="/dashboard" element={<ProtectedDashboard />} />
            <Route path="/old-dashboard" element={<Dashboard />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/tutor" element={<TutorPage />} />
            <Route path="/quiz" element={<QuizSubjectsPage />} />
            <Route path="/quiz/topics/:subject" element={<QuizTopicsPage />} />
            <Route path="/quiz/questions/:subject/:topic" element={<QuizQuestionsPage />} />
            <Route path="/quiz/results" element={<QuizResultsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/help" element={<HelpSupportPage />} />
            <Route path="/chat" element={<LiveChatPage />} />
          </Routes>
        </Suspense>
      </Router>
    </div>
  )
}
