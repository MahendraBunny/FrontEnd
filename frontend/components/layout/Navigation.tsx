import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Menu, X, Bot, BookOpen, BarChart, UserCheck, Cpu } from 'lucide-react'
import { Button } from '../ui/Button'
import { motion, AnimatePresence } from 'framer-motion'

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isAgentsOpen, setIsAgentsOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const scrollToSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        const element = document.getElementById(id)
        if (element)
          element.scrollIntoView({
            behavior: 'smooth',
          })
      }, 100)
    } else {
      const element = document.getElementById(id)
      if (element)
        element.scrollIntoView({
          behavior: 'smooth',
        })
    }
    setIsMobileMenuOpen(false)
    setIsAgentsOpen(false)
  }

  const agents = [
    {
      name: 'Tutor Agent',
      id: 'tutor-agent',
      icon: Bot,
      color: 'text-blue-400',
    },
    {
      name: 'Quiz Agent',
      id: 'quiz-agent',
      icon: BookOpen,
      color: 'text-purple-400',
    },
    {
      name: 'Progress Agent',
      id: 'progress-agent',
      icon: BarChart,
      color: 'text-cyan-400',
    },
    {
      name: 'Mentor Agent',
      id: 'mentor-agent',
      icon: UserCheck,
      color: 'text-indigo-400',
    },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy/95 backdrop-blur-md border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo & Left Nav */}
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/20">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="font-bold text-lg tracking-tight text-white">
                Smart LMS
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <Link
                to="/"
                className="text-sm font-medium text-gray-300 hover:text-white hover:shadow-glow transition-all"
              >
                Home
              </Link>
              <Link
                to="/what-is-agentic-ai"
                className="text-sm font-medium text-gray-300 hover:text-white hover:shadow-glow transition-all"
              >
                About
              </Link>

              {/* Agents Dropdown */}
              <div className="relative group">
                <button
                  className="flex items-center gap-1 text-sm font-medium text-gray-300 hover:text-white transition-all outline-none"
                  onClick={() => setIsAgentsOpen(!isAgentsOpen)}
                  onBlur={() => setTimeout(() => setIsAgentsOpen(false), 200)}
                >
                  Agents
                </button>

                <AnimatePresence>
                  {isAgentsOpen && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        y: 10,
                        scale: 0.95,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        y: 10,
                        scale: 0.95,
                      }}
                      transition={{
                        duration: 0.2,
                      }}
                      className="absolute top-full left-0 mt-4 w-64 bg-[#0A0F1F] rounded-xl shadow-xl border border-white/10 overflow-hidden p-2 z-50"
                    >
                      {agents.map((agent) => (
                        <button
                          key={agent.id}
                          onClick={() => scrollToSection(agent.id)}
                          className="w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg hover:bg-white/5 transition-colors group/item"
                        >
                          <div
                            className={`p-2 rounded-md bg-white/5 ${agent.color} group-hover/item:bg-white/10 transition-colors`}
                          >
                            <agent.icon className="w-4 h-4" />
                          </div>
                          <span className="text-sm font-medium text-gray-300 group-hover/item:text-white">
                            {agent.name}
                          </span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={() => scrollToSection('contact-section')}
                className="text-sm font-medium text-gray-300 hover:text-white hover:shadow-glow transition-all"
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Link to="/signin">
              <Button variant="ghost" size="sm">
                Login
              </Button>
            </Link>
            <Link to="/signup">
              <Button
                variant="gradient"
                size="sm"
                className="rounded-lg px-6"
              >
                Sign Up
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-gray-300 hover:bg-white/5 rounded-lg"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{
              opacity: 0,
              height: 0,
            }}
            animate={{
              opacity: 1,
              height: 'auto',
            }}
            exit={{
              opacity: 0,
              height: 0,
            }}
            className="md:hidden bg-[#0A0F1F] border-t border-white/10 overflow-hidden rounded-b-2xl mt-3"
          >
            <div className="px-4 py-6 space-y-4">
              <Link
                to="/"
                className="block text-base font-medium text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/what-is-agentic-ai"
                className="block text-base font-medium text-gray-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </Link>

              <div className="space-y-2 pl-4 border-l-2 border-white/10">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Agents
                </p>
                {agents.map((agent) => (
                  <button
                    key={agent.id}
                    onClick={() => scrollToSection(agent.id)}
                    className="block w-full text-left text-sm font-medium text-gray-300 py-2"
                  >
                    {agent.name}
                  </button>
                ))}
              </div>

              <button
                onClick={() => scrollToSection('contact-section')}
                className="block w-full text-left text-base font-medium text-gray-300"
              >
                Contact Us
              </button>

              <div className="pt-4 flex flex-col gap-3 border-t border-white/10">
                <Link to="/signin" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="ghost" fullWidth>
                    Login
                  </Button>
                </Link>
                <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button variant="gradient" fullWidth>
                    Sign Up
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
