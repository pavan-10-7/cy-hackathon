'use client'

import { motion } from 'framer-motion'
import { MonitorPlay, MousePointer2, Focus, Target } from 'lucide-react'

export default function LiveSession() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Live Session Playback</h1>
          <p className="text-[#A1A1AA] text-sm">Real-time telemetry and interaction replay.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#D7FF3F]/10 border border-[#D7FF3F]/20">
          <div className="w-2 h-2 rounded-full bg-[#D7FF3F] animate-pulse" />
          <span className="text-xs font-bold text-[#D7FF3F] uppercase tracking-widest">Recording Active</span>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Playback Canvas */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="col-span-12 lg:col-span-9 h-[600px] rounded-[32px] bg-[#050505] border border-white/[0.1] relative overflow-hidden flex items-center justify-center"
        >
          {/* Simulated App Background */}
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />
          
          <div className="relative z-10 w-3/4 h-3/4 border border-white/[0.05] rounded-xl flex flex-col p-4 bg-white/[0.01]">
            <div className="w-full h-8 border-b border-white/[0.05] flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-white/[0.1]" />
              <div className="w-3 h-3 rounded-full bg-white/[0.1]" />
              <div className="w-3 h-3 rounded-full bg-white/[0.1]" />
            </div>
            {/* Simulated Cursor Trail */}
            <motion.div 
              animate={{
                x: [100, 300, 200, 500, 100],
                y: [100, 50, 200, 150, 100]
              }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              className="absolute z-50 flex flex-col items-center"
            >
              <MousePointer2 className="w-6 h-6 text-[#D7FF3F]" />
              <span className="mt-2 text-[10px] font-mono text-[#D7FF3F] bg-[#D7FF3F]/10 px-1 rounded">Akash</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Telemetry Panel */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="col-span-12 lg:col-span-3 space-y-6"
        >
          <div className="p-6 rounded-[24px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05]">
            <h3 className="text-sm font-semibold tracking-widest text-neutral-500 uppercase mb-4">Interaction Heatmap</h3>
            <div className="flex items-center gap-3 text-white mb-2">
              <Target className="w-4 h-4 text-[#FF4D4D]" /> Focus Entropy: High
            </div>
            <div className="flex items-center gap-3 text-white">
              <Focus className="w-4 h-4 text-[#D7FF3F]" /> Input Cadence: Normal
            </div>
          </div>
          
          <div className="p-6 rounded-[24px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05]">
            <h3 className="text-sm font-semibold tracking-widest text-neutral-500 uppercase mb-4">Session Info</h3>
            <ul className="space-y-3 text-sm text-[#A1A1AA]">
              <li><strong className="text-white">IP:</strong> 192.168.1.1</li>
              <li><strong className="text-white">Device:</strong> MacBook Pro</li>
              <li><strong className="text-white">Duration:</strong> 12m 45s</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
