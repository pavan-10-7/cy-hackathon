'use client'

import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'
import { Eye, Waves, BrainCircuit, Shield } from 'lucide-react'

const FEATURES = [
  {
    title: 'Behavioral Tracking',
    description: 'Silent collection of interaction micro-patterns without degrading UX.',
    icon: <Eye className="w-6 h-6 text-[#A1A1AA] group-hover:text-white transition-colors duration-700" />,
  },
  {
    title: 'Session Drift Detection',
    description: 'Identifies sudden changes in input cadence and cursor velocity.',
    icon: <Waves className="w-6 h-6 text-[#A1A1AA] group-hover:text-white transition-colors duration-700" />,
  },
  {
    title: 'AI Threat Analysis',
    description: 'Neural models classify behavior as human vs automated bot in milliseconds.',
    icon: <BrainCircuit className="w-6 h-6 text-[#A1A1AA] group-hover:text-white transition-colors duration-700" />,
  },
  {
    title: 'Adaptive Verification',
    description: 'Triggers invisible challenges or hard MFA only when trust drops below threshold.',
    icon: <Shield className="w-6 h-6 text-[#A1A1AA] group-hover:text-[#D7FF3F] transition-colors duration-700" />,
  }
]

function FeatureCard({ feature, idx }: { feature: typeof FEATURES[0], idx: number }) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect()
    mouseX.set(clientX - left)
    mouseY.set(clientY - top)
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: idx * 0.15, ease: "easeOut" }}
      className={`group relative p-10 rounded-[32px] bg-[#050505]/40 hover:bg-white/[0.02] backdrop-blur-3xl border border-white/[0.03] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-2 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5),inset_0_0_40px_rgba(255,255,255,0.02)] overflow-hidden flex flex-col justify-between min-h-[320px] ${idx === 3 ? 'hover:border-[#D7FF3F]/30' : 'hover:border-white/[0.08]'}`}
    >
      {/* Cursor-reactive hover lighting */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-[32px] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              ${idx === 3 ? 'rgba(215,255,63,0.08)' : 'rgba(255,255,255,0.04)'},
              transparent 80%
            )
          `,
        }}
      />
      
      <div className="relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-white/[0.02] border border-white/[0.05] shadow-[inset_0_0_15px_rgba(255,255,255,0.02)] flex items-center justify-center mb-8 group-hover:scale-110 transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]">
          {feature.icon}
        </div>
        <h3 className={`text-2xl md:text-3xl font-semibold tracking-tight text-white mb-4 transition-colors duration-700 ${idx === 3 ? 'group-hover:text-[#D7FF3F]' : ''}`}>
          {feature.title}
        </h3>
      </div>
      
      <div className="relative z-10">
        <p className="text-[#A1A1AA] text-lg leading-relaxed font-light">
          {feature.description}
        </p>
      </div>
    </motion.div>
  )
}

export function HowItWorks() {
  return (
    <section className="relative py-24 md:py-40 px-6 md:px-12 lg:px-24 max-w-[1400px] mx-auto space-y-20">
      {/* Deep Layered Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] blur-[150px] rounded-full pointer-events-none" />

      <div className="text-center max-w-3xl mx-auto relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-black tracking-tight leading-[0.9] text-white"
        >
          Intelligence At <br />
          <span className="text-[#A1A1AA]">Every Layer</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        {FEATURES.map((feature, idx) => (
          <FeatureCard key={feature.title} feature={feature} idx={idx} />
        ))}
      </div>
    </section>
  )
}
