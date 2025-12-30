import { Navigation } from '../components/layout/Navigation'
import Footer from '../components/layout/Footer'
import { GridPattern } from '../components/ui/GeometricShapes'
import { Cpu, Network, Zap, Bot, BookOpen, BarChart } from 'lucide-react'

export default function WhatIsAgenticAIPage() {
  return (
    <div className="min-h-screen bg-[#0A0F1F] font-sans text-white">
      <Navigation />

      <main className="pt-32 pb-20 relative">
        <GridPattern />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight">
              What is{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
                Agentic AI?
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
              Beyond chatbots. Autonomous systems that think, plan, and act to
              ensure your success.
            </p>
          </div>

          <div className="space-y-20">
            <section className="bg-[#111827]/50 backdrop-blur-sm p-8 rounded-2xl border border-white/10 relative">
              <div className="absolute top-0 right-0 p-4">
                <Cpu className="w-12 h-12 text-purple-500 opacity-20" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-4">Definition</h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                <strong>Agentic AI</strong> refers to artificial intelligence
                systems that possess a degree of autonomy and agency. Unlike
                passive AI tools (like standard chatbots) that wait for user
                prompts, agentic systems can:
                <ul className="list-disc pl-6 mt-4 space-y-2 text-gray-400">
                  <li>Perceive their environment (your learning progress)</li>
                  <li>Reason about goals (your mastery of a subject)</li>
                  <li>Formulate plans (a custom study schedule)</li>
                  <li>Take action (assigning specific quizzes or resources)</li>
                </ul>
              </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <section className="bg-[#111827]/50 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                <Network className="w-8 h-8 text-purple-400 mb-4" />
                <h2 className="text-xl font-bold text-white mb-4">
                  How It Works
                </h2>
                <p className="text-gray-400 leading-relaxed">
                  In our Smart LMS, multiple specialized agents collaborate. The{' '}
                  <strong>Quiz Agent</strong> might detect a weakness in
                  Algebra. It communicates this to the{' '}
                  <strong>Tutor Agent</strong>, which then prepares a specific
                  remedial lesson, while the <strong>Progress Agent</strong>{' '}
                  adjusts your estimated completion date.
                </p>
              </section>

              <section className="bg-[#111827]/50 backdrop-blur-sm p-8 rounded-2xl border border-white/10">
                <Zap className="w-8 h-8 text-blue-400 mb-4" />
                <h2 className="text-xl font-bold text-white mb-4">
                  Why It Matters
                </h2>
                <p className="text-gray-400 leading-relaxed">
                  Traditional learning is linear and static. Agentic AI makes
                  learning dynamic and personalized. It's like having a private
                  tutor, a career coach, and a data analyst dedicated entirely
                  to your education, working 24/7.
                </p>
              </section>
            </div>

            <section className="text-center pt-8">
              <h2 className="text-2xl font-bold text-white mb-8">
                The Multi-Agent Advantage
              </h2>
              <div className="relative h-64 bg-[#111827] rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>

                {/* Simple visualization of connected nodes */}
                <div className="relative z-10 flex items-center justify-center gap-12">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center mb-2 animate-pulse">
                      <Bot className="w-8 h-8 text-blue-400" />
                    </div>
                    <span className="text-xs font-medium text-blue-400">
                      TUTOR
                    </span>
                  </div>

                  <div className="h-[2px] w-16 bg-gradient-to-r from-blue-500 to-purple-500 opacity-50"></div>

                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-purple-500/10 flex items-center justify-center mb-2 animate-pulse">
                      <BookOpen className="w-8 h-8 text-purple-400" />
                    </div>
                    <span className="text-xs font-medium text-purple-400">
                      QUIZ
                    </span>
                  </div>

                  <div className="h-[2px] w-16 bg-gradient-to-r from-purple-500 to-cyan-500 opacity-50"></div>

                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full bg-cyan-500/10 flex items-center justify-center mb-2 animate-pulse">
                      <BarChart className="w-8 h-8 text-cyan-400" />
                    </div>
                    <span className="text-xs font-medium text-cyan-400">
                      PROGRESS
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
