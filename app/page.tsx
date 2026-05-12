import { SplineSceneBasic } from '@/components/landing/spline-demo'
import { ProblemStory } from '@/components/landing/problem-story'
import { LiveTrustViz } from '@/components/landing/live-trust-viz'
import { HowItWorks } from '@/components/landing/how-it-works'
import { FinalCTA } from '@/components/landing/final-cta'

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden flex flex-col">
      {/* SECTION 1: Hero */}
      <section className="relative z-10 w-full min-h-screen flex items-center justify-center p-6 pt-24 md:p-12">
        <div className="w-full max-w-7xl mx-auto">
          <SplineSceneBasic />
        </div>
      </section>

      {/* SECTION 2: Problem Story */}
      <div className="relative z-10">
        <ProblemStory />
      </div>

      {/* SECTION 3: Live Trust Visualization */}
      <div className="relative z-10">
        <LiveTrustViz />
      </div>

      {/* SECTION 4: How It Works */}
      <div className="relative z-10">
        <HowItWorks />
      </div>

      {/* SECTION 5: Final CTA */}
      <div className="relative z-10">
        <FinalCTA />
      </div>
    </main>
  )
}
