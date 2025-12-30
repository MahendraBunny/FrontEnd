import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/layout/Footer'

export default function UploadPage() {
  const navigate = useNavigate()
  const [isDragOver, setIsDragOver] = useState(false)
  
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  
  const handleFileUpload = (files: FileList | null) => {
    if (files && files[0]) {
      const file = files[0]
      if (file.type === 'application/pdf') {
        console.log('PDF uploaded:', file.name)
        // Handle PDF upload logic here
        navigate('/tutor')
      } else {
        alert('Please upload a PDF file only')
      }
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    handleFileUpload(e.dataTransfer.files)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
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
        <div className="flex items-center gap-4 mb-12">
          <h1 className="text-3xl font-bold">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
              Upload PDF
            </span>
          </h1>
        </div>

        {/* Upload Area */}
        <div className="flex items-center justify-center">
          <div
            className={`w-full max-w-2xl h-96 rounded-[32px] border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center text-center p-8 ${
              isDragOver 
                ? 'border-purple-500 bg-purple-500/10 shadow-[0_0_40px_rgba(168,85,247,0.3)]' 
                : 'border-white/20 bg-[#0a0f20]/60 hover:border-purple-400/50 hover:bg-[#0a0f20]/80'
            }`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
          >
            {/* Upload Icon */}
            <div className="w-20 h-20 rounded-full bg-purple-500/20 flex items-center justify-center mb-6 group-hover:bg-purple-500/30 transition-colors">
              <svg className="w-10 h-10 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>

            {/* Main Text */}
            <h2 className="text-2xl font-bold text-white mb-3">Drop your PDF here</h2>
            <p className="text-gray-400 mb-8 text-lg">
              or click to browse from your computer
            </p>

            {/* Choose File Button */}
            <label className="cursor-pointer">
              <input
                type="file"
                accept=".pdf"
                className="hidden"
                onChange={(e) => handleFileUpload(e.target.files)}
              />
              <span className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-lg font-medium rounded-xl hover:scale-105 transition-transform shadow-[0_0_20px_rgba(139,92,246,0.4)]">
                Choose File
              </span>
            </label>

            {/* Support Text */}
            <p className="text-sm text-gray-500 mt-6">
              Supported format: PDF (Max size: 10MB)
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}