'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts'
import { useTrustStore } from '@/lib/trust-store'
import { Shield, Activity, Bot, User, AlertTriangle } from 'lucide-react'
import { useEffect, useState } from 'react'

const graphData = Array.from({ length: 40 }).map((_, i) => ({ time: i, trust: 95 + Math.random() * 5 }))

export default function AdminOverview() {
  const { trustScore, sessionStatus, humanConfidence, botRisk, threatLogs, isThreatActive, sessionPhase } = useTrustStore()
  const [data, setData] = useState(graphData)
  const [mounted, setMounted] = useState(false)

  // Match glowing accent based on global state
  const getAccentColor = () => {
    switch (sessionPhase) {
      case 'trusted': return '#D7FF3F'
      case 'monitoring': return '#A1A1AA'
      case 'suspicious': return '#FFA500'
      case 'critical': return '#FF4D4D'
      default: return '#D7FF3F'
    }
  }

  const accentColor = getAccentColor()

  useEffect(() => {
    setMounted(true)
    const interval = setInterval(() => {
      setData(prev => [...prev.slice(1), { time: prev[prev.length - 1].time + 1, trust: trustScore + (Math.random() * 4 - 2) }])
    }, 1000)
    return () => clearInterval(interval)
  }, [trustScore])

  if (!mounted) return null;

  return (
    <div className="grid grid-cols-12 gap-6 min-h-[800px]">
      
      {/* COLUMN 1: Massive Trust Ring + Human/Bot (Span 4) */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
        
        {/* Massive Trust Ring */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 rounded-[40px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] p-10 flex flex-col items-center justify-center relative overflow-hidden group"
        >
          <div 
            className="absolute inset-0 opacity-20 blur-[100px] transition-colors duration-1000 pointer-events-none"
            style={{ backgroundColor: accentColor }}
          />
          
          <h2 className="absolute top-8 left-8 text-sm font-semibold tracking-widest text-neutral-500 uppercase">Live Trust Index</h2>
          
          <div className="relative w-64 h-64 flex items-center justify-center mt-8">
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle cx="128" cy="128" r="120" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="4" />
              <motion.circle 
                cx="128" cy="128" r="120" fill="none" 
                stroke={accentColor} 
                strokeWidth="8"
                strokeLinecap="round"
                initial={{ strokeDasharray: "0 1000" }}
                animate={{ strokeDasharray: `${(trustScore / 100) * 754} 1000` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                style={{ filter: `drop-shadow(0 0 20px ${accentColor})` }}
              />
            </svg>
            
            <div className="flex flex-col items-center">
              <motion.span 
                key={trustScore}
                initial={{ scale: 1.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-7xl font-black tracking-tighter text-white"
              >
                {Math.round(trustScore)}
              </motion.span>
              <span className="text-xl font-medium tracking-widest mt-2" style={{ color: accentColor }}>
                {sessionStatus}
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
              <span className="text-white">{humanConfidence}%</span>
            </div>
            <div className="h-2 w-full bg-white/[0.05] rounded-full overflow-hidden">
              <motion.div 
                animate={{ width: `${humanConfidence}%` }} 
                transition={{ duration: 1 }}
                className="h-full bg-[#D7FF3F] shadow-[0_0_10px_#D7FF3F]" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center text-sm font-medium">
              <div className="flex items-center gap-2 text-white"><Bot className="w-4 h-4 text-[#FF4D4D]" /> Bot Risk</div>
              <span className="text-white">{botRisk}%</span>
            </div>
            <div className="h-2 w-full bg-white/[0.05] rounded-full overflow-hidden">
              <motion.div 
                animate={{ width: `${botRisk}%` }} 
                transition={{ duration: 1 }}
                className="h-full bg-[#FF4D4D] shadow-[0_0_10px_#FF4D4D]" 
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
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Activity className="w-32 h-32 text-white" />
          </div>
          
          <h2 className="text-sm font-semibold tracking-widest text-neutral-500 uppercase mb-6 flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full animate-pulse ${isThreatActive ? 'bg-[#FF4D4D]' : 'bg-[#D7FF3F]'}`} />
            AI Reasoning Engine
          </h2>
          
          <div className="text-white text-lg font-light leading-relaxed space-y-2">
            {!isThreatActive ? (
              <p className="text-neutral-300">Session maintains consistent behavioral baseline. Mouse dynamics and typing cadence align with historical user profile.</p>
            ) : (
              <div className="text-[#FF4D4D]">
                <p className="font-medium mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" /> Trust reduced because:
                </p>
                <motion.ul 
                  initial="hidden" animate="visible"
                  variants={{ visible: { transition: { staggerChildren: 0.5 } } }}
                  className="list-disc pl-5 space-y-1"
                >
                  <motion.li variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>abnormal cursor acceleration</motion.li>
                  <motion.li variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>inconsistent typing cadence</motion.li>
                  <motion.li variants={{ hidden: { opacity: 0, x: -10 }, visible: { opacity: 1, x: 0 } }}>navigation entropy spike</motion.li>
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
          <h2 className="text-sm font-semibold tracking-widest text-neutral-500 uppercase mb-6">Trust Timeline</h2>
          <div className="flex-1 w-full min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <YAxis domain={[0, 100]} hide />
                <Line 
                  type="monotone" 
                  dataKey="trust" 
                  stroke={accentColor} 
                  strokeWidth={3}
                  dot={false}
                  isAnimationActive={false}
                  style={{ filter: `drop-shadow(0px 4px 12px ${accentColor}60)` }}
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
        className="col-span-12 lg:col-span-3 rounded-[40px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] p-6 flex flex-col h-full"
      >
        <div className="flex items-center justify-between mb-8 px-2">
          <h2 className="text-sm font-semibold tracking-widest text-neutral-500 uppercase">Live Threat Feed</h2>
          <Shield className={`w-5 h-5 ${isThreatActive ? 'text-[#FF4D4D] animate-pulse' : 'text-[#A1A1AA]'}`} />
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
                  className={`p-4 rounded-2xl border ${
                    log.severity === 'high' 
                      ? 'bg-[#FF4D4D]/10 border-[#FF4D4D]/30 shadow-[inset_0_0_20px_rgba(255,77,77,0.1)]' 
                      : 'bg-white/[0.02] border-white/[0.05]'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${log.severity === 'high' ? 'bg-[#FF4D4D] animate-pulse' : 'bg-[#D7FF3F]'}`} />
                    <span className="text-xs text-neutral-400 font-mono">
                      {log.timestamp.toLocaleTimeString()}
                    </span>
                  </div>
                  <p className={`text-sm ${log.severity === 'high' ? 'text-[#FF4D4D] font-medium' : 'text-neutral-300'}`}>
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
