import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Mail, Shield, CheckCircle } from 'lucide-react'
import { GridPattern } from '../components/ui/GeometricShapes'
import { useState, useEffect } from 'react'
import simpleApi from '../services/simple-api'

interface User {
  id: string
  fullName: string
  email: string
  emailVerified: boolean
}

export default function VerificationPage() {
  const navigate = useNavigate()
  
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  
  // Email verification state
  const [emailCode, setEmailCode] = useState('')
  const [emailLoading, setEmailLoading] = useState(false)
  const [emailSent, setEmailSent] = useState(false)

  // Load user data
  useEffect(() => {
    loadUserData()
  }, [])

  const loadUserData = async () => {
    try {
      const response = await simpleApi.getCurrentUser()
      if (response.success) {
        setUser((response as any).user)
      } else {
        navigate('/signin')
      }
    } catch (err) {
      console.error('Failed to load user data:', err)
      navigate('/signin')
    } finally {
      setLoading(false)
    }
  }

  const handleSendEmailVerification = async () => {
    if (!user?.email) return
    
    setEmailLoading(true)
    setError('')
    
    try {
      const response = await simpleApi.sendEmailVerification(user.email)
      if (response.success) {
        setEmailSent(true)
        setSuccess('Verification code sent to your email')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send email verification')
    } finally {
      setEmailLoading(false)
    }
  }

  const handleVerifyEmail = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user?.email || !emailCode.trim()) return
    
    setEmailLoading(true)
    setError('')
    
    try {
      const response = await simpleApi.verifyEmail(user.email, emailCode)
      if (response.success) {
        setSuccess('Email verified successfully!')
        setEmailCode('')
        setEmailSent(false)
        // Reload user data to update verification status
        await loadUserData()
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid verification code')
    } finally {
      setEmailLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0F1F] flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-[#0A0F1F] flex items-center justify-center p-4 relative overflow-hidden">
      <GridPattern />

      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]"></div>

      <div className="w-full max-w-lg relative z-10">
        <div className="bg-[#111827]/80 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/30">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">Email Verification</h1>
            <p className="text-gray-400 mt-2 text-sm">
              Secure your account by verifying your email address
            </p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-400 text-sm mb-6">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 text-green-400 text-sm mb-6">
              {success}
            </div>
          )}

          {/* Email Verification */}
          <div className="bg-[#1F2937]/50 rounded-xl p-6 border border-white/5 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center">
                <Mail className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <h3 className="text-white font-medium">Email Verification</h3>
                <p className="text-gray-400 text-sm">{user.email}</p>
              </div>
              {user.emailVerified && (
                <CheckCircle className="w-5 h-5 text-green-400 ml-auto" />
              )}
            </div>

            {user.emailVerified ? (
              <div className="flex items-center gap-2 text-green-400 text-sm">
                <CheckCircle className="w-4 h-4" />
                Email verified successfully
              </div>
            ) : (
              <div className="space-y-4">
                {!emailSent ? (
                  <Button
                    onClick={handleSendEmailVerification}
                    disabled={emailLoading}
                    variant="gradient"
                    className="w-full"
                  >
                    {emailLoading ? 'Sending...' : 'Send Verification Code'}
                  </Button>
                ) : (
                  <form onSubmit={handleVerifyEmail} className="space-y-3">
                    <input
                      type="text"
                      value={emailCode}
                      onChange={(e) => setEmailCode(e.target.value)}
                      placeholder="Enter 6-digit code"
                      className="w-full px-3 py-2 bg-[#111827] border border-white/10 rounded-lg text-white placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none text-sm"
                      maxLength={6}
                      pattern="[0-9]{6}"
                    />
                    <div className="flex gap-2">
                      <Button
                        type="submit"
                        disabled={emailLoading || emailCode.length !== 6}
                        size="sm"
                        className="flex-1"
                        variant="gradient"
                      >
                        {emailLoading ? 'Verifying...' : 'Verify'}
                      </Button>
                      <Button
                        type="button"
                        onClick={handleSendEmailVerification}
                        disabled={emailLoading}
                        variant="outline"
                        size="sm"
                      >
                        Resend
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </div>

          {/* Security Benefits */}
          <div className="p-4 bg-purple-600/10 border border-purple-600/20 rounded-lg mb-6">
            <h4 className="text-white font-medium mb-2">🔒 Why verify your email?</h4>
            <ul className="text-gray-300 text-sm space-y-1">
              <li>• Enhanced account security and recovery options</li>
              <li>• Secure password reset functionality</li>
              <li>• Important notifications and security alerts</li>
              <li>• Access to all platform features</li>
            </ul>
          </div>

          <div className="text-center">
            <Link
              to="/dashboard"
              className="text-gray-400 hover:text-white transition-colors text-sm"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}