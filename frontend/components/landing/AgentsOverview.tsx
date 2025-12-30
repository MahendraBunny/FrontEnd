import { motion } from 'framer-motion'
import { Bot, BookOpen, BarChart, UserCheck, ArrowRight } from 'lucide-react'

export function AgentsOverview() {
  const agents = [
    {
      id: 'tutor-agent',
      name: 'Tutor Agent',
      desc: 'Explains concepts in simple language and teaches interactively.',
      icon: Bot,
      color: 'from-blue-400 to-cyan-400',
      bg: 'group-hover:shadow-blue-500/20',
    },
    {
      id: 'quiz-agent',
      name: 'Quiz Agent',
      desc: 'Generates quizzes and evaluates answers instantly.',
      icon: BookOpen,
      color: 'from-purple-400 to-pink-400',
      bg: 'group-hover:shadow-purple-500/20',
    },
    {
      id: 'progress-agent',
      name: 'Progress Agent',
      desc: 'Tracks progress, identifies weaknesses, builds study paths.',
      icon: BarChart,
      color: 'from-cyan-400 to-blue-500',
      bg: 'group-hover:shadow-cyan-500/20',
    },
    {
      id: 'mentor-agent',
      name: 'Mentor Agent',
      desc: 'Gives advice, motivation, and personalized strategies.',
      icon: UserCheck,
      color: 'from-indigo-400 to-purple-500',
      bg: 'group-hover:shadow-indigo-500/20',
    },
  ]
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
      })
    }
  }
  return (
    <section className="py-24 bg-[#0A0F1F] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Meet Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
              AI Agents
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A team of specialized autonomous agents working together to ensure
            your success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {agents.map((agent, index) => (
            <motion.div
              key={agent.id}
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * 0.1,
              }}
              onClick={() => scrollToSection(agent.id)}
              className={`
                group cursor-pointer relative
                bg-[#111827] p-6 rounded-2xl
                border border-white/5 hover:border-white/10
                transition-all duration-300 ease-out
                hover:scale-105 hover:shadow-xl ${agent.bg}
              `}
            >
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${agent.color} flex items-center justify-center mb-6 shadow-lg`}
              >
                <agent.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-xl font-bold text-white mb-3">
                {agent.name}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {agent.desc}
              </p>

              <div className="flex items-center text-sm font-medium text-white/60 group-hover:text-white transition-colors">
                <span>Learn more</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
