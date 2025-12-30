import { useEffect, useState, useRef } from 'react'
import {
  Search,
  Bell,
  User,
  Cpu,
  ChevronDown,
  Send,
  Plus,
  FileText,
  BrainCircuit,
  PlayCircle,
  Settings,
  LogOut,
  HelpCircle,
  Sparkles,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/layout/Footer'
// --- Types ---
type DropdownState = 'agents' | 'notifications' | 'profile' | null
// --- Components ---
// 1. Navigation Bar
const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState<DropdownState>(null)
  const navRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  
  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])
  
  const toggleDropdown = (name: DropdownState) => {
    setActiveDropdown(activeDropdown === name ? null : name)
  }

  const handleLogout = () => {
    // Clear any stored auth data
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    // Navigate to landing page
    navigate('/')
  }
  
  return (
    <nav
      ref={navRef}
      className="relative z-50 flex items-center justify-between px-6 py-4 mb-8"
    >
      {/* Left: Logo */}
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-3 hover:opacity-80 transition-opacity"
      >
        <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.4)]">
          <Cpu className="w-7 h-7 text-purple-400" />
          <div className="absolute inset-0 rounded-2xl bg-purple-500/20 blur-lg -z-10" />
        </div>
        <span className="text-2xl font-bold tracking-wide text-white">
          Smart{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
            LMS
          </span>
        </span>
      </button>

      {/* Middle: Search Bar */}
      <div className="flex-1 max-w-2xl mx-8">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-blue-400/70 group-focus-within:text-blue-400 transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-11 pr-4 py-3 rounded-[20px] bg-[#0d1225]/80 border border-white/10 text-blue-100 placeholder-blue-400/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 backdrop-blur-md transition-all shadow-lg"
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
            className={`relative p-3 rounded-full transition-all duration-300 border ${activeDropdown === 'notifications' ? 'bg-purple-600/20 border-purple-500 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.4)]' : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20'}`}
          >
            <Bell className="w-6 h-6" />
            <span className="absolute top-2 right-2.5 w-2 h-2 bg-purple-400 rounded-full shadow-[0_0_8px_rgba(192,132,252,0.8)] animate-pulse" />
          </button>

          {activeDropdown === 'notifications' && (
            <div className="absolute top-full right-0 mt-3 w-80 rounded-[24px] bg-[#0a0f20]/95 backdrop-blur-xl border border-purple-500/30 shadow-[0_0_30px_rgba(168,85,247,0.2)] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="p-4 border-b border-white/5">
                <h3 className="text-purple-200 font-semibold">Notifications</h3>
              </div>
              <div className="p-2 space-y-1">
                {[
                  {
                    title: 'You completed a streak',
                    time: 'Today',
                    icon: Sparkles,
                    color: 'text-yellow-400',
                  },
                  {
                    title: 'Continue Module 3',
                    time: 'Tomorrow',
                    icon: PlayCircle,
                    color: 'text-blue-400',
                  },
                  {
                    title: '2 quizzes pending',
                    time: 'Reminder',
                    icon: FileText,
                    color: 'text-pink-400',
                  },
                ].map((notif, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 px-4 py-3 rounded-2xl hover:bg-purple-500/10 transition-colors cursor-pointer"
                  >
                    <notif.icon className={`w-5 h-5 mt-0.5 ${notif.color}`} />
                    <div>
                      <p className="text-gray-200 text-sm font-medium">
                        {notif.title}
                      </p>
                      <p className="text-gray-500 text-xs mt-0.5">
                        {notif.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => toggleDropdown('profile')}
            className={`flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-full transition-all duration-300 border ${activeDropdown === 'profile' ? 'bg-white/10 border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.1)]' : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'}`}
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 p-[2px]">
              <div className="w-full h-full rounded-full bg-[#0d1025] flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${activeDropdown === 'profile' ? 'rotate-180' : ''}`}
            />
          </button>

          {activeDropdown === 'profile' && (
            <div className="absolute top-full right-0 mt-3 w-64 rounded-[24px] bg-[#0a0f20]/95 backdrop-blur-xl border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.05)] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="p-2">
                {[
                  {
                    label: 'Profile',
                    icon: User,
                    path: '/profile',
                  },
                  {
                    label: 'Settings',
                    icon: Settings,
                    path: '/settings',
                  },
                  {
                    label: 'Help Center',
                    icon: HelpCircle,
                    path: '/help',
                  },
                  {
                    label: 'Logout',
                    icon: LogOut,
                    danger: true,
                    action: handleLogout,
                  },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => {
                      if (item.action) {
                        item.action()
                      } else if (item.path) {
                        navigate(item.path)
                      }
                      setActiveDropdown(null)
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-left transition-colors ${item.danger ? 'text-red-400 hover:bg-red-500/10' : 'text-gray-300 hover:bg-white/10'}`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}
// 3. AI Assistant Panel
const AIAssistant = () => (
  <div className="mb-12 rounded-[28px] p-1 bg-gradient-to-r from-purple-500/30 via-blue-500/30 to-cyan-500/30 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
    <div className="bg-[#0a0f20]/90 backdrop-blur-xl rounded-[26px] p-8 relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="w-6 h-6 text-purple-400" />
          <h2 className="text-2xl font-bold text-white">AI Assistant</h2>
        </div>

        <div className="relative mb-6">
          <input
            type="text"
            placeholder="Type your question here..."
            className="w-full bg-[#131b35] border border-white/10 rounded-[20px] py-4 pl-6 pr-16 text-white placeholder-blue-300/30 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all shadow-inner"
          />
          <button className="absolute right-2 top-2 bottom-2 aspect-square rounded-[14px] bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(139,92,246,0.4)] hover:scale-105 transition-transform active:scale-95">
            <Send className="w-5 h-5" />
          </button>
        </div>

        <div className="flex flex-wrap gap-3">
          {['How do I start?', 'Show my progress', 'Recommend a course'].map(
            (chip) => (
              <button
                key={chip}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-blue-200 hover:bg-white/10 hover:border-blue-400/50 transition-all"
              >
                {chip}
              </button>
            ),
          )}
        </div>
      </div>
    </div>
  </div>
)
// 4. Action Cards
const ActionCards = () => {
  const navigate = useNavigate()
  const cards = [
    {
      title: 'Upload PDF',
      icon: Plus,
      color: 'from-pink-500 to-rose-500',
      glow: 'group-hover:shadow-[0_0_30px_rgba(236,72,153,0.3)]',
      action: () => navigate('/upload'),
    },
    {
      title: 'AI Tutor',
      icon: FileText,
      color: 'from-orange-500 to-amber-500',
      glow: 'group-hover:shadow-[0_0_30px_rgba(249,115,22,0.3)]',
      action: () => navigate('/tutor'),
    },
    {
      title: 'Generate Quiz',
      icon: BrainCircuit,
      color: 'from-purple-500 to-violet-500',
      glow: 'group-hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]',
      action: () => navigate('/quiz'),
    },
    {
      title: 'Continue Learning',
      icon: PlayCircle,
      color: 'from-cyan-500 to-blue-500',
      glow: 'group-hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]',
      action: () => {},
    },
  ]
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <button
          key={card.title}
          onClick={card.action}
          style={{
            animationDelay: `${300 + index * 100}ms`,
          }}
          className={`group relative h-48 rounded-[28px] bg-[#0a0f20]/60 border border-white/5 p-6 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:bg-[#0a0f20]/80 active:scale-[0.98] ${card.glow} animate-in fade-in slide-in-from-bottom-4 duration-700`}
        >
          {/* Background Gradient Blob */}
          <div
            className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${card.color} opacity-10 blur-2xl rounded-full group-hover:opacity-20 transition-opacity duration-500`}
          />

          <div
            className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${card.color} p-[1px] shadow-lg`}
          >
            <div className="w-full h-full rounded-2xl bg-[#0d1025] flex items-center justify-center">
              <card.icon className="w-7 h-7 text-white" />
            </div>
          </div>

          <div className="text-left">
            <h3 className="text-xl font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 transition-all">
              {card.title}
            </h3>
            <div className="h-1 w-12 rounded-full bg-gradient-to-r from-white/20 to-transparent group-hover:w-full group-hover:from-white/40 transition-all duration-500" />
          </div>
        </button>
      ))}
    </div>
  )
}
// --- Main Page Component ---
export default function Dashboard() {
  return (
    <div className="min-h-screen w-full bg-[#050914] text-white font-sans selection:bg-purple-500/30">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#050914] via-[#090c1f] to-[#0d1025]" />
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1600px] mx-auto p-6">
        <Navbar />

        <main className="px-6 pb-20">
          <AIAssistant />
          <ActionCards />
        </main>
      </div>

      <Footer />
    </div>
  )
}
