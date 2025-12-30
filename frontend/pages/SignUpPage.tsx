import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Cpu, User, Mail, Lock, Phone, ChevronDown } from 'lucide-react'
import { GridPattern } from '../components/ui/GeometricShapes'
import { useState } from 'react'
import simpleApi from '../services/simple-api'

export default function SignUpPage() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '+91',
    phoneNumber: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const countryCodes = [
    { code: '+1', country: 'USA' },
    { code: '+44', country: 'UK' },
    { code: '+91', country: 'India' },
    { code: '+61', country: 'Australia' },
    { code: '+81', country: 'Japan' },
    { code: '+49', country: 'Germany' }
  ]

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setError('')
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      // Combine country code and phone number
      const phone = formData.phoneNumber 
        ? `${formData.countryCode} ${formData.phoneNumber}` 
        : ''

      const payload = {
        fullName: formData.name,
        email: formData.email,
        phone,
        password: formData.password
      }

      const response = await simpleApi.register(payload)
      
      if (response.success) {
        setSuccess('Account created successfully! Redirecting to sign in...')
        setTimeout(() => {
          navigate('/signin')
        }, 2000)
      } else {
        setError(response.message || 'Registration failed')
      }

    } catch (err) {
      console.error('Sign up error:', err)
      setError(err instanceof Error ? err.message : 'Network error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0F1F] flex items-center justify-center p-4 relative overflow-hidden">
      <GridPattern />

      {/* Background Glows */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-[#111827]/80 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-500/30">
              <Cpu className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-white">Create Account</h1>
            <p className="text-gray-400 mt-2 text-sm">
              Start your autonomous learning journey today
            </p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-red-400 text-sm">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3 text-green-400 text-sm">
              {success}
            </div>
          )}

          <form onSubmit={handleSignUp} className="space-y-5">
            <Input
              label="Full Name"
              placeholder="Enter your name"
              icon={<User className="w-4 h-4" />}
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              required
            />
            <Input
              label="Email Address"
              type="email"
              placeholder="Enter your email"
              icon={<Mail className="w-4 h-4" />}
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              required
            />
            
            {/* Phone Number with Country Code */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Phone Number
              </label>
              <div className="flex gap-2">
                {/* Country Code Dropdown */}
                <div className="relative">
                  <select
                    value={formData.countryCode}
                    onChange={(e) => handleInputChange('countryCode', e.target.value)}
                    className="appearance-none bg-[#1F2937] border border-white/10 rounded-lg px-3 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent pr-8 min-w-[80px]"
                  >
                    {countryCodes.map((country) => (
                      <option key={country.code} value={country.code} className="bg-[#1F2937] text-white">
                        {country.code}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
                
                {/* Phone Number Input */}
                <div className="flex-1 relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="tel"
                    placeholder="Enter your number"
                    value={formData.phoneNumber}
                    onChange={(e) => {
                      // Only allow digits
                      const value = e.target.value.replace(/\D/g, '')
                      handleInputChange('phoneNumber', value)
                    }}
                    className="w-full bg-[#1F2937] border border-white/10 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            <Input
              label="Password"
              type="password"
              placeholder="Create a password"
              icon={<Lock className="w-4 h-4" />}
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              required
            />

            <div className="flex items-start text-sm mt-4">
              <input
                type="checkbox"
                required
                className="mt-1 mr-2 bg-[#1F2937] border-white/10 rounded text-purple-600 focus:ring-purple-500"
              />
              <span className="text-gray-400">
                I accept the{' '}
                <Link
                  to="/terms"
                  className="text-purple-400 hover:text-purple-300"
                >
                  Terms
                </Link>{' '}
                &{' '}
                <Link
                  to="/privacy"
                  className="text-purple-400 hover:text-purple-300"
                >
                  Privacy Policy
                </Link>
              </span>
            </div>

            <Button
              type="submit"
              fullWidth
              size="lg"
              variant="gradient"
              className="mt-2 rounded-lg"
              disabled={loading}
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-gray-400">
            Already have an account?{' '}
            <Link
              to="/signin"
              className="text-purple-400 hover:text-purple-300 font-medium"
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
