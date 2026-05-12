'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useTrustStore } from '@/lib/trust-store'

export function GlobalBackground() {
  const [mounted, setMounted] = useState(false)
  const { sessionPhase } = useTrustStore()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  // Define colors based on phase
  const getColors = () => {
    switch (sessionPhase) {
      case 'trusted':
        return { c1: '#D7FF3F', c2: '#00FFAE', c3: '#D7FF3F' }
      case 'monitoring':
        return { c1: '#A1A1AA', c2: '#D7FF3F', c3: '#A1A1AA' }
      case 'suspicious':
        return { c1: '#FFA500', c2: '#FFD700', c3: '#FFA500' }
      case 'critical':
        return { c1: '#FF4D4D', c2: '#FF0000', c3: '#FF4D4D' }
      default:
        return { c1: '#D7FF3F', c2: '#00FFAE', c3: '#D7FF3F' }
    }
  }

  const { c1, c2, c3 } = getColors()

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#050505] transition-colors duration-1000">
      {/* Layer 2: Large blurred radial gradients */}
      <motion.div 
        animate={{ backgroundColor: `${c1}08` }} // 08 hex is ~3% opacity
        transition={{ duration: 1.5 }}
        className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full blur-[150px] mix-blend-screen" 
      />
      <motion.div 
        animate={{ backgroundColor: `${c2}05` }} // 05 hex is ~2% opacity
        transition={{ duration: 1.5 }}
        className="absolute top-1/2 -left-[400px] w-[1000px] h-[1000px] rounded-full blur-[150px] mix-blend-screen" 
      />
      <motion.div 
        animate={{ backgroundColor: `${c3}05` }}
        transition={{ duration: 1.5 }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] rounded-full blur-[200px] mix-blend-screen" 
      />

      {/* Layer 3: Soft animated noise overlay (simulate depth, very subtle) */}
      <div className="absolute inset-0 opacity-[0.015] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* Layer 4: Large floating blurred orbs */}
      <motion.div
        animate={{
          x: [0, 150, 0, -150, 0],
          y: [0, 100, 200, 100, 0],
          scale: [1, 1.1, 1, 1.1, 1],
          backgroundColor: `${c1}05`
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
          backgroundColor: { duration: 1.5 }
        }}
        className="absolute top-[20%] right-[30%] w-[600px] h-[600px] rounded-full blur-[160px]"
      />

      <motion.div
        animate={{
          x: [0, -200, 0, 200, 0],
          y: [0, -150, 0, 150, 0],
          scale: [1, 1.2, 1, 1.2, 1],
          backgroundColor: `${c2}04`
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear",
          backgroundColor: { duration: 1.5 }
        }}
        className="absolute bottom-[20%] left-[20%] w-[700px] h-[700px] rounded-full blur-[180px]"
      />
      
      {/* Critical Red Vignette */}
      <motion.div
        animate={{ opacity: sessionPhase === 'critical' ? 1 : 0 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(255,0,0,0.1)]"
      />
    </div>
  )
}
