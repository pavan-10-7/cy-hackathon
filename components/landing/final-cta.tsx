'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export function FinalCTA() {
  return (
    <section className="relative py-60 px-6 overflow-hidden flex items-center justify-center">
      {/* Massive luxurious radial gradient background */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D7FF3F]/[0.08] via-[#050505] to-[#050505]" />
      
      {/* Floating blur circles */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-[#D7FF3F]/[0.03] rounded-full blur-[200px] pointer-events-none mix-blend-screen"
      />

      <div className="relative z-10 text-center max-w-4xl mx-auto flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] text-white mb-12"
        >
          Security Should Adapt <br />
          <span className="text-[#A1A1AA]">In Real Time.</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <Link href="/login">
            <button className="group relative inline-flex items-center justify-center gap-3 rounded-2xl bg-[#D7FF3F] px-10 py-5 text-black font-semibold text-lg hover:scale-[1.03] transition-all duration-500 ease-out hover:shadow-[0_0_50px_rgba(215,255,63,0.25)]">
              Launch Live Demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
