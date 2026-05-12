'use client'

import { motion } from 'framer-motion'
import { Shield, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function Login() {
  return (
    <div className="min-h-screen flex">
      {/* Left Side: Visual */}
      <div className="hidden lg:flex flex-1 relative items-center justify-center overflow-hidden bg-[#050505]">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D7FF3F]/[0.05] rounded-full blur-[120px]" />
          <div className="absolute inset-0 opacity-[0.02] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
        
        <div className="relative z-10 flex flex-col items-center">
          <motion.div
            animate={{ y: [-10, 10, -10], rotate: [0, 2, -2, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="w-48 h-48 rounded-full bg-white/[0.02] backdrop-blur-2xl border border-white/[0.05] shadow-[0_0_80px_-20px_rgba(215,255,63,0.3)] flex items-center justify-center mb-12"
          >
            <Shield className="w-20 h-20 text-[#D7FF3F]" />
          </motion.div>
          <h2 className="text-4xl font-black text-white tracking-tight mb-4 text-center">
            Zero Trust.<br/>
            <span className="text-[#A1A1AA]">Absolute Verification.</span>
          </h2>
          <p className="text-[#A1A1AA] text-lg font-light text-center max-w-sm">
            Continuous behavioral trust verification for modern enterprise systems.
          </p>
        </div>
      </div>

      {/* Right Side: Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 lg:p-24 bg-[#050505] relative">
        <div className="w-full max-w-md space-y-10">
          
          <div className="flex flex-col gap-4">
            <div className="inline-flex w-fit items-center gap-2 px-3 py-1.5 rounded-full bg-[#D7FF3F]/10 border border-[#D7FF3F]/20 text-[#D7FF3F] text-xs font-bold tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D7FF3F] animate-pulse" />
              Live Demo Mode
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight">Access Secure Intelligence</h1>
            <p className="text-[#A1A1AA] text-lg">Enter your credentials to access the SOC command center.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white">Work Email</label>
                <input 
                  type="email" 
                  defaultValue="demo@trustshield.ai"
                  className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D7FF3F]/50 focus:bg-white/[0.05] transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-white flex justify-between">
                  Password
                  <span className="text-xs text-neutral-500 hover:text-white cursor-pointer transition-colors">Forgot?</span>
                </label>
                <input 
                  type="password" 
                  defaultValue="••••••••"
                  className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D7FF3F]/50 focus:bg-white/[0.05] transition-colors"
                />
              </div>
            </div>

            <Link href="/dashboard" className="block">
              <button className="w-full group flex items-center justify-center gap-2 rounded-xl bg-[#D7FF3F] px-6 py-4 text-black font-semibold hover:bg-[#D7FF3F]/90 transition-all hover:shadow-[0_0_30px_rgba(215,255,63,0.2)]">
                Authenticate Session
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </form>

          <p className="text-center text-[#A1A1AA] text-sm">
            Don't have an account? <Link href="/signup" className="text-white hover:text-[#D7FF3F] transition-colors">Request Access</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
