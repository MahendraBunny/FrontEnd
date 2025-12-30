import { useState, useEffect } from 'react'
import { Clock, Loader2, AlertCircle } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import Footer from '../components/layout/Footer'
import SimpleApiService from '../services/simple-api'

interface QuizQuestion {
  id: number
  question: string
  options: Array<{
    id: string
    text: string
  }>
  correctAnswer: string
  explanation?: string
}

export default function QuizQuestionsPage() {
  const { subject, topic } = useParams<{ subject: string; topic: string }>()
  const navigate = useNavigate()
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [timeLeft, setTimeLeft] = useState(15 * 60) // 15 minutes in seconds
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [quizStarted, setQuizStarted] = useState(false)

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const decodedSubject = subject ? decodeURIComponent(subject) : 'General'
  const decodedTopic = topic ? decodeURIComponent(topic) : 'General'

  // Generate AI questions on component mount
  useEffect(() => {
    const generateAIQuestions = async () => {
      try {
        setLoading(true)
        setError(null)
        
        console.log('🧠 Generating AI quiz questions...')
        const response = await SimpleApiService.generateQuiz(decodedSubject, decodedTopic, 10, 'medium')
        
        if (response.success && response.data?.questions) {
          setQuestions(response.data.questions)
          console.log(`✅ Generated ${response.data.questions.length} AI questions`)
        } else {
          throw new Error(response.message || 'Failed to generate questions')
        }
      } catch (error) {
        console.error('❌ Failed to generate AI questions:', error)
        setError('Failed to generate quiz questions. Please try again.')
        
        // Fallback to basic questions
        const fallbackQuestions: QuizQuestion[] = Array.from({ length: 10 }).map((_, i) => ({
          id: i + 1,
          question: `Question ${i + 1} on ${decodedTopic}: What is a key concept related to this topic in ${decodedSubject}?`,
          options: [
            { id: 'A', text: `Primary concept of ${decodedTopic} in ${decodedSubject}` },
            { id: 'B', text: `Secondary aspect of ${decodedTopic}` },
            { id: 'C', text: `Alternative approach to ${decodedTopic}` },
            { id: 'D', text: `Unrelated concept to ${decodedTopic}` }
          ],
          correctAnswer: 'A',
          explanation: `The primary concept is most relevant to ${decodedTopic} in the context of ${decodedSubject}.`
        }))
        setQuestions(fallbackQuestions)
      } finally {
        setLoading(false)
      }
    }

    if (decodedSubject && decodedTopic) {
      generateAIQuestions()
    }
  }, [decodedSubject, decodedTopic])

  // Timer countdown
  useEffect(() => {
    if (!quizStarted || timeLeft <= 0) return

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSubmit() // Auto-submit when time runs out
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [quizStarted, timeLeft])

  // Start quiz after questions are loaded
  useEffect(() => {
    if (questions.length > 0 && !loading) {
      setQuizStarted(true)
    }
  }, [questions, loading])

  const handleOptionSelect = (questionId: number, optionId: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }))
  }

  const handleSubmit = async () => {
    try {
      // Analyze results with AI
      const response = await SimpleApiService.analyzeQuizResults(
        decodedSubject, 
        decodedTopic, 
        answers, 
        questions
      )
      
      if (response.success && response.data) {
        navigate('/quiz/results', {
          state: {
            ...response.data,
            subject: decodedSubject,
            topic: decodedTopic,
          },
        })
      } else {
        // Fallback to simple calculation
        let score = 0
        questions.forEach((q) => {
          if (answers[q.id] === q.correctAnswer) score++
        })
        navigate('/quiz/results', {
          state: {
            score,
            total: questions.length,
            subject: decodedSubject,
            topic: decodedTopic,
          },
        })
      }
    } catch (error) {
      console.error('❌ Failed to analyze quiz:', error)
      // Fallback to simple calculation
      let score = 0
      questions.forEach((q) => {
        if (answers[q.id] === q.correctAnswer) score++
      })
      navigate('/quiz/results', {
        state: {
          score,
          total: questions.length,
          subject: decodedSubject,
          topic: decodedTopic,
        },
      })
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen w-full bg-[#050914] text-white font-sans selection:bg-purple-500/30">
        {/* Background Gradients */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#050914] via-[#090c1f] to-[#0d1025]" />
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full" />
        </div>

        <div className="relative z-10 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <Loader2 className="w-12 h-12 text-purple-400 animate-spin mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Generating AI Quiz Questions</h2>
            <p className="text-gray-400">Creating personalized questions for {decodedTopic} in {decodedSubject}...</p>
          </div>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen w-full bg-[#050914] text-white font-sans selection:bg-purple-500/30">
        {/* Background Gradients */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#050914] via-[#090c1f] to-[#0d1025]" />
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full" />
        </div>

        <div className="relative z-10 flex items-center justify-center min-h-screen">
          <div className="text-center max-w-md">
            <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Quiz Generation Error</h2>
            <p className="text-gray-400 mb-6">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 rounded-xl font-medium bg-purple-600 text-white hover:bg-purple-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  // No questions available
  if (questions.length === 0) {
    return (
      <div className="min-h-screen w-full bg-[#050914] text-white font-sans selection:bg-purple-500/30">
        {/* Background Gradients */}
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#050914] via-[#090c1f] to-[#0d1025]" />
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full" />
        </div>

        <div className="relative z-10 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <AlertCircle className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">No Questions Available</h2>
            <p className="text-gray-400">Unable to generate questions for this topic.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full bg-[#050914] text-white font-sans selection:bg-purple-500/30">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#050914] via-[#090c1f] to-[#0d1025]" />
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto p-6 pb-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-2xl font-bold">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                  {decodedSubject}
                </span>
              </h1>
              <p className="text-gray-400 text-sm">
                {decodedTopic} • Question {currentQuestion + 1} of {questions.length}
                {questions[0]?.explanation && (
                  <span className="ml-2 px-2 py-1 text-xs bg-green-500/20 text-green-400 rounded-full">
                    AI Generated
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
            <Clock className={`w-4 h-4 ${timeLeft < 60 ? 'text-red-400' : 'text-purple-400'}`} />
            <span className={`text-sm font-medium ${timeLeft < 60 ? 'text-red-100' : 'text-blue-100'}`}>
              {formatTime(timeLeft)}
            </span>
          </div>
        </div>

        {/* Question */}
        <div className="mb-8">
          <h2 className="text-xl font-medium text-white leading-relaxed">
            {questions[currentQuestion].question}
          </h2>
        </div>

        {/* Options */}
        <div className="space-y-4 mb-12">
          {questions[currentQuestion].options.map((option) => (
            <button
              key={option.id}
              onClick={() => handleOptionSelect(questions[currentQuestion].id, option.id)}
              className={`w-full p-6 rounded-2xl border text-left transition-all duration-200 flex items-start gap-4 group ${
                answers[questions[currentQuestion].id] === option.id 
                  ? 'bg-purple-600/20 border-purple-500/50 shadow-[0_0_15px_rgba(139,92,246,0.2)]' 
                  : 'bg-[#0a0f20]/60 border-white/10 hover:bg-[#0a0f20]/80 hover:border-white/20'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors flex-shrink-0 mt-1 ${
                  answers[questions[currentQuestion].id] === option.id 
                    ? 'bg-purple-500 border-purple-500 text-white' 
                    : 'bg-transparent border-white/30 text-white/70 group-hover:border-white/50'
                }`}
              >
                {option.id}
              </div>
              <span className={`text-base leading-relaxed ${
                answers[questions[currentQuestion].id] === option.id ? 'text-white' : 'text-gray-300'
              }`}>
                {option.text}
              </span>
            </button>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={() => setCurrentQuestion((prev) => Math.max(0, prev - 1))}
            disabled={currentQuestion === 0}
            className={`px-6 py-3 rounded-xl font-medium transition-colors ${
              currentQuestion === 0 
                ? 'bg-white/5 text-white/30 cursor-not-allowed' 
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            Previous
          </button>

          {currentQuestion === questions.length - 1 ? (
            <button
              onClick={handleSubmit}
              className="px-8 py-3 rounded-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:scale-105 transition-transform"
            >
              Submit Quiz
            </button>
          ) : (
            <button
              onClick={() => setCurrentQuestion((prev) => Math.min(questions.length - 1, prev + 1))}
              className="px-6 py-3 rounded-xl font-medium bg-purple-600 text-white hover:bg-purple-700 transition-colors"
            >
              Next
            </button>
          )}
        </div>
      </div>

      <Footer />
    </div>
  )
}
