'use client'

import { motion } from 'framer-motion'
import { Eye, Waves, BrainCircuit, Shield } from 'lucide-react'

const FEATURES = [
  {
    title: 'Behavioral Tracking',
    description: 'Silent collection of interaction micro-patterns without degrading UX.',
    icon: <Eye className="w-6 h-6 text-[#A1A1AA] group-hover:text-white transition-colors duration-500" />,
  },
  {
    title: 'Session Drift Detection',
    description: 'Identifies sudden changes in input cadence and cursor velocity.',
    icon: <Waves className="w-6 h-6 text-[#A1A1AA] group-hover:text-white transition-colors duration-500" />,
  },
  {
    title: 'AI Threat Analysis',
    description: 'Neural models classify behavior as human vs automated bot in milliseconds.',
    icon: <BrainCircuit className="w-6 h-6 text-[#A1A1AA] group-hover:text-white transition-colors duration-500" />,
  },
  {
    title: 'Adaptive Verification',
    description: 'Triggers invisible challenges or hard MFA only when trust drops below threshold.',
    icon: <Shield className="w-6 h-6 text-[#A1A1AA] group-hover:text-[#D7FF3F] transition-colors duration-500" />,
  }
]

export function HowItWorks() {
  return (
    <section className="relative py-40 px-6 md:px-12 lg:px-24 max-w-[1400px] mx-auto space-y-20">
      <div className="text-center max-w-3xl mx-auto">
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

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {FEATURES.map((feature, idx) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: idx * 0.15, ease: "easeOut" }}
            className={`group relative p-10 rounded-[32px] bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-xl border border-white/[0.05] transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5),inset_0_0_20px_rgba(255,255,255,0.02)] overflow-hidden flex flex-col justify-between min-h-[320px] ${idx === 3 ? 'hover:border-[#D7FF3F]/30 hover:shadow-[0_20px_40px_-15px_rgba(215,255,63,0.1)]' : ''}`}
          >
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/[0.05] shadow-[inset_0_0_15px_rgba(255,255,255,0.02)] flex items-center justify-center mb-8 group-hover:scale-110 transition-all duration-500 ease-out">
                {feature.icon}
              </div>
              <h3 className="text-3xl font-bold tracking-tight text-white mb-4">
                {feature.title}
              </h3>
            </div>
            
            <div className="relative z-10">
              <p className="text-[#A1A1AA] text-lg leading-relaxed font-light">
                {feature.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
