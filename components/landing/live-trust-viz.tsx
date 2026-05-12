'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis } from 'recharts'

const generateData = () => {
  return Array.from({ length: 40 }).map((_, i) => ({
    time: i,
    trust: 95 + Math.random() * 4,
  }))
}

export function LiveTrustViz() {
  const [data, setData] = useState(generateData())
  const [currentTrust, setCurrentTrust] = useState(96)
  const [status, setStatus] = useState<'TRUSTED' | 'WARNING' | 'CRITICAL'>('TRUSTED')
  const [statusColor, setStatusColor] = useState('#D7FF3F')

  useEffect(() => {
    const sequence = [
      { trust: 96, status: 'TRUSTED', color: '#D7FF3F', delay: 0 },
      { trust: 92, status: 'TRUSTED', color: '#D7FF3F', delay: 3000 },
      { trust: 81, status: 'WARNING', color: '#FFA500', delay: 6000 },
      { trust: 67, status: 'CRITICAL', color: '#FF4D4D', delay: 9000 },
    ]

    let active = true
    const runSequence = async () => {
      for (const step of sequence) {
        if (!active) break
        await new Promise(r => setTimeout(r, step.delay ? 3000 : 0))
        if (!active) break
        
        setCurrentTrust(step.trust)
        setStatus(step.status as any)
        setStatusColor(step.color)
        
        setData(prev => [...prev.slice(1), { time: prev[prev.length - 1].time + 1, trust: step.trust }])
      }
    }

    runSequence()
    return () => { active = false }
  }, [])

  return (
    <section className="relative py-40 px-6 md:px-12 lg:px-24 max-w-[1400px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        
        {/* LEFT: Text Content */}
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h2 className="text-5xl md:text-7xl font-black tracking-tight leading-[0.9] text-white mb-8">
              Real-Time <br />
              <span className="text-[#A1A1AA]">Degradation</span>
            </h2>
            <p className="text-[#A1A1AA] text-xl leading-relaxed font-light max-w-md">
              Watch how the trust engine reacts the moment anomalous behavior begins. 
              No more waiting for the next login prompt.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex items-center gap-12 p-8 rounded-[32px] bg-white/[0.02] border border-white/[0.05] backdrop-blur-md"
          >
            <div className="flex flex-col">
              <span className="text-neutral-500 text-xs font-semibold tracking-widest uppercase mb-2">Live Score</span>
              <div className="flex items-baseline gap-1">
                <span className="text-7xl font-black tracking-tighter" style={{ color: statusColor }}>
                  {currentTrust}
                </span>
                <span className="text-2xl text-neutral-500 font-light">%</span>
              </div>
            </div>
            
            <div className="h-20 w-px bg-white/[0.08]" />
            
            <div className="flex flex-col justify-center">
              <span className="text-neutral-500 text-xs font-semibold tracking-widest uppercase mb-3">Status</span>
              <div className="flex items-center gap-3">
                <motion.div 
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: statusColor, boxShadow: `0 0 20px ${statusColor}` }}
                />
                <span className="text-2xl font-bold tracking-tight" style={{ color: statusColor }}>
                  {status}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* RIGHT: Live Graph inside large glass panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="relative w-full aspect-[4/3] group perspective-[2000px]"
        >
          {/* Floating ambient glow */}
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] blur-[120px] transition-colors duration-1000 opacity-20 pointer-events-none"
            style={{ backgroundColor: statusColor }}
          />

          <div className="absolute inset-0 rounded-[40px] bg-[#050505]/40 backdrop-blur-[30px] border border-white/[0.08] shadow-[inset_0_0_80px_rgba(255,255,255,0.02),0_40px_100px_-20px_rgba(0,0,0,0.5)] transition-transform duration-700 ease-out group-hover:rotate-x-[2deg] group-hover:-translate-y-2 overflow-hidden flex flex-col p-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#D7FF3F] animate-pulse" />
                <span className="text-sm font-medium tracking-widest text-white/50 uppercase">Live Telemetry</span>
              </div>
              <span className="text-sm font-mono text-white/30">ID: TS-8842-AX</span>
            </div>

            <div className="flex-1 w-full relative z-10">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 10, right: 10, bottom: 10, left: -20 }}>
                  <XAxis dataKey="time" hide />
                  <YAxis domain={[0, 100]} hide />
                  <Line 
                    type="monotone" 
                    dataKey="trust" 
                    stroke={statusColor}
                    strokeWidth={3}
                    dot={false}
                    isAnimationActive={true}
                    animationDuration={1500}
                    style={{ filter: `drop-shadow(0px 4px 12px ${statusColor}60)` }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            {/* Grid overlay for intelligence feel */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none opacity-50 mask-image:linear-gradient(to_bottom,transparent,black)" />
          </div>
        </motion.div>

      </div>
    </section>
  )
}
