import { useState, useEffect } from 'react'
import Footer from '../components/layout/Footer'
import { GridPattern } from '../components/ui/GeometricShapes'
import { Upload, Bot, Brain, BookOpen, User, LogOut, Search, Bell, Cpu, ChevronDown, Settings, HelpCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import authService from '../services/auth.service'

interface User {
  id: string;
  name?: string;
  fullName?: string;
  email: string;
  createdAt: string;
}

// Custom Navbar for Dashboard
const DashboardNavbar = ({ onLogout }: { onLogout: () => void }) => {
  const [activeDropdown, setActiveDropdown] = useState<'notifications' | 'profile' | null>(null)
  const navigate = useNavigate()

  const toggleDropdown = (name: 'notifications' | 'profile') => {
    setActiveDropdown(activeDropdown === name ? null : name)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0A0F1F]/95 backdrop-blur-md border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Smart LMS</span>
          </button>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2 border border-white/10 rounded-lg bg-[#111827] text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="Search courses, modules, or resources..."
              />
            </div>
          </div>

          {/* Right: Notifications + Profile */}
          <div className="flex items-center gap-4">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('notifications')}
                className="relative p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <Bell className="w-6 h-6" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-purple-400 rounded-full"></span>
              </button>

              {activeDropdown === 'notifications' && (
                <div className="absolute right-0 mt-2 w-80 bg-[#111827] rounded-lg shadow-lg border border-white/10 py-2">
                  <div className="px-4 py-2 border-b border-white/10">
                    <h3 className="text-white font-semibold">Notifications</h3>
                  </div>
                  <div className="py-2">
                    <div className="px-4 py-2 hover:bg-white/5 cursor-pointer">
                      <p className="text-white text-sm">Welcome to Smart LMS!</p>
                      <p className="text-gray-400 text-xs">Just now</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Profile */}
            <div className="relative">
              <button
                onClick={() => toggleDropdown('profile')}
                className="flex items-center gap-2 p-1 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <ChevronDown className="w-4 h-4" />
              </button>

              {activeDropdown === 'profile' && (
                <div className="absolute right-0 mt-2 w-48 bg-[#111827] rounded-lg shadow-lg border border-white/10 py-2">
                  <button
                    onClick={() => navigate('/profile')}
                    className="w-full flex items-center gap-3 px-4 py-2 text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <User className="w-4 h-4" />
                    Profile
                  </button>
                  <button
                    onClick={() => navigate('/settings')}
                    className="w-full flex items-center gap-3 px-4 py-2 text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    Settings
                  </button>
                  <button
                    onClick={() => navigate('/help')}
                    className="w-full flex items-center gap-3 px-4 py-2 text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    <HelpCircle className="w-4 h-4" />
                    Help Center
                  </button>
                  <hr className="my-2 border-white/10" />
                  <button
                    onClick={onLogout}
                    className="w-full flex items-center gap-3 px-4 py-2 text-red-400 hover:bg-red-500/10 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default function ProtectedDashboard() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (!authService.isAuthenticated()) {
          navigate('/login')
          return
        }
      } catch (error) {
        console.error('Auth check failed:', error)
        navigate('/login')
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [navigate])

  const handleLogout = () => {
    authService.logout()
    navigate('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0F1F] flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0A0F1F] font-sans text-white">
      <DashboardNavbar onLogout={handleLogout} />

      <main className="pt-32 pb-20 relative">
        <GridPattern />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Dashboard Title */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight">
              Your Learning{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
                Dashboard
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
              Manage your AI-powered learning journey with intelligent tools and personalized insights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Upload PDF Card */}
            <div className="bg-[#111827]/50 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-purple-500/30 transition-all duration-300 group cursor-pointer"
                 onClick={() => navigate('/upload')}>
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Upload className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Upload PDF</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Upload your study materials and let AI analyze and create personalized learning content.
              </p>
            </div>

            {/* AI Tutor Card */}
            <div className="bg-[#111827]/50 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-purple-500/30 transition-all duration-300 group cursor-pointer"
                 onClick={() => navigate('/tutor')}>
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-green-600 to-teal-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Bot className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">AI Tutor</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Get personalized tutoring sessions with AI that adapts to your learning style and pace.
              </p>
            </div>

            {/* Generate Quiz Card */}
            <div className="bg-[#111827]/50 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-purple-500/30 transition-all duration-300 group cursor-pointer"
                 onClick={() => navigate('/quiz')}>
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-600 to-red-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Generate Quiz</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Create intelligent quizzes from your materials to test knowledge and track progress.
              </p>
            </div>

            {/* Continue Learning Card */}
            <div className="bg-[#111827]/50 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-purple-500/30 transition-all duration-300 group cursor-pointer">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Continue Learning</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Resume your learning journey where you left off with personalized recommendations.
              </p>
            </div>
          </div>

          {/* Recent Activity Section */}
          <div className="mt-20">
            <h2 className="text-2xl font-bold text-white mb-8">Recent Activity</h2>
            <div className="bg-[#111827]/50 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-gray-400">No recent activity yet. Start by uploading your first document!</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}