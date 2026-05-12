'use client'

import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight"
import { motion } from "framer-motion"
import Link from "next/link"
 
export function SplineSceneBasic() {
  return (
    <div className="w-full h-[calc(100vh-80px)] max-h-[900px] min-h-[600px] relative overflow-visible pt-4 pb-8 flex items-center">
      <Spotlight
        className="-top-40 left-0 md:-left-20 md:-top-20"
        fill="#D7FF3F"
      />
      
      <div className="flex h-full flex-col md:flex-row items-center gap-12 max-w-[1400px] mx-auto">
        
        {/* Left content: 40% */}
        <div className="w-full md:w-[40%] relative z-10 flex flex-col justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/[0.08] bg-white/[0.02] backdrop-blur-xl px-5 py-2 text-sm text-[#D7FF3F] uppercase tracking-widest font-medium"
          >
            <span className="w-2 h-2 rounded-full bg-[#D7FF3F] animate-pulse shadow-[0_0_10px_#D7FF3F]" />
            Live Trust Engine
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            className="text-7xl md:text-[6rem] lg:text-[7rem] font-black tracking-tighter leading-[0.85] text-white"
          >
            Trust Shouldn't End <br />
            <span className="text-[#A1A1AA]">At Login.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="mt-10 text-[#A1A1AA] max-w-[420px] text-xl leading-relaxed font-light"
          >
            AI-powered behavioral trust intelligence that continuously verifies user identity throughout an active session.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="mt-12 flex flex-col sm:flex-row gap-6"
          >
            <Link href="/login" className="rounded-2xl bg-[#D7FF3F] px-8 py-4 text-black font-semibold text-lg hover:scale-[1.03] transition-all duration-300 hover:shadow-[0_0_50px_rgba(215,255,63,0.4)] flex items-center justify-center">
              Login
            </Link>

            <Link href="/admin" className="rounded-2xl border border-white/[0.08] bg-white/[0.02] backdrop-blur-md px-8 py-4 text-white font-medium hover:bg-white/[0.06] hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] transition-all duration-300 flex items-center justify-center">
              Admin Dashboard
            </Link>
          </motion.div>
        </div>

        {/* Right content: 60% */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="w-full md:w-[60%] relative h-[400px] md:h-[600px] lg:h-[700px] group perspective-[2000px]"
        >
          <div className="absolute inset-0 rounded-[40px] bg-white/[0.03] backdrop-blur-[20px] border border-white/[0.06] shadow-[inset_0_0_80px_rgba(255,255,255,0.02),0_40px_100px_-20px_rgba(0,0,0,0.5)] transition-transform duration-700 ease-out group-hover:rotate-x-[2deg] group-hover:-translate-y-4 overflow-hidden flex items-center justify-center">
            {/* Ambient inner glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#D7FF3F]/10 via-transparent to-transparent opacity-50 mix-blend-overlay pointer-events-none" />
            
            <SplineScene 
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-[120%] h-[120%] pointer-events-auto"
            />
          </div>
        </motion.div>
      </div>
    </div>
  )
}
