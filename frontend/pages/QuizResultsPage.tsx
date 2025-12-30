import { Trophy, RotateCcw, Home, Brain, CheckCircle, XCircle } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'
import Footer from '../components/layout/Footer'

interface DetailedResult {
  questionId: number
  question: string
  userAnswer: string
  correctAnswer: string
  isCorrect: boolean
  explanation: string
}

export default function QuizResultsPage() {
  const navigate = useNavigate()
  const location = useLocation()
  
  // Handle both old format (simple score) and new format (AI analysis)
  const {
    score = 8,
    total = 10,
    totalQuestions = 10,
    correctAnswers = 8,
    subject = 'Mathematics',
    topic = 'General',
    percentage = Math.round((score / total) * 100),
    performance = 'Good',
    aiFeedback = 'Great effort! Keep practicing to improve your understanding.',
    detailedResults = [],
    analyzedAt,
  } = location.state || {}

  const finalScore = score || correctAnswers || 0
  const finalTotal = total || totalQuestions || 10
  const finalPercentage = percentage || Math.round((finalScore / finalTotal) * 100)

  let grade = 'F'
  let message = 'Keep practicing!'
  let color = 'text-red-400'
  
  if (finalPercentage >= 90) {
    grade = 'A'
    message = 'Outstanding performance!'
    color = 'text-green-400'
  } else if (finalPercentage >= 80) {
    grade = 'B'
    message = 'Great job!'
    color = 'text-blue-400'
  } else if (finalPercentage >= 70) {
    grade = 'C'
    message = 'Good effort!'
    color = 'text-yellow-400'
  } else if (finalPercentage >= 60) {
    grade = 'D'
    message = 'You passed!'
    color = 'text-orange-400'
  }
  return (
    <div className="min-h-screen w-full bg-[#050914] text-white font-sans selection:bg-purple-500/30 flex flex-col">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#050914] via-[#090c1f] to-[#0d1025]" />
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-2xl mx-auto p-6 flex-1 flex items-center justify-center">
        <div className="bg-[#0a0f20]/90 backdrop-blur-xl border border-white/5 rounded-[32px] p-10 shadow-[0_0_50px_rgba(139,92,246,0.15)] text-center overflow-hidden relative w-full">
          {/* Confetti/Glow Effect */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-gradient-to-b from-purple-500/20 to-transparent blur-2xl" />

          <div className="relative z-10">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-yellow-400/20 to-orange-500/20 flex items-center justify-center border border-yellow-500/30 shadow-[0_0_30px_rgba(234,179,8,0.2)]">
              <Trophy className="w-12 h-12 text-yellow-400" />
            </div>

            <h1 className="text-3xl font-bold mb-2">Quiz Completed!</h1>
            <p className="text-blue-200/60 mb-2">{subject} - {topic}</p>
            {analyzedAt && (
              <p className="text-xs text-gray-500 mb-6 flex items-center justify-center gap-1">
                <Brain className="w-3 h-3" />
                AI Analysis Complete
              </p>
            )}

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <p className="text-sm text-gray-400 mb-1">Score</p>
                <p className="text-2xl font-bold text-white">
                  {finalScore}/{finalTotal}
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <p className="text-sm text-gray-400 mb-1">Grade</p>
                <p className={`text-2xl font-bold ${color}`}>{grade}</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <p className="text-sm text-gray-400 mb-1">Percentage</p>
                <p className="text-2xl font-bold text-white">{finalPercentage}%</p>
              </div>
            </div>

            {/* AI Performance Assessment */}
            {performance && (
              <div className="mb-6 p-4 rounded-2xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20">
                <p className="text-sm text-purple-300 mb-1">Performance Level</p>
                <p className="text-lg font-semibold text-white">{performance}</p>
              </div>
            )}

            {/* AI Feedback */}
            {aiFeedback && (
              <div className="mb-8 p-6 rounded-2xl bg-white/5 border border-white/10 text-left">
                <div className="flex items-center gap-2 mb-3">
                  <Brain className="w-5 h-5 text-purple-400" />
                  <h3 className="font-semibold text-white">AI Feedback</h3>
                </div>
                <p className="text-gray-300 leading-relaxed">{aiFeedback}</p>
              </div>
            )}

            <p className={`text-xl font-medium mb-8 ${color}`}>{message}</p>

            {/* Detailed Results */}
            {detailedResults && detailedResults.length > 0 && (
              <div className="mb-8 text-left">
                <h3 className="text-lg font-semibold text-white mb-4 text-center">Question Review</h3>
                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {detailedResults.map((result: DetailedResult, index: number) => (
                    <div
                      key={result.questionId}
                      className={`p-4 rounded-xl border ${
                        result.isCorrect 
                          ? 'bg-green-500/10 border-green-500/30' 
                          : 'bg-red-500/10 border-red-500/30'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {result.isCorrect ? (
                          <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <p className="text-sm text-white font-medium mb-1">
                            Question {index + 1}
                          </p>
                          <p className="text-xs text-gray-400 mb-2 line-clamp-2">
                            {result.question}
                          </p>
                          <div className="flex gap-4 text-xs">
                            <span className={result.isCorrect ? 'text-green-300' : 'text-red-300'}>
                              Your: {result.userAnswer}
                            </span>
                            {!result.isCorrect && (
                              <span className="text-green-300">
                                Correct: {result.correctAnswer}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => navigate('/quiz')}
                className="flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-bold bg-white/10 text-white hover:bg-white/20 transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
                Try Another
              </button>

              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center justify-center gap-2 px-8 py-3 rounded-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:scale-105 transition-transform"
              >
                <Home className="w-5 h-5" />
                Dashboard
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
