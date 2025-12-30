import { Navigation } from '../components/layout/Navigation'
import Footer from '../components/layout/Footer'
import { HeroSection } from '../components/landing/HeroSection'
import { IntroSection } from '../components/landing/IntroSection'
import { AgentsOverview } from '../components/landing/AgentsOverview'
import { AgentDetailSection } from '../components/landing/AgentDetailSection'
import { ContactSection } from '../components/landing/ContactSection'
import { Bot, BookOpen, BarChart, UserCheck } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0A0F1F] font-sans text-white">
      <Navigation />

      <main>
        <HeroSection />
        <IntroSection />
        <AgentsOverview />

        <AgentDetailSection
          id="tutor-agent"
          title="Tutor Agent"
          description="Your personal AI instructor that adapts to your learning pace and style. The Tutor Agent breaks down complex concepts into digestible explanations, provides real-time feedback, and answers questions 24/7."
          features={[
            'Personalized explanation styles',
            'Real-time doubt resolution',
            'Code and math problem walkthroughs',
            'Multi-language support',
          ]}
          icon={Bot}
          imageDirection="right"
          color="blue"
        />

        <AgentDetailSection
          id="quiz-agent"
          title="Quiz Agent"
          description="An intelligent assessment engine that generates dynamic quizzes based on your knowledge gaps. It doesn't just test you; it helps you learn through testing."
          features={[
            'Dynamic difficulty adjustment',
            'Generates questions from course content',
            'Detailed performance analytics',
            'Spaced repetition scheduling',
          ]}
          icon={BookOpen}
          imageDirection="left"
          color="violet"
        />

        <AgentDetailSection
          id="progress-agent"
          title="Progress Agent"
          description="The analytical backbone of your learning journey. The Progress Agent tracks every interaction, visualizes your growth, and predicts future performance to keep you on track."
          features={[
            'Visual learning path tracking',
            'Skill mastery heatmaps',
            'Study habit analysis',
            'Completion time prediction',
          ]}
          icon={BarChart}
          imageDirection="right"
          color="cyan"
        />

        <AgentDetailSection
          id="mentor-agent"
          title="Mentor Agent"
          description="Look beyond the course with the Mentor Agent. It aligns your current learning with your long-term career goals, suggesting supplementary resources and soft skills development."
          features={[
            'Career path alignment',
            'Soft skills recommendations',
            'Industry trend insights',
            'Resume project suggestions',
          ]}
          icon={UserCheck}
          imageDirection="left"
          color="indigo"
        />

        <ContactSection />
      </main>

      <Footer />
    </div>
  )
}
