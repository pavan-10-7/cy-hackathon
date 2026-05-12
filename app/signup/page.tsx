'use client'

import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import Link from 'next/link'

export default function Signup() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#050505] relative overflow-hidden">
      
      {/* Ambient glowing background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D7FF3F]/[0.05] rounded-full blur-[150px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-xl relative z-10"
      >
        <div className="text-center mb-10 space-y-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center mb-6">
            <ShieldCheck className="w-8 h-8 text-[#D7FF3F]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">Enterprise Onboarding</h1>
          <p className="text-[#A1A1AA] text-lg">Deploy intelligent behavioral trust across your organization.</p>
        </div>

        <div className="p-8 md:p-10 rounded-[32px] bg-white/[0.02] backdrop-blur-2xl border border-white/[0.05] shadow-[0_0_50px_-10px_rgba(0,0,0,0.5)]">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D7FF3F]/50 focus:bg-white/[0.05] transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Company</label>
                <input 
                  type="text" 
                  placeholder="Acme Corp"
                  className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D7FF3F]/50 focus:bg-white/[0.05] transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Work Email</label>
              <input 
                type="email" 
                placeholder="john@acme.com"
                className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D7FF3F]/50 focus:bg-white/[0.05] transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D7FF3F]/50 focus:bg-white/[0.05] transition-colors"
              />
            </div>

            <Link href="/dashboard" className="block pt-4">
              <button className="w-full group flex items-center justify-center gap-2 rounded-xl bg-[#D7FF3F] px-6 py-4 text-black font-semibold hover:bg-[#D7FF3F]/90 transition-all hover:shadow-[0_0_30px_rgba(215,255,63,0.2)]">
                Create Workspace
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </form>
        </div>

        <p className="text-center text-[#A1A1AA] text-sm mt-8">
          Already verified? <Link href="/login" className="text-white hover:text-[#D7FF3F] transition-colors">Sign in</Link>
        </p>
      </motion.div>
    </div>
  )
}
