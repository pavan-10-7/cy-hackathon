'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Download, ShieldAlert, AlertTriangle, FileLock2, X } from 'lucide-react'
import { useState } from 'react'
import { useTrustStore } from '@/lib/trust-store'
import Link from 'next/link'

export default function ExportData() {
  const { triggerAnomaly, sessionPhase, trustScore } = useTrustStore()
  const [isExporting, setIsExporting] = useState(false)
  const [showModal, setShowModal] = useState(false)

  const handleExport = () => {
    setIsExporting(true)
    
    // Simulate slight delay before AI detects anomaly
    setTimeout(() => {
      triggerAnomaly('Abnormal data exfiltration pattern detected. Behavioral entropy mismatch.')
      setShowModal(true)
      setIsExporting(false)
    }, 1500)
  }

  const isCritical = sessionPhase === 'critical'

  return (
    <div className={`relative min-h-[800px] transition-all duration-1000 ${showModal ? 'blur-sm brightness-50' : ''}`}>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* LEFT: Export Panel */}
        <div className="space-y-8">
          <div>
            <h1 className="text-5xl font-black tracking-tight text-white mb-4">Export Data</h1>
            <p className="text-[#A1A1AA] text-lg font-light max-w-md">
              Download sensitive organizational records. All export actions are continuously verified by the Trust Engine.
            </p>
          </div>

          <div className="space-y-4">
            {['Customer PII Database', 'Q3 Financial Projections', 'API Secret Keys', 'Employee Roster'].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/[0.05] flex items-center justify-center">
                    <FileLock2 className="w-5 h-5 text-neutral-400" />
                  </div>
                  <span className="text-white font-medium">{item}</span>
                </div>
                <div className="w-4 h-4 rounded-full border-2 border-white/20" />
              </div>
            ))}
          </div>

          <button 
            onClick={handleExport}
            disabled={isExporting || isCritical}
            className={`w-full group relative flex items-center justify-center gap-3 rounded-2xl px-6 py-6 font-bold text-lg transition-all duration-500 ease-out 
              ${isCritical 
                ? 'bg-[#FF4D4D]/20 text-[#FF4D4D] border border-[#FF4D4D]/30 cursor-not-allowed' 
                : 'bg-[#D7FF3F] text-black hover:scale-[1.02] hover:shadow-[0_0_50px_rgba(215,255,63,0.3)]'
              }`}
          >
            {isExporting ? 'Initiating Export...' : isCritical ? 'Export Blocked' : 'Export Sensitive Data'}
            {!isExporting && !isCritical && <Download className="w-5 h-5" />}
          </button>
        </div>

        {/* RIGHT: Live Monitor Panel */}
        <motion.div 
          animate={{
            borderColor: isCritical ? 'rgba(255,77,77,0.3)' : 'rgba(255,255,255,0.05)',
            boxShadow: isCritical ? 'inset 0 0 80px rgba(255,77,77,0.1)' : 'inset 0 0 0 rgba(0,0,0,0)'
          }}
          transition={{ duration: 1 }}
          className="rounded-[40px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] p-10 flex flex-col items-center justify-center relative overflow-hidden"
        >
          <h2 className="absolute top-8 left-8 text-sm font-semibold tracking-widest text-neutral-500 uppercase">Live Telemetry</h2>
          
          <div className={`relative flex flex-col items-center transition-all duration-300 ${isCritical ? 'animate-pulse' : ''}`}>
            <motion.div 
              animate={{ color: isCritical ? '#FF4D4D' : '#D7FF3F' }}
              transition={{ duration: 1 }}
              className="text-9xl font-black tracking-tighter"
            >
              {Math.round(trustScore)}
            </motion.div>
            <span className="text-xl text-neutral-400 font-medium tracking-widest mt-2">TRUST SCORE</span>
          </div>

          {isCritical && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute bottom-10 flex items-center gap-3 px-6 py-3 rounded-full bg-[#FF4D4D]/10 border border-[#FF4D4D]/30 text-[#FF4D4D]"
            >
              <ShieldAlert className="w-5 h-5" />
              <span className="font-bold tracking-widest uppercase text-sm">Anomaly Active</span>
            </motion.div>
          )}
        </motion.div>

      </div>

      {/* Cinematic Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
              className="w-full max-w-lg bg-[#050505] border border-[#FF4D4D]/30 rounded-[32px] p-8 shadow-[0_40px_100px_-20px_rgba(255,77,77,0.4),inset_0_0_40px_rgba(255,77,77,0.1)] pointer-events-auto"
            >
              <div className="flex justify-end">
                <button onClick={() => setShowModal(false)} className="text-neutral-500 hover:text-white transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col items-center text-center mt-2 mb-8">
                <div className="w-20 h-20 rounded-full bg-[#FF4D4D]/10 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(255,77,77,0.3)]">
                  <AlertTriangle className="w-10 h-10 text-[#FF4D4D] animate-pulse" />
                </div>
                <h3 className="text-3xl font-black text-white mb-3">Verification Required</h3>
                <p className="text-[#A1A1AA] text-lg leading-relaxed">
                  Behavioral anomaly detected during sensitive action. Your typing cadence and cursor velocity do not match historical baselines.
                </p>
              </div>

              <div className="space-y-4">
                <button className="w-full rounded-xl bg-[#FF4D4D] px-6 py-4 text-black font-bold hover:bg-[#FF4D4D]/90 transition-colors">
                  Authenticate via Hardware Key
                </button>
                <Link href="/admin" className="block w-full">
                  <button className="w-full rounded-xl bg-white/[0.05] border border-white/[0.1] px-6 py-4 text-white font-medium hover:bg-white/[0.1] transition-colors">
                    View Admin SOC Dashboard
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  )
}
