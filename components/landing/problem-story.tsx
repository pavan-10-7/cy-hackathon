'use client'

import { motion } from 'framer-motion'
import { KeyRound, ShieldAlert, Activity, ShieldCheck } from 'lucide-react'

const CARDS = [
  {
    title: 'Traditional Authentication Fails',
    description: 'Passwords and tokens only verify who logs in, not who is actually driving the session.',
    icon: <KeyRound className="w-6 h-6 text-white group-hover:text-[#D7FF3F] transition-colors duration-500" />,
  },
  {
    title: 'Most Attacks Happen After Login',
    description: 'Session hijacking, cookie theft, and malicious insiders exploit the blind spot post-authentication.',
    icon: <ShieldAlert className="w-6 h-6 text-white group-hover:text-[#D7FF3F] transition-colors duration-500" />,
  },
  {
    title: 'Behavioral Intelligence Detects Drift',
    description: 'Continuous monitoring of mouse dynamics, typing cadence, and interaction patterns detects anomalies instantly.',
    icon: <Activity className="w-6 h-6 text-white group-hover:text-[#D7FF3F] transition-colors duration-500" />,
  },
  {
    title: 'Adaptive Security Responds Dynamically',
    description: 'When trust drops, the system seamlessly escalates verification without interrupting legitimate users.',
    icon: <ShieldCheck className="w-6 h-6 text-white group-hover:text-[#D7FF3F] transition-colors duration-500" />,
  }
]

export function ProblemStory() {
  return (
    <section className="relative py-24 md:py-40 px-6 md:px-12 lg:px-24 max-w-[1400px] mx-auto space-y-20">
      {/* Soft Radial Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[800px] h-[600px] md:h-[800px] bg-[#D7FF3F]/[0.03] blur-[120px] rounded-full pointer-events-none" />

      <div className="text-center max-w-3xl mx-auto relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-black tracking-tight leading-[0.9] text-white"
        >
          The Authentication <br/>
          <span className="text-[#A1A1AA]">Blind Spot</span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {CARDS.map((card, idx) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: idx * 0.15, ease: "easeOut" }}
            className="group"
          >
            <div className="h-full p-10 rounded-[32px] bg-white/[0.01] hover:bg-white/[0.03] backdrop-blur-3xl border border-white/[0.03] hover:border-white/[0.08] transition-all duration-700 ease-out hover:-translate-y-2 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5),inset_0_0_40px_rgba(255,255,255,0.02)] relative overflow-hidden flex flex-col group/card">
              
              {/* Subtle Gradient Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#D7FF3F]/[0.02] via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-700 pointer-events-none" />

              <div className="relative z-10 flex flex-col h-full">
                <div className="w-14 h-14 rounded-2xl bg-white/[0.02] border border-white/[0.05] shadow-[inset_0_0_15px_rgba(255,255,255,0.02)] flex items-center justify-center mb-8 group-hover/card:scale-110 group-hover/card:bg-[#D7FF3F]/10 group-hover/card:border-[#D7FF3F]/20 group-hover/card:shadow-[0_0_30px_rgba(215,255,63,0.15),inset_0_0_20px_rgba(215,255,63,0.1)] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]">
                  {card.icon}
                </div>
                <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-white mb-4 group-hover/card:text-[#D7FF3F] transition-colors duration-700">
                  {card.title}
                </h3>
                <p className="text-[#A1A1AA] text-lg leading-relaxed font-light">
                  {card.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
