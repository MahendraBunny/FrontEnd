import { motion } from 'framer-motion'
import { Cpu, Network, Share2 } from 'lucide-react'

export function IntroSection() {
  return (
    <section className="py-24 bg-[#0A0F1F] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            What is{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
              Agentic LMS
            </span>
            ?
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
            Unlike traditional LMS that are static repositories, Smart LMS uses{' '}
            <span className="text-white font-medium">autonomous AI agents</span>{' '}
            that actively work to ensure your success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: Cpu,
              title: 'Autonomous Agents',
              desc: 'Self-directed AI entities that proactively identify your needs and act without waiting for commands.',
              color: 'bg-blue-500',
            },
            {
              icon: Network,
              title: 'Multi-Agent System',
              desc: 'A collaborative network where Tutor, Quiz, and Mentor agents share data to optimize your path.',
              color: 'bg-purple-500',
            },
            {
              icon: Share2,
              title: 'Adaptive Learning',
              desc: 'Content that reshapes itself in real-time based on your performance, mood, and goals.',
              color: 'bg-cyan-500',
            },
          ].map((item, index) => (
            <motion.div
              key={index}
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
              className="bg-[#111827]/50 backdrop-blur-sm p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-all duration-300 hover:bg-[#111827]"
            >
              <div
                className={`w-12 h-12 rounded-xl ${item.color} bg-opacity-10 flex items-center justify-center mb-6`}
              >
                <item.icon
                  className={`w-6 h-6 ${item.color.replace('bg-', 'text-')}`}
                />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
