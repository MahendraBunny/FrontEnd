import { Navigation } from '../components/layout/Navigation'
import Footer from '../components/layout/Footer'
import { GridPattern } from '../components/ui/GeometricShapes'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#0A0F1F] font-sans text-white">
      <Navigation />

      <main className="pt-32 pb-20 relative">
        <GridPattern />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-8 text-white">
            Privacy Policy
          </h1>
          <p className="text-gray-400 mb-12 text-sm">
            Effective Date: March 15, 2025
          </p>

          <div className="space-y-12 text-gray-300 leading-relaxed">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                Data Collection
              </h2>
              <p className="mb-4">
                We collect information you provide directly (name, email) and
                data generated through your interactions with our AI agents.
                This includes quiz performance, study habits, and conversation
                logs with the Tutor Agent.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                Agent-Generated Data
              </h2>
              <p className="mb-4">
                Our autonomous agents generate metadata about your learning
                style (e.g., "visual learner", "prefers morning study"). This
                derived data is used exclusively to optimize your learning path
                and is never sold to third parties.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Data Usage</h2>
              <p className="mb-4">
                Your data powers the multi-agent system:
                <ul className="list-disc pl-6 mt-2 space-y-2">
                  <li>
                    Tutor Agent uses conversation history to personalize
                    explanations.
                  </li>
                  <li>
                    Progress Agent analyzes performance trends to predict
                    completion dates.
                  </li>
                  <li>
                    Mentor Agent uses career goals to suggest supplementary
                    content.
                  </li>
                </ul>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">
                Storage & Retention
              </h2>
              <p className="mb-4">
                All data is encrypted at rest and in transit using
                military-grade protocols. We retain your learning history for as
                long as your account is active to maintain the continuity of
                your AI agents' context.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
