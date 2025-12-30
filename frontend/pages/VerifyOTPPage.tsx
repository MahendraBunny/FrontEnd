import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Shield, Mail } from 'lucide-react'
import { GridPattern } from '../components/ui/GeometricShapes'
import { useState, useEffect } from 'react'
import simpleApi from '../services/simple-api'

export default function VerifyOTPPage() {
  const navigate = useNavigate()
  const location = useLocation()
  
  const email = location.state?.email || ''
  const contact = email
  
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [timeLeft, setTimeLeft] = useState(60) // 1 minute in seconds

  // Redirect if no contact provided
  useEffect(() => {
    if (!contact) {
      navigate('/forgot-password')
    }
  }, [contact, navigate])

  // Countdown timer
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [timeLeft])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const formatContact = (contact: string) => {
    // Mask email: user@domain.com -> u***@domain.com
    const [localPart, domain] = contact.split('@')
    if (localPart.length <= 3) {
      return `${localPart[0]}***@${domain}`
    }
    return `${localPart.substring(0, 3)}***@${domain}`
  }

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return // Prevent multiple characters
    
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)
    setError('')

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`)
      nextInput?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`)
      prevInput?.focus()
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const otpString = otp.join('')
    
    if (otpString.length !== 6) {
      setError('Please enter all 6 digits')
      return
    }

    setLoading(true)
    setError('')

    try {
      const requestData = {
        email,
        otp: otpString
      }
      
      const response = await simpleApi.verifyOTP(requestData)
      
      if (response.success) {
        // Navigate to reset password page with reset token
        navigate('/reset-password', { 
          state: { 
            resetToken: (response as any).resetToken,
            email: email
          } 
        })
      }

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid OTP')
    } finally {
      setLoading(false)
    }
  }

  const handleResendOTP = async () => {
    setLoading(true)
    setError('')

    try {
      await simpleApi.forgotPassword({ email })
      setTimeLeft(60) // Reset timer to 1 minute
      setOtp(['', '', '', '', '', '']) // Clear OTP inputs
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to resend OTP')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0F1F] flex items-center justify-center p-4 relative overflow-hidden">
      <GridPattern />

      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-[#111827]/80 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/30">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">Verify Code</h1>
            <p className="text-gray-400 mt-2 text-sm">
              Enter the 6-digit code sent to your email
            </p>
            <div className="flex items-center justify-center gap-2 mt-1">
              <Mail className="w-4 h-4 text-purple-400" />
              <p className="text-purple-400 font-medium text-sm">
                {formatContact(contact)}
              </p>
            </div>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-400 text-sm mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex justify-center gap-3">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-12 h-12 text-center text-xl font-bold bg-[#1F2937] border border-white/10 rounded-lg text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-colors"
                  pattern="[0-9]"
                />
              ))}
            </div>

            <div className="text-center">
              <p className="text-gray-400 text-sm mb-2">
                Time remaining: <span className="text-purple-400 font-mono">{formatTime(timeLeft)}</span>
              </p>
              {timeLeft === 0 && (
                <button
                  type="button"
                  onClick={handleResendOTP}
                  className="text-purple-400 hover:text-purple-300 text-sm font-medium"
                  disabled={loading}
                >
                  Resend Code
                </button>
              )}
            </div>

            <Button
              type="submit"
              fullWidth
              size="lg"
              variant="gradient"
              className="rounded-lg"
              disabled={loading || timeLeft === 0}
            >
              {loading ? 'Verifying...' : 'Verify Code'}
            </Button>
          </form>

          <div className="mt-8 text-center">
            <Link
              to="/forgot-password"
              className="text-gray-400 hover:text-white transition-colors text-sm"
            >
              Back to Reset Options
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}