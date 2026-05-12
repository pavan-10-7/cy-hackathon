import { SplineSceneBasic } from '@/components/landing/spline-demo'
import { ProblemStory } from '@/components/landing/problem-story'
import { LiveTrustViz } from '@/components/landing/live-trust-viz'
import { HowItWorks } from '@/components/landing/how-it-works'
import { FinalCTA } from '@/components/landing/final-cta'

export default function Home() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden flex flex-col">
      {/* SECTION 1: Hero */}
      <section className="relative z-10 w-full flex items-center justify-center pt-8 md:pt-16 pb-12">
        <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
          <SplineSceneBasic />
        </div>
      </section>

      {/* SECTION 2: Problem Story */}
      <div className="relative z-10 -mt-8 md:-mt-16">
        <ProblemStory />
      </div>

      {/* SECTION 3: Live Trust Visualization */}
      <div className="relative z-10 mt-12 md:mt-24">
        <LiveTrustViz />
      </div>

      {/* SECTION 4: How It Works */}
      <div className="relative z-10 mt-12 md:mt-24">
        <HowItWorks />
      </div>

      {/* SECTION 5: Final CTA */}
      <div className="relative z-10 mt-12 md:mt-24">
        <FinalCTA />
      </div>
    </main>
  )
}
