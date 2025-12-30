import { useEffect } from 'react'
import { Send, Bot, User } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/layout/Footer'

export default function TutorPage() {
  const navigate = useNavigate()
  
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  return (
    <div className="min-h-screen w-full bg-[#050914] text-white font-sans selection:bg-purple-500/30">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#050914] via-[#090c1f] to-[#0d1025]" />
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto p-6 min-h-screen flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <h1 className="text-3xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              AI Tutor
            </span>
          </h1>
        </div>

        {/* Chat Interface */}
        <div className="flex-1 bg-[#0a0f20]/90 backdrop-blur-xl border border-white/5 rounded-[28px] p-6 flex flex-col shadow-[0_0_30px_rgba(139,92,246,0.1)] overflow-hidden mb-8">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto space-y-6 pr-4 mb-6 custom-scrollbar">
            {/* AI Message */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-2xl bg-purple-500/20 flex items-center justify-center flex-shrink-0 border border-purple-500/30">
                <Bot className="w-6 h-6 text-purple-400" />
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-none p-4 max-w-[80%]">
                <p className="text-blue-100 leading-relaxed">
                  Hello Jaswanth! I'm your AI Tutor. I can help you with any
                  subject, explain complex concepts, or help you prepare for
                  your quizzes. What would you like to learn today?
                </p>
              </div>
            </div>

            {/* User Message */}
            <div className="flex gap-4 flex-row-reverse">
              <div className="w-10 h-10 rounded-2xl bg-blue-500/20 flex items-center justify-center flex-shrink-0 border border-blue-500/30">
                <User className="w-6 h-6 text-blue-400" />
              </div>
              <div className="bg-blue-600/20 border border-blue-500/30 rounded-2xl rounded-tr-none p-4 max-w-[80%]">
                <p className="text-white leading-relaxed">
                  Can you explain quantum entanglement in simple terms?
                </p>
              </div>
            </div>

            {/* AI Message */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-2xl bg-purple-500/20 flex items-center justify-center flex-shrink-0 border border-purple-500/30">
                <Bot className="w-6 h-6 text-purple-400" />
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-none p-4 max-w-[80%]">
                <p className="text-blue-100 leading-relaxed mb-3">
                  Absolutely! Imagine you have two magic dice. 🎲🎲
                </p>
                <p className="text-blue-100 leading-relaxed mb-3">
                  Normally, if you roll two dice separately, the result of one
                  doesn't affect the other. But with{' '}
                  <span className="text-purple-400 font-semibold">
                    quantum entanglement
                  </span>
                  , these dice are linked in a special way.
                </p>
                <p className="text-blue-100 leading-relaxed">
                  No matter how far apart they are—even if one is on Earth and
                  the other is on Mars—if you roll a 6 on one, the other will
                  instantly show a matching result (based on how they were
                  linked). They act as a single system, sharing information
                  faster than light could travel between them!
                </p>
              </div>
            </div>
          </div>

          {/* Input Area */}
          <div className="relative">
            <input
              type="text"
              placeholder="Ask anything..."
              className="w-full bg-[#131b35] border border-white/10 rounded-[20px] py-4 pl-6 pr-16 text-white placeholder-blue-300/30 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all shadow-inner"
            />
            <button className="absolute right-2 top-2 bottom-2 aspect-square rounded-[14px] bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white shadow-[0_0_15px_rgba(139,92,246,0.4)] hover:scale-105 transition-transform active:scale-95">
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
