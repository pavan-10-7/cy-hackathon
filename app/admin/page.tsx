'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts'
import { useTrustStore } from '@/lib/trust-store'
import { Shield, Activity, Bot, User, AlertTriangle, Fingerprint } from 'lucide-react'
import { useEffect, useState } from 'react'

const initialGraphData = Array.from({ length: 40 }).map((_, i) => ({ time: i, trust: 96 }))

export default function AdminOverview() {
  const { trustScore, sessionStatus, humanConfidence, botRisk, threatLogs, isThreatActive, sessionPhase, liveEvents, resolveThreats, triggerAnomaly, triggerSuspiciousBehavior } = useTrustStore()
  const [data, setData] = useState(initialGraphData)
  const [mounted, setMounted] = useState(false)

  // Subtle enterprise tension colors
  const getAccentColor = () => {
    switch (sessionPhase) {
      case 'trusted': return '#D7FF3F'
      case 'monitoring': return '#A1A1AA'
      case 'suspicious': return '#FFA500' // Amber
      case 'critical': return '#E63946' // Softer red, professional
      default: return '#D7FF3F'
    }
  }

  const accentColor = getAccentColor()

  useEffect(() => {
    setMounted(true)
    const interval = setInterval(() => {
      setData(prev => {
        // Only subtle fluctuations when trusted to show it's "alive"
        const jitter = sessionPhase === 'trusted' ? (Math.random() * 2 - 1) : 0;
        return [...prev.slice(1), { time: prev[prev.length - 1].time + 1, trust: trustScore + jitter }]
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [trustScore, sessionPhase])

  if (!mounted) return null;

  return (
    <div className="grid grid-cols-12 gap-6 min-h-[800px]">
      
      {/* Admin Demo Control Panel */}
      <div className="col-span-12 rounded-[40px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] p-8 flex flex-col gap-6">
        <h2 className="text-sm font-semibold tracking-widest text-neutral-500 uppercase flex items-center gap-2">
          <Fingerprint className="w-4 h-4" /> Live Demo Control Panel
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button onClick={resolveThreats} className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] text-left hover:bg-white/[0.06] transition-colors group">
            <div className="font-bold mb-1 text-[#D7FF3F]">Restore Trust</div>
            <div className="text-xs text-neutral-500 group-hover:text-neutral-400">Resets session to trusted baseline</div>
          </button>
          <button onClick={() => triggerSuspiciousBehavior("Behavioral drift: Interaction hesitation variance detected")} className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] text-left hover:bg-white/[0.06] transition-colors group">
            <div className="font-bold mb-1 text-[#FFA500]">Insider Threat</div>
            <div className="text-xs text-neutral-500 group-hover:text-neutral-400">Creates a hesitation spike (Amber)</div>
          </button>
          <button onClick={() => triggerAnomaly("Automated scraping tools detected: cursor acceleration spike")} className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] text-left hover:bg-white/[0.06] transition-colors group">
            <div className="font-bold mb-1 text-[#E63946]">Automated Bot</div>
            <div className="text-xs text-neutral-500 group-hover:text-neutral-400">Spikes bot risk and drops trust (Red)</div>
          </button>
          <button onClick={() => triggerAnomaly("Privileged escalation: Unauthorized admin access attempt")} className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] text-left hover:bg-white/[0.06] transition-colors group">
            <div className="font-bold mb-1 text-[#E63946]">Privileged Escalation</div>
            <div className="text-xs text-neutral-500 group-hover:text-neutral-400">Forces immediate critical state (Red)</div>
          </button>
        </div>
      </div>
      
      {/* COLUMN 1: Trust Ring + Human/Bot (Span 4) */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
        
        {/* Massive Trust Ring */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 rounded-[40px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] p-10 flex flex-col items-center justify-center relative overflow-hidden group"
        >
          <div 
            className="absolute inset-0 opacity-[0.08] blur-[100px] transition-colors duration-1000 pointer-events-none"
            style={{ backgroundColor: accentColor }}
          />
          
          <h2 className="absolute top-8 left-8 text-sm font-semibold tracking-widest text-neutral-500 uppercase flex items-center gap-2">
            <Fingerprint className="w-4 h-4" /> Live Trust Index
          </h2>
          
          <div className="relative w-64 h-64 flex items-center justify-center mt-8">
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle cx="128" cy="128" r="120" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
              <motion.circle 
                cx="128" cy="128" r="120" fill="none" 
                stroke={accentColor} 
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ strokeDasharray: "0 1000" }}
                animate={{ strokeDasharray: `${(trustScore / 100) * 754} 1000` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                style={{ filter: `drop-shadow(0 0 10px ${accentColor}80)` }}
              />
            </svg>
            
            <div className="flex flex-col items-center">
              <motion.span 
                key={trustScore}
                initial={{ scale: 1.1, opacity: 0.8 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-7xl font-black tracking-tighter text-white"
              >
                {Math.round(trustScore)}
              </motion.span>
              <span className="text-xl font-medium tracking-widest mt-2" style={{ color: accentColor }}>
                {sessionPhase === 'suspicious' ? 'VERIFYING' : sessionStatus}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Human vs Bot Panel */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="h-48 rounded-[32px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] p-8 flex flex-col justify-center gap-6"
        >
          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm font-medium">
              <div className="flex items-center gap-2 text-white"><User className="w-4 h-4 text-[#D7FF3F]" /> Human Confidence</div>
              <span className="text-white">{Math.round(humanConfidence)}%</span>
            </div>
            <div className="h-2 w-full bg-white/[0.05] rounded-full overflow-hidden">
              <motion.div 
                animate={{ width: `${humanConfidence}%`, backgroundColor: humanConfidence > 50 ? '#D7FF3F' : '#FFA500' }} 
                transition={{ duration: 1 }}
                className="h-full shadow-[0_0_10px_currentColor]" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm font-medium">
              <div className="flex items-center gap-2 text-white"><Bot className="w-4 h-4 text-[#E63946]" /> Bot Risk</div>
              <span className="text-white">{Math.round(botRisk)}%</span>
            </div>
            <div className="h-2 w-full bg-white/[0.05] rounded-full overflow-hidden">
              <motion.div 
                animate={{ width: `${botRisk}%`, backgroundColor: botRisk > 40 ? '#E63946' : '#A1A1AA' }} 
                transition={{ duration: 1 }}
                className="h-full shadow-[0_0_10px_currentColor]" 
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* COLUMN 2: AI Reasoning + Graph (Span 5) */}
      <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
        
        {/* Floating AI Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="h-64 rounded-[40px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
            <Activity className="w-32 h-32 text-white" />
          </div>
          
          <h2 className="text-sm font-semibold tracking-widest text-neutral-500 uppercase mb-6 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor, boxShadow: `0 0 10px ${accentColor}` }} />
            AI Reasoning Engine
          </h2>
          
          <div className="text-white text-lg font-light leading-relaxed space-y-2">
            {sessionPhase === 'trusted' ? (
              <p className="text-neutral-300">Session maintains consistent behavioral baseline. Mouse dynamics and interaction cadence align with historical user profile.</p>
            ) : (
              <div style={{ color: accentColor }}>
                <p className="font-medium mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" /> Behavioral drift detected:
                </p>
                <motion.ul 
                  initial="hidden" animate="visible"
                  variants={{ visible: { transition: { staggerChildren: 0.3 } } }}
                  className="list-disc pl-5 space-y-1 text-sm mt-4 text-neutral-300"
                >
                  <motion.li variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>Anomaly threshold crossed during sensitive action</motion.li>
                  <motion.li variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>Interaction timing deviation from historical baseline</motion.li>
                  <motion.li variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>Adaptive verification required to restore confidence</motion.li>
                </motion.ul>
              </div>
            )}
          </div>
        </motion.div>

        {/* Wide Trust Timeline Graph */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="flex-1 rounded-[40px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] p-8 flex flex-col"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-semibold tracking-widest text-neutral-500 uppercase">Trust Timeline</h2>
            <div className="flex items-center gap-2 text-xs font-mono text-neutral-500">
              <span className="w-2 h-2 rounded-full bg-[#D7FF3F]" /> Live Sync
            </div>
          </div>
          <div className="flex-1 w-full min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <YAxis domain={[0, 100]} hide />
                <Line 
                  type="stepAfter" 
                  dataKey="trust" 
                  stroke={accentColor} 
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                  style={{ filter: `drop-shadow(0px 4px 12px ${accentColor}40)` }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* COLUMN 3: Tall Live Feed (Span 3) */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="col-span-12 lg:col-span-3 rounded-[40px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] p-6 flex flex-col h-full relative overflow-hidden"
      >
        <div className="flex items-center justify-between mb-8 px-2 relative z-20">
          <h2 className="text-sm font-semibold tracking-widest text-neutral-500 uppercase">Live Threat Feed</h2>
          <Shield className="w-5 h-5 text-neutral-500" style={{ color: sessionPhase !== 'trusted' ? accentColor : undefined }} />
        </div>
        
        <div className="flex-1 overflow-hidden relative">
          {/* Gradient mask for scrolling */}
          <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-b from-[#050505] to-transparent z-10" />
          <div className="absolute bottom-0 inset-x-0 h-10 bg-gradient-to-t from-[#050505] to-transparent z-10" />
          
          <div className="flex flex-col gap-3 h-[600px] overflow-y-auto pr-2 pb-10">
            <AnimatePresence initial={false}>
              {threatLogs.map((log) => (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, y: -20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05]"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: log.severity === 'high' ? '#E63946' : log.severity === 'medium' ? '#FFA500' : '#D7FF3F' }} />
                    <span className="text-xs text-neutral-500 font-mono">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-300 font-medium">
                    {log.message}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
