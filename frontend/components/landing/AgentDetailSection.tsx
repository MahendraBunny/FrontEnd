import { Check } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface AgentDetailProps {
  id: string
  title: string
  description: string
  features: string[]
  icon: LucideIcon
  imageDirection: 'left' | 'right'
  color: 'blue' | 'violet' | 'cyan' | 'indigo'
}
export function AgentDetailSection({
  id,
  title,
  description,
  features,
  icon: Icon,
  imageDirection,
  color,
}: AgentDetailProps) {
  const colorMap = {
    blue: {
      text: 'text-blue-400',
      bg: 'bg-blue-500',
      gradient: 'from-blue-500 to-cyan-500',
    },
    violet: {
      text: 'text-purple-400',
      bg: 'bg-purple-500',
      gradient: 'from-purple-500 to-pink-500',
    },
    cyan: {
      text: 'text-cyan-400',
      bg: 'bg-cyan-500',
      gradient: 'from-cyan-500 to-blue-500',
    },
    indigo: {
      text: 'text-indigo-400',
      bg: 'bg-indigo-500',
      gradient: 'from-indigo-500 to-purple-500',
    },
  }
  const theme = colorMap[color]
  return (
    <section id={id} className="py-24 bg-[#0A0F1F] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`flex flex-col lg:flex-row gap-16 items-center ${imageDirection === 'right' ? '' : 'lg:flex-row-reverse'}`}
        >
          {/* Content Side */}
          <div className="flex-1">
            <h2 className="text-4xl font-bold text-white mb-6">{title}</h2>

            <p className="text-xl text-gray-400 mb-8 leading-relaxed">
              {description}
            </p>

            <ul className="space-y-4">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <div
                    className={`mt-1 mr-4 p-1 rounded-full ${theme.bg} bg-opacity-20`}
                  >
                    <Check className={`w-3 h-3 ${theme.text}`} />
                  </div>
                  <span className="text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Visual Side */}
          <div className="flex-1 w-full">
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Main Container */}
              <div className="absolute inset-0 bg-[#111827] rounded-3xl border border-white/5 shadow-2xl flex items-center justify-center overflow-hidden">
                {/* Background Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${theme.gradient} opacity-10`}
                ></div>

                {/* Icon */}
                <div
                  className={`relative z-10 w-32 h-32 rounded-2xl bg-gradient-to-br ${theme.gradient} flex items-center justify-center shadow-lg shadow-black/20 animate-float`}
                >
                  <Icon className="w-16 h-16 text-white" />
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-white/5 rounded-full animate-spin-slow"></div>
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 border border-white/5 rounded-full animate-spin-slow"
                  style={{
                    animationDirection: 'reverse',
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
