import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Cpu, Lock, Check, X } from 'lucide-react'
import { GridPattern } from '../components/ui/GeometricShapes'
import { useState, useEffect } from 'react'
import simpleApi from '../services/simple-api'

interface PasswordRequirement {
  label: string
  test: (password: string) => boolean
}

const passwordRequirements: PasswordRequirement[] = [
  { label: 'At least 8 characters', test: (p) => p.length >= 8 },
  { label: 'At least 1 uppercase letter', test: (p) => /[A-Z]/.test(p) },
  { label: 'At least 1 lowercase letter', test: (p) => /[a-z]/.test(p) },
  { label: 'At least 1 number', test: (p) => /\d/.test(p) },
  { label: 'At least 1 special character', test: (p) => /[@$!%*?&]/.test(p) },
]

export default function ResetPasswordPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const resetToken = location.state?.resetToken || ''
  const email = location.state?.email || ''
  
  const [formData, setFormData] = useState({
    newPassword: '',
    confirmPassword: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  // Redirect if no reset token provided
  useEffect(() => {
    if (!resetToken) {
      navigate('/forgot-password')
    }
  }, [resetToken, navigate])

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setError('')
  }

  const isPasswordValid = passwordRequirements.every(req => req.test(formData.newPassword))
  const passwordsMatch = formData.newPassword === formData.confirmPassword && formData.confirmPassword !== ''

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!isPasswordValid) {
      setError('Password does not meet all requirements')
      return
    }

    if (!passwordsMatch) {
      setError('Passwords do not match')
      return
    }

    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const response = await simpleApi.resetPassword(
        resetToken,
        formData.newPassword,
        formData.confirmPassword
      )
      
      if (response.success) {
        setSuccess(response.message)
        // Navigate to sign in page after 3 seconds
        setTimeout(() => {
          navigate('/signin')
        }, 3000)
      }

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to reset password')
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
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">Reset Password</h1>
            <p className="text-gray-400 mt-2 text-sm">
              Create a new strong password for your account
            </p>
            {email && (
              <p className="text-purple-400 font-medium text-sm mt-1">{email}</p>
            )}
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-400 text-sm mb-6">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 text-green-400 text-sm mb-6">
              {success}
              <p className="text-xs mt-1 text-green-300">Redirecting to sign in...</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="New Password"
              type="password"
              placeholder="Enter your new password"
              icon={<Lock className="w-4 h-4" />}
              value={formData.newPassword}
              onChange={(e) => handleInputChange('newPassword', e.target.value)}
              required
            />

            <Input
              label="Confirm Password"
              type="password"
              placeholder="Confirm your new password"
              icon={<Lock className="w-4 h-4" />}
              value={formData.confirmPassword}
              onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
              required
            />

            {/* Password Requirements */}
            <div className="bg-[#1F2937]/50 border border-white/10 rounded-lg p-4">
              <h3 className="text-white font-medium text-sm mb-3">Password Requirements:</h3>
              <div className="space-y-2">
                {passwordRequirements.map((req, index) => {
                  const isValid = req.test(formData.newPassword)
                  return (
                    <div key={index} className="flex items-center gap-2 text-xs">
                      {isValid ? (
                        <Check className="w-3 h-3 text-green-400" />
                      ) : (
                        <X className="w-3 h-3 text-gray-500" />
                      )}
                      <span className={isValid ? 'text-green-400' : 'text-gray-400'}>
                        {req.label}
                      </span>
                    </div>
                  )
                })}
                {formData.confirmPassword && (
                  <div className="flex items-center gap-2 text-xs">
                    {passwordsMatch ? (
                      <Check className="w-3 h-3 text-green-400" />
                    ) : (
                      <X className="w-3 h-3 text-red-400" />
                    )}
                    <span className={passwordsMatch ? 'text-green-400' : 'text-red-400'}>
                      Passwords match
                    </span>
                  </div>
                )}
              </div>
            </div>

            <Button
              type="submit"
              fullWidth
              size="lg"
              variant="gradient"
              className="rounded-lg"
              disabled={loading || !isPasswordValid || !passwordsMatch}
            >
              {loading ? 'Resetting Password...' : 'Reset Password'}
            </Button>
          </form>

          <div className="mt-8 text-center">
            <Link
              to="/signin"
              className="text-gray-400 hover:text-white transition-colors text-sm"
            >
              Back to Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}