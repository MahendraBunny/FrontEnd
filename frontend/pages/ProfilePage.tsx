import { useEffect } from 'react'
import {
  User,
  Mail,
  Calendar,
  BookOpen,
  Award,
  BarChart,
  Edit,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/layout/Footer'

export default function ProfilePage() {
  const navigate = useNavigate()
  
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  return (
    <div className="min-h-screen w-full bg-[#050914] text-white font-sans selection:bg-purple-500/30 flex flex-col">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#050914] via-[#090c1f] to-[#0d1025]" />
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto p-6 pb-20 flex-1">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <h1 className="text-3xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              My Profile
            </span>
          </h1>
        </div>

        {/* Profile Card */}
        <div className="bg-[#0a0f20]/90 backdrop-blur-xl border border-white/5 rounded-[32px] p-8 md:p-12 shadow-[0_0_40px_rgba(139,92,246,0.1)] relative overflow-hidden">
          {/* Decorative background */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-500/10 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />

          <div className="relative z-10 flex flex-col md:flex-row gap-10 items-start">
            {/* Avatar Section */}
            <div className="flex flex-col items-center gap-4 mx-auto md:mx-0">
              <div className="w-40 h-40 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 p-[3px] shadow-[0_0_30px_rgba(139,92,246,0.3)]">
                <div className="w-full h-full rounded-full bg-[#0d1025] flex items-center justify-center overflow-hidden">
                  <User className="w-20 h-20 text-white/80" />
                </div>
              </div>
              <button className="flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-sm font-medium">
                <Edit className="w-4 h-4" />
                Edit Profile
              </button>
            </div>

            {/* Details Section */}
            <div className="flex-1 w-full">
              <div className="mb-8 text-center md:text-left">
                <h2 className="text-3xl font-bold text-white mb-2">Jaswanth</h2>
                <p className="text-blue-200/60 text-lg">Student Account</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">
                      Email
                    </p>
                    <p className="text-white font-medium">
                      jaswanth@smartlms.com
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">
                      Joined
                    </p>
                    <p className="text-white font-medium">January 2024</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">
                      Courses
                    </p>
                    <p className="text-white font-medium">12 Enrolled</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center">
                    <Award className="w-5 h-5 text-yellow-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">
                      Quizzes
                    </p>
                    <p className="text-white font-medium">45 Completed</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-6 rounded-2xl bg-gradient-to-r from-purple-900/20 to-blue-900/20 border border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <BarChart className="w-6 h-6 text-blue-400" />
                    <span className="font-bold text-lg">Average Score</span>
                  </div>
                  <span className="text-2xl font-bold text-white">85%</span>
                </div>
                <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full w-[85%] bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
