import {
  HelpCircle,
  MessageCircle,
  Mail,
  Phone,
  ChevronDown,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Footer from '../components/layout/Footer'

export default function HelpSupportPage() {
  const navigate = useNavigate()
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)
  
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [formSubmitted, setFormSubmitted] = useState(false)

  const faqData = [
    {
      question: 'How do I reset my password?',
      answer: 'To reset your password, click on "Forgot Password" on the login page. Enter your email address and you\'ll receive a verification code. Enter the code and create a new password. The verification code expires in 1 minute for security.'
    },
    {
      question: 'Can I download course materials?',
      answer: 'Yes! You can download course materials from the Upload page. Simply navigate to your uploaded documents and click the download button. All your PDFs and study materials are available for offline access.'
    },
    {
      question: 'How is my quiz score calculated?',
      answer: 'Quiz scores are calculated based on correct answers out of total questions. Each question has equal weight. Your final score is displayed as a percentage, and you can review incorrect answers to improve your understanding.'
    },
    {
      question: 'How do I contact my mentor?',
      answer: 'You can contact mentors through the AI Tutor feature on your dashboard. Our AI-powered tutoring system provides personalized guidance and answers to your questions 24/7. For human support, use the live chat feature.'
    }
  ]

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData)
    setFormSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormSubmitted(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 3000)
  }
  return (
    <div className="min-h-screen w-full bg-[#050914] text-white font-sans selection:bg-purple-500/30 flex flex-col">
      {/* Background Gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#050914] via-[#090c1f] to-[#0d1025]" />
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto p-6 pb-20 flex-1">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <h1 className="text-3xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              Help & Support
            </span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* FAQ Section */}
            <section className="bg-[#0a0f20]/90 backdrop-blur-xl border border-white/5 rounded-[28px] p-8 shadow-[0_0_30px_rgba(139,92,246,0.05)]">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-purple-400" />
                Frequently Asked Questions
              </h2>

              <div className="space-y-4">
                {faqData.map((faq, i) => (
                  <div
                    key={i}
                    className="group border border-white/10 rounded-xl overflow-hidden"
                  >
                    <button 
                      onClick={() => toggleFAQ(i)}
                      className="w-full flex items-center justify-between p-4 bg-white/5 hover:bg-white/10 transition-colors text-left"
                    >
                      <span className="font-medium text-blue-100">
                        {faq.question}
                      </span>
                      <ChevronDown 
                        className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                          openFAQ === i ? 'rotate-180' : ''
                        }`} 
                      />
                    </button>
                    {openFAQ === i && (
                      <div className="p-4 bg-white/[0.02] border-t border-white/10">
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Contact Form */}
            <section className="bg-[#0a0f20]/90 backdrop-blur-xl border border-white/5 rounded-[28px] p-8 shadow-[0_0_30px_rgba(139,92,246,0.05)]">
              <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Mail className="w-5 h-5 text-blue-400" />
                Send us a message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                {formSubmitted && (
                  <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 text-green-400 text-sm">
                    ✅ Message sent successfully! We'll get back to you soon.
                  </div>
                )}
                
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full bg-[#131b35] border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="w-full bg-[#131b35] border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                    required
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={(e) => handleInputChange('subject', e.target.value)}
                  className="w-full bg-[#131b35] border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  required
                />
                <textarea
                  rows={4}
                  placeholder="Describe your issue..."
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  className="w-full bg-[#131b35] border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none"
                  required
                />
                <button 
                  type="submit"
                  disabled={formSubmitted}
                  className="w-full py-3 rounded-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {formSubmitted ? 'Message Sent!' : 'Send Message'}
                </button>
              </form>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-[28px] p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-white/10 flex items-center justify-center animate-pulse">
                <MessageCircle className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Live Chat</h3>
              <p className="text-sm text-blue-200/70 mb-6">
                Our support team is available 24/7 to assist you.
              </p>
              <button 
                onClick={() => navigate('/chat')}
                className="w-full py-3 rounded-xl font-bold bg-white text-purple-900 hover:bg-gray-100 transition-colors"
              >
                Start Chat
              </button>
            </div>

            <div className="bg-[#0a0f20]/90 backdrop-blur-xl border border-white/5 rounded-[28px] p-6">
              <h3 className="font-bold text-white mb-4">Contact Info</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-blue-200/70">
                  <Mail className="w-5 h-5" />
                  <span>support@smartlms.com</span>
                </div>
                <div className="flex items-center gap-3 text-blue-200/70">
                  <Phone className="w-5 h-5" />
                  <span>+1 (555) 123-4567</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
