import { motion } from 'framer-motion'
import {
  Brain,
  Book,
  BarChart2,
  FileText,
  MessageSquare,
} from 'lucide-react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import {
  FloatingSphere,
  FloatingOrb,
  GridPattern,
  ParticleField,
} from '../ui/GeometricShapes'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-[#0A0F1F]">
      <GridPattern />
      <ParticleField />

      {/* Background Glows */}
      <FloatingSphere
        className="top-20 right-[10%] w-96 h-96 bg-purple-600/20"
        delay={0}
      />
      <FloatingOrb
        className="bottom-20 left-[5%] w-64 h-64 bg-blue-600/20"
        delay={2}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              ease: 'easeOut',
            }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 tracking-tight">
              {/* Animated word-by-word appearance */}
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-block"
              >
                Agentic
              </motion.span>{' '}
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 animate-gradient-x"
              >
                AI
              </motion.span>{' '}
              <br />
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500"
              >
                Smart Learning
              </motion.span>{' '}
              <br />
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="inline-block"
              >
                Management
              </motion.span>{' '}
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.0 }}
                className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 animate-gradient-x"
              >
                System
              </motion.span>
            </h1>

            <p className="text-xl text-gray-400 mb-10 max-w-lg leading-relaxed">
              A new era of intelligent, personalized, autonomous learning.
              Experience education that adapts to you — not the other way
              around.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 max-w-md">
              <Input
                placeholder="Enter your email address"
                className="bg-[#111827]/80 border-white/10 rounded-lg"
              />
              <Button
                variant="gradient"
                className="whitespace-nowrap rounded-lg px-8"
              >
                Get Started
              </Button>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 1,
              delay: 0.2,
            }}
            className="relative h-[600px] flex items-center justify-center"
          >
            {/* Main Glowing Card */}
            <div className="relative w-96 h-96">
              {/* Soft outer glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full opacity-20 blur-[80px] animate-pulse-slow" />

              {/* The Card */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#1F2937] to-[#111827] rounded-[2rem] border border-white/10 shadow-2xl flex items-center justify-center overflow-hidden backdrop-blur-xl">
                {/* Inner gradient glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-blue-500/10" />

                {/* Central Brain Icon */}
                <div className="relative z-10 w-32 h-32 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/30 animate-float">
                  <Brain className="w-16 h-16 text-white" />
                </div>

                {/* Orbital Rings */}
                <div className="absolute inset-0 border border-white/5 rounded-full scale-150" />
                <div className="absolute inset-0 border border-white/5 rounded-full scale-[1.8]" />

                {/* Orbiting Icons */}
                <div className="absolute inset-0 animate-spin-slow">
                  <div className="absolute top-10 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="p-3 bg-[#1F2937] rounded-xl border border-white/10 shadow-lg transform -rotate-0">
                      <Book className="w-5 h-5 text-purple-400" />
                    </div>
                  </div>
                  <div className="absolute bottom-10 left-1/2 -translate-x-1/2 translate-y-1/2">
                    <div className="p-3 bg-[#1F2937] rounded-xl border border-white/10 shadow-lg transform -rotate-180">
                      <BarChart2 className="w-5 h-5 text-blue-400" />
                    </div>
                  </div>
                  <div className="absolute left-10 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="p-3 bg-[#1F2937] rounded-xl border border-white/10 shadow-lg transform -rotate-90">
                      <FileText className="w-5 h-5 text-cyan-400" />
                    </div>
                  </div>
                  <div className="absolute right-10 top-1/2 translate-x-1/2 -translate-y-1/2">
                    <div className="p-3 bg-[#1F2937] rounded-xl border border-white/10 shadow-lg transform rotate-90">
                      <MessageSquare className="w-5 h-5 text-pink-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
