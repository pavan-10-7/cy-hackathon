'use client'

import { motion } from 'framer-motion'
import { Shield } from 'lucide-react'
import Link from 'next/link'

export function FloatingNavbar({ children }: { children?: React.ReactNode }) {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-6 inset-x-0 mx-auto z-50 flex items-center justify-between px-6 py-3 max-w-[1200px] rounded-full backdrop-blur-2xl bg-black/20 border border-white/5 shadow-[0_0_40px_-10px_rgba(0,0,0,0.5)]"
    >
      <Link href="/" className="flex items-center gap-2 group">
        <div className="w-8 h-8 rounded-full bg-white/[0.05] flex items-center justify-center border border-white/10 group-hover:bg-[#D7FF3F]/10 group-hover:border-[#D7FF3F]/30 transition-colors duration-300">
          <Shield className="w-4 h-4 text-white group-hover:text-[#D7FF3F] transition-colors duration-300" />
        </div>
        <span className="font-bold tracking-tight text-white group-hover:text-white transition-colors duration-300">
          TrustShield
        </span>
      </Link>
      
      <div className="flex items-center gap-6">
        {children}
      </div>
    </motion.header>
  )
}
