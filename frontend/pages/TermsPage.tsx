import { Navigation } from '../components/layout/Navigation'
import Footer from '../components/layout/Footer'
import { GridPattern } from '../components/ui/GeometricShapes'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#0A0F1F] font-sans text-white">
      <Navigation />

      <main className="pt-32 pb-20 relative">
        <GridPattern />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-white">
            Terms of Service
          </h1>
          <p className="text-gray-400 mb-12 text-sm">
            Last Updated: March 15, 2025
          </p>

          <div className="space-y-12 text-gray-300 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                1. Introduction
              </h2>
              <p className="mb-4">
                Welcome to Smart LMS. By accessing our Agentic AI Learning
                Management System, you agree to be bound by these Terms of
                Service. Our system utilizes autonomous AI agents to personalize
                your learning experience.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                2. User Accounts
              </h2>
              <p className="mb-4">
                You are responsible for maintaining the security of your account
                credentials. The AI agents assigned to your profile learn from
                your specific interactions; sharing accounts will degrade the
                personalization quality.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                3. Agent Automation
              </h2>
              <p className="mb-4">
                Our Tutor, Quiz, Progress, and Mentor agents operate
                autonomously. While they strive for 99.9% accuracy, AI responses
                should be verified for critical applications. The system is
                designed to assist, not replace, critical thinking.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                4. Data Processing
              </h2>
              <p className="mb-4">
                Your learning data is processed in real-time to adapt the
                curriculum. By using the system, you consent to the analysis of
                your learning patterns, response times, and interaction styles
                by our agentic network.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                5. Limitations of Liability
              </h2>
              <p className="mb-4">
                Smart LMS is provided "as is". We do not guarantee specific
                learning outcomes, as these depend on user engagement. We are
                not liable for any interruptions in the AI service grid.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
