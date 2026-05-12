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
    <section className="relative py-40 px-6 md:px-12 lg:px-24 max-w-[1400px] mx-auto space-y-20">
      <div className="text-center max-w-3xl mx-auto">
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
            <div className="h-full p-10 rounded-[32px] bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-xl border border-white/[0.05] hover:border-[#D7FF3F]/30 transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(215,255,63,0.1),inset_0_0_20px_rgba(255,255,255,0.02)] relative overflow-hidden flex flex-col">
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/[0.05] shadow-[inset_0_0_15px_rgba(255,255,255,0.05)] flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-[#D7FF3F]/10 group-hover:border-[#D7FF3F]/20 group-hover:shadow-[inset_0_0_20px_rgba(215,255,63,0.15)] transition-all duration-500 ease-out">
                  {card.icon}
                </div>
                <h3 className="text-3xl font-bold tracking-tight text-white mb-4">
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
