'use client'

import { motion } from 'framer-motion'
import { ShieldAlert, KeyRound, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { useTrustStore } from '@/lib/trust-store'

export default function ChangePassword() {
  const { triggerAnomaly, resolveThreats, sessionPhase } = useTrustStore()
  const [isUpdating, setIsUpdating] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsUpdating(true)
    
    // Changing password simulates an immediate trust evaluation trigger
    triggerAnomaly('High-risk action initiated: Password change. Waiting for behavioral verification.')
    
    setTimeout(() => {
      resolveThreats()
      setIsUpdating(false)
      setIsSuccess(true)
    }, 4000)
  }

  const isCritical = sessionPhase === 'critical'

  return (
    <div className="max-w-2xl mx-auto space-y-12">
      <div className="space-y-2 text-center">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center mb-6">
          <KeyRound className="w-8 h-8 text-[#D7FF3F]" />
        </div>
        <h1 className="text-4xl font-black tracking-tight text-white">Change Password</h1>
        <p className="text-[#A1A1AA] text-lg font-light">This is a high-security action. Your session behavior is being evaluated.</p>
      </div>

      <motion.div 
        animate={{
          borderColor: isCritical ? 'rgba(255,77,77,0.3)' : 'rgba(255,255,255,0.05)',
          boxShadow: isCritical ? '0 0 40px rgba(255,77,77,0.1)' : '0 0 0 rgba(0,0,0,0)'
        }}
        transition={{ duration: 0.5 }}
        className="p-8 md:p-10 rounded-[32px] bg-white/[0.02] backdrop-blur-xl border relative overflow-hidden"
      >
        {isSuccess ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center text-center py-10 space-y-4"
          >
            <CheckCircle2 className="w-16 h-16 text-[#D7FF3F]" />
            <h2 className="text-2xl font-bold text-white">Password Updated</h2>
            <p className="text-[#A1A1AA]">Your behavioral signature matched. Action approved.</p>
          </motion.div>
        ) : (
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Current Password</label>
              <input 
                type="password" 
                required
                className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D7FF3F]/50 transition-colors"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-white">New Password</label>
              <input 
                type="password" 
                required
                className="w-full bg-white/[0.03] border border-white/[0.05] rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D7FF3F]/50 transition-colors"
              />
            </div>

            <button 
              type="submit"
              disabled={isUpdating}
              className={`w-full relative flex items-center justify-center gap-2 rounded-xl px-6 py-4 font-bold transition-all duration-500 ease-out 
                ${isUpdating 
                  ? 'bg-[#FF4D4D]/20 text-[#FF4D4D] border border-[#FF4D4D]/30' 
                  : 'bg-[#D7FF3F] text-black hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(215,255,63,0.2)]'
                }`}
            >
              {isUpdating ? 'Verifying Behavior...' : 'Update Password'}
              {isUpdating && <ShieldAlert className="w-5 h-5 animate-pulse" />}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  )
}
