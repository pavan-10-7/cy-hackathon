'use client'

import { motion } from 'framer-motion'
import { User, Activity, MapPin, Monitor } from 'lucide-react'

export default function Profile() {
  return (
    <div className="space-y-12 max-w-5xl">
      <div className="space-y-2">
        <h1 className="text-4xl font-black tracking-tight text-white">Team Member Profile</h1>
        <p className="text-[#A1A1AA] text-lg font-light">Manage your organizational identity and review behavioral baselines.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Profile Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="col-span-1 md:col-span-1 p-8 rounded-[32px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] flex flex-col items-center text-center space-y-6"
        >
          <div className="w-32 h-32 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center shadow-[inset_0_0_20px_rgba(255,255,255,0.05)]">
            <User className="w-12 h-12 text-[#A1A1AA]" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Akash Singh</h2>
            <p className="text-[#A1A1AA]">Senior Security Engineer</p>
          </div>
          <div className="w-full h-px bg-white/[0.05]" />
          <div className="w-full flex justify-between items-center text-sm">
            <span className="text-neutral-500 font-medium uppercase tracking-widest">Trust Status</span>
            <span className="text-[#D7FF3F] font-bold px-3 py-1 rounded-full bg-[#D7FF3F]/10 border border-[#D7FF3F]/20">VERIFIED</span>
          </div>
        </motion.div>

        {/* Behavioral Baseline */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="col-span-1 md:col-span-2 p-8 rounded-[32px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] space-y-8"
        >
          <div className="flex items-center gap-3">
            <Activity className="w-5 h-5 text-[#D7FF3F]" />
            <h3 className="text-xl font-bold text-white tracking-tight">Behavioral Baseline</h3>
          </div>
          
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium text-[#A1A1AA]">
                <span>Typing Cadence Match</span>
                <span className="text-white">98%</span>
              </div>
              <div className="h-2 bg-white/[0.05] rounded-full overflow-hidden">
                <div className="h-full bg-[#D7FF3F] w-[98%] shadow-[0_0_10px_#D7FF3F]" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium text-[#A1A1AA]">
                <span>Cursor Velocity Profile</span>
                <span className="text-white">94%</span>
              </div>
              <div className="h-2 bg-white/[0.05] rounded-full overflow-hidden">
                <div className="h-full bg-[#D7FF3F] w-[94%] shadow-[0_0_10px_#D7FF3F]" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium text-[#A1A1AA]">
                <span>Navigation Entropy</span>
                <span className="text-white">91%</span>
              </div>
              <div className="h-2 bg-white/[0.05] rounded-full overflow-hidden">
                <div className="h-full bg-[#D7FF3F] w-[91%] shadow-[0_0_10px_#D7FF3F]" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Active Sessions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-1 md:col-span-3 p-8 rounded-[32px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] space-y-6"
        >
          <h3 className="text-xl font-bold text-white tracking-tight mb-4">Active Sessions</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.05] flex items-start justify-between">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/[0.05] flex items-center justify-center">
                  <Monitor className="w-5 h-5 text-[#D7FF3F]" />
                </div>
                <div>
                  <h4 className="text-white font-medium">MacBook Pro 16"</h4>
                  <p className="text-sm text-[#A1A1AA]">San Francisco, CA • IP: 192.168.1.1</p>
                </div>
              </div>
              <span className="text-xs font-bold text-[#D7FF3F] uppercase tracking-widest px-2 py-1 bg-[#D7FF3F]/10 rounded-md">Current</span>
            </div>

            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/[0.05] flex items-start justify-between opacity-60">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/[0.05] flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-neutral-400" />
                </div>
                <div>
                  <h4 className="text-white font-medium">iPhone 14 Pro</h4>
                  <p className="text-sm text-[#A1A1AA]">San Jose, CA • IP: 10.0.0.45</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  )
}
