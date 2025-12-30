import { Button } from '../ui/Button'
import { Input } from '../ui/Input'
import { Mail, MessageSquare, User } from 'lucide-react'

export function ContactSection() {
  return (
    <section
      id="contact-section"
      className="py-24 bg-[#0A0F1F] relative border-t border-white/5"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Get in{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-500">
              Touch
            </span>
          </h2>
          <p className="text-gray-400">
            Our team (and agents) are ready to answer your questions.
          </p>
        </div>

        <div className="bg-[#111827] p-8 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
          {/* Decorative glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

          <form className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="Name"
                placeholder="Enter your name"
                icon={<User className="w-4 h-4" />}
              />
              <Input
                label="Email"
                placeholder="Enter your email"
                type="email"
                icon={<Mail className="w-4 h-4" />}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">
                Message
              </label>
              <div className="relative">
                <textarea
                  rows={4}
                  className="w-full bg-[#1F2937] border border-white/10 text-white placeholder-gray-500 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 focus:shadow-glow transition-all duration-300 rounded-lg px-4 py-3 text-sm pl-10"
                  placeholder="How can we help you?"
                ></textarea>
                <div className="absolute left-3 top-3 text-gray-400">
                  <MessageSquare className="w-4 h-4" />
                </div>
              </div>
            </div>

            <Button
              fullWidth
              size="lg"
              variant="gradient"
              className="rounded-lg"
            >
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
