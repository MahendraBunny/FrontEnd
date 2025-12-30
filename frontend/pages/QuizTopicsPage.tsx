import { useEffect } from 'react'
import { BookOpen, ChevronRight } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import Footer from '../components/layout/Footer'

const topicsBySubject: Record<string, Array<{name: string, questions: number, duration: number}>> = {
  'Engineering Mathematics I': [
    { name: 'Fundamentals', questions: 10, duration: 15 },
    { name: 'Core Concepts', questions: 10, duration: 15 },
    { name: 'Advanced Topics', questions: 10, duration: 15 },
    { name: 'Applications', questions: 10, duration: 15 },
    { name: 'Problem Solving', questions: 10, duration: 15 },
  ],
  'Machine Learning': [
    { name: 'Introduction to ML', questions: 12, duration: 20 },
    { name: 'Supervised Learning', questions: 15, duration: 25 },
    { name: 'Unsupervised Learning', questions: 12, duration: 20 },
    { name: 'Neural Networks', questions: 18, duration: 30 },
    { name: 'Deep Learning', questions: 20, duration: 35 },
  ],
  'Database Management Systems': [
    { name: 'Database Fundamentals', questions: 10, duration: 15 },
    { name: 'SQL Queries', questions: 15, duration: 20 },
    { name: 'Normalization', questions: 12, duration: 18 },
    { name: 'Transactions', questions: 10, duration: 15 },
    { name: 'Indexing & Optimization', questions: 14, duration: 22 },
  ],
}

export default function QuizTopicsPage() {
  const navigate = useNavigate()
  
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  const { subject } = useParams<{ subject: string }>()
  const decodedSubject = subject ? decodeURIComponent(subject) : ''
  
  const topics = topicsBySubject[decodedSubject] || [
    { name: 'Fundamentals', questions: 10, duration: 15 },
    { name: 'Core Concepts', questions: 10, duration: 15 },
    { name: 'Advanced Topics', questions: 10, duration: 15 },
    { name: 'Applications', questions: 10, duration: 15 },
    { name: 'Problem Solving', questions: 10, duration: 15 },
  ]

  const handleTopicSelect = (topic: string) => {
    navigate(`/quiz/questions/${encodeURIComponent(decodedSubject)}/${encodeURIComponent(topic)}`)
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
        <div className="flex items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                {decodedSubject}
              </span>
            </h1>
            <p className="text-gray-400 mt-1">Select a topic to start the quiz</p>
          </div>
        </div>

        {/* Topics List */}
        <div className="space-y-4">
          {topics.map((topic) => (
            <button
              key={topic.name}
              onClick={() => handleTopicSelect(topic.name)}
              className="group w-full p-6 bg-[#0a0f20]/60 border border-white/10 rounded-2xl hover:bg-[#0a0f20]/80 hover:border-purple-500/30 transition-all duration-300 flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                  <BookOpen className="w-6 h-6 text-purple-400" />
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-semibold text-white group-hover:text-purple-300 transition-colors mb-1">
                    {topic.name}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {topic.questions} Questions • {topic.duration} Minutes
                  </p>
                </div>
              </div>
              <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-purple-400 transition-colors" />
            </button>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  )
}