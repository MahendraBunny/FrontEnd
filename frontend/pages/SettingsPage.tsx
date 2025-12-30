import { useState, useEffect } from 'react'
import {
  User,
  Bell,
  Moon,
  Globe,
  Save,
  ToggleRight,
  ToggleLeft,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/layout/Footer'

export default function SettingsPage() {
  const navigate = useNavigate()
  
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])
  const [notifications, setNotifications] = useState(true)
  const [emailUpdates, setEmailUpdates] = useState(true)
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
              Settings
            </span>
          </h1>
        </div>

        <div className="space-y-6">
          {/* Account Settings */}
          <section className="bg-[#0a0f20]/90 backdrop-blur-xl border border-white/5 rounded-[28px] p-8 shadow-[0_0_30px_rgba(139,92,246,0.05)]">
            <div className="flex items-center gap-3 mb-6">
              <User className="w-6 h-6 text-purple-400" />
              <h2 className="text-xl font-bold text-white">Account Settings</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm text-gray-400 ml-1">
                  Email Address
                </label>
                <input
                  type="email"
                  defaultValue="jaswanth@smartlms.com"
                  className="w-full bg-[#131b35] border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400 ml-1">Password</label>
                <input
                  type="password"
                  defaultValue="********"
                  className="w-full bg-[#131b35] border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                />
              </div>
            </div>
          </section>

          {/* Notifications */}
          <section className="bg-[#0a0f20]/90 backdrop-blur-xl border border-white/5 rounded-[28px] p-8 shadow-[0_0_30px_rgba(139,92,246,0.05)]">
            <div className="flex items-center gap-3 mb-6">
              <Bell className="w-6 h-6 text-blue-400" />
              <h2 className="text-xl font-bold text-white">Notifications</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                <div>
                  <p className="font-medium text-white">Push Notifications</p>
                  <p className="text-sm text-gray-400">
                    Receive alerts about your progress
                  </p>
                </div>
                <button
                  onClick={() => setNotifications(!notifications)}
                  className="text-purple-400"
                >
                  {notifications ? (
                    <ToggleRight className="w-8 h-8" />
                  ) : (
                    <ToggleLeft className="w-8 h-8 text-gray-600" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                <div>
                  <p className="font-medium text-white">Email Updates</p>
                  <p className="text-sm text-gray-400">
                    Receive weekly summaries
                  </p>
                </div>
                <button
                  onClick={() => setEmailUpdates(!emailUpdates)}
                  className="text-purple-400"
                >
                  {emailUpdates ? (
                    <ToggleRight className="w-8 h-8" />
                  ) : (
                    <ToggleLeft className="w-8 h-8 text-gray-600" />
                  )}
                </button>
              </div>
            </div>
          </section>

          {/* Preferences */}
          <section className="bg-[#0a0f20]/90 backdrop-blur-xl border border-white/5 rounded-[28px] p-8 shadow-[0_0_30px_rgba(139,92,246,0.05)]">
            <div className="flex items-center gap-3 mb-6">
              <Globe className="w-6 h-6 text-cyan-400" />
              <h2 className="text-xl font-bold text-white">Preferences</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm text-gray-400 ml-1">Language</label>
                <select className="w-full bg-[#131b35] border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 appearance-none">
                  <option>English (US)</option>
                  <option>Spanish</option>
                  <option>French</option>
                  <option>German</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400 ml-1">Theme</label>
                <div className="flex items-center justify-between w-full bg-[#131b35] border border-white/10 rounded-xl py-3 px-4 text-white opacity-70 cursor-not-allowed">
                  <span>Dark Mode (Default)</span>
                  <Moon className="w-4 h-4" />
                </div>
              </div>
            </div>
          </section>

          {/* Save Button */}
          <div className="flex justify-end pt-4">
            <button className="flex items-center gap-2 px-8 py-3 rounded-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:scale-105 transition-transform">
              <Save className="w-5 h-5" />
              Save Changes
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
