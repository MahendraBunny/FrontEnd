import { useState, useEffect } from 'react'
import { Search, BookOpen } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/layout/Footer'

const subjects = [
  { name: 'Engineering Mathematics I', year: 'First Year' },
  { name: 'Engineering Chemistry', year: 'First Year' },
  { name: 'Programming in C', year: 'First Year' },
  { name: 'Communication Skills', year: 'First Year' },
  { name: 'Engineering Mathematics II', year: 'First Year' },
  { name: 'Computer Organization', year: 'Second Year' },
  { name: 'Object Oriented Programming', year: 'Second Year' },
  { name: 'Discrete Mathematics', year: 'Second Year' },
  { name: 'Database Management Systems', year: 'Third Year' },
  { name: 'Operating Systems', year: 'Third Year' },
  { name: 'Computer Networks', year: 'Third Year' },
  { name: 'Theory of Computation', year: 'Third Year' },
  { name: 'Compiler Design', year: 'Third Year' },
  { name: 'Machine Learning', year: 'Fourth Year' },
  { name: 'Cloud Computing', year: 'Fourth Year' },
]

export default function QuizSubjectsPage() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  
  const filteredSubjects = subjects.filter(subject =>
    subject.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleSubjectSelect = (subject: string) => {
    navigate(`/quiz/topics/${encodeURIComponent(subject)}`)
  }

  return (
    <div className="min-h-screen w-full bg-[#050914] text-white font-sans selection:bg-purple-500/30">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#050914] via-[#090c1f] to-[#0d1025]" />
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto p-6 pb-20">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                Select Subject
              </span>
            </h1>
            <p className="text-gray-400 mt-1">Search for a B.Tech subject to start your quiz</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-[#0a0f20]/80 border border-white/10 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all text-lg"
              placeholder="Type to search subjects (e.g., Machine Learning, Data Structures)..."
            />
          </div>
        </div>

        {/* Content Area */}
        {!searchTerm ? (
          /* Initial State */
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-20 h-20 rounded-full bg-purple-500/20 flex items-center justify-center mb-6">
              <Search className="w-10 h-10 text-purple-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">Start Searching</h2>
            <p className="text-gray-400 text-center max-w-md">
              Type a subject name to see available quizzes
            </p>
          </div>
        ) : (
          /* Search Results */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSubjects.map((subject) => (
              <button
                key={subject.name}
                onClick={() => handleSubjectSelect(subject.name)}
                className="group p-6 bg-[#0a0f20]/60 border border-white/10 rounded-2xl hover:bg-[#0a0f20]/80 hover:border-purple-500/30 transition-all duration-300 text-left"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center group-hover:bg-purple-500/30 transition-colors">
                    <BookOpen className="w-6 h-6 text-purple-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-purple-400 font-medium mb-1">{subject.year}</p>
                    <h3 className="text-white font-semibold group-hover:text-purple-300 transition-colors">
                      {subject.name}
                    </h3>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {searchTerm && filteredSubjects.length === 0 && (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-full bg-gray-500/20 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">No subjects found</h3>
            <p className="text-gray-400">Try searching for a different subject</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}