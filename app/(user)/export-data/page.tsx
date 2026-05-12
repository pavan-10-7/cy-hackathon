'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Download, ShieldAlert, FileLock2, X, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { useTrustStore } from '@/lib/trust-store'

export default function ExportData() {
  const { triggerSuspiciousBehavior, sessionPhase, trustScore } = useTrustStore()
  const [isExporting, setIsExporting] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [showModal, setShowModal] = useState(false)

  const handleExport = async () => {
    setIsAnalyzing(true)
    
    try {
      await fetch('/api/actions/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'export_data', sessionId: useTrustStore.getState().currentSessionId })
      })
      
      // Trust degradation occurs after the backend verification
      triggerSuspiciousBehavior('Identity confidence reduction detected. Adaptive verification escalated.')
      
      setTimeout(() => {
        setIsAnalyzing(false)
        setShowModal(true)
      }, 2000)
    } catch (e) {
      setIsAnalyzing(false)
    }
  }

  const isAtRisk = sessionPhase === 'critical' || sessionPhase === 'suspicious'

  const getAccentColor = () => {
    if (sessionPhase === 'suspicious') return '#FFA500'
    if (sessionPhase === 'critical') return '#FF4D4D'
    return '#D7FF3F'
  }

  return (
    <>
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
            disabled={isExporting || isAtRisk || isAnalyzing}
            className={`w-full group relative flex items-center justify-center gap-3 rounded-2xl px-6 py-6 font-bold text-lg transition-all duration-500 ease-out 
              ${isAtRisk || isAnalyzing
                ? 'bg-white/[0.05] text-[#A1A1AA] border border-white/[0.1] cursor-not-allowed' 
                : 'bg-[#D7FF3F] text-black hover:scale-[1.02] hover:shadow-[0_0_50px_rgba(215,255,63,0.3)]'
              }`}
          >
            {isAnalyzing ? (
               <div className="flex items-center gap-3 text-[#FFA500]">
                 <div className="flex gap-1.5">
                   <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1, delay: 0 }} className="w-1.5 h-1.5 rounded-full bg-[#FFA500]" />
                   <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-[#FFA500]" />
                   <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-[#FFA500]" />
                 </div>
                 Processing behavioral verification...
               </div>
            ) : isAtRisk ? 'Verification Pending' : 'Export Sensitive Data'}
            {!isExporting && !isAtRisk && !isAnalyzing && <Download className="w-5 h-5" />}
          </button>
        </div>

        {/* RIGHT: Live Monitor Panel */}
        <motion.div 
          animate={{
            borderColor: sessionPhase === 'suspicious' ? 'rgba(255,165,0,0.3)' : sessionPhase === 'critical' ? 'rgba(255,77,77,0.3)' : 'rgba(255,255,255,0.05)',
            boxShadow: sessionPhase === 'suspicious' ? 'inset 0 0 80px rgba(255,165,0,0.1)' : sessionPhase === 'critical' ? 'inset 0 0 80px rgba(255,77,77,0.1)' : 'inset 0 0 0 rgba(0,0,0,0)'
          }}
          transition={{ duration: 1 }}
          className="rounded-[40px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] p-10 flex flex-col items-center justify-center relative overflow-hidden"
        >
          <h2 className="absolute top-8 left-8 text-sm font-semibold tracking-widest text-neutral-500 uppercase">Live Telemetry</h2>
          
          <div className={`relative flex flex-col items-center transition-all duration-300 ${isAtRisk ? 'animate-pulse' : ''}`}>
            <motion.div 
              animate={{ color: getAccentColor() }}
              transition={{ duration: 1 }}
              className="text-9xl font-black tracking-tighter"
            >
              {Math.round(trustScore)}
            </motion.div>
            <span className="text-xl text-neutral-400 font-medium tracking-widest mt-2">TRUST SCORE</span>
          </div>

          {isAtRisk && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`absolute bottom-10 flex items-center gap-3 px-6 py-3 rounded-full border font-bold tracking-widest uppercase text-sm ${
                sessionPhase === 'suspicious' ? 'bg-[#FFA500]/10 border-[#FFA500]/30 text-[#FFA500]' : 'bg-[#FF4D4D]/10 border-[#FF4D4D]/30 text-[#FF4D4D]'
              }`}
            >
              <ShieldAlert className="w-5 h-5" />
              <span>{sessionPhase === 'suspicious' ? 'Analyzing' : 'Anomaly Active'}</span>
            </motion.div>
          )}
        </motion.div>

      </div>
      </div>

      {/* Cinematic Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
              style={{
                background: 'rgba(10,10,10,0.85)',
                backdropFilter: 'blur(30px)',
                border: '1px solid rgba(255,255,255,0.06)'
              }}
              className="w-full max-w-lg rounded-[32px] p-8 shadow-[0_40px_100px_-20px_rgba(255,165,0,0.2),inset_0_0_40px_rgba(255,165,0,0.05)] pointer-events-auto relative overflow-hidden"
            >
              {/* Subtle amber glow in background */}
              <div className="absolute inset-0 bg-[#FFA500] opacity-[0.03] pointer-events-none" />

              <div className="flex justify-end relative z-10">
                <button onClick={() => setShowModal(false)} className="text-neutral-500 hover:text-white transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col items-center text-center mt-2 mb-8 relative z-10">
                <div className="w-20 h-20 rounded-full bg-[#FFA500]/10 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(255,165,0,0.2)]">
                  <ShieldCheck className="w-10 h-10 text-[#FFA500]" />
                </div>
                <h3 className="text-3xl font-black text-white mb-3">Verification Required</h3>
                <p className="text-[#A1A1AA] text-lg leading-relaxed">
                  We detected unusual interaction patterns during this sensitive action. Please complete additional verification to continue.
                </p>
              </div>

              <div className="space-y-4 relative z-10">
                <button className="w-full rounded-2xl bg-[#D7FF3F] px-6 py-4 text-black font-bold text-lg hover:bg-[#D7FF3F]/90 hover:shadow-[0_0_30px_rgba(215,255,63,0.3)] transition-all">
                  Verify Identity
                </button>
                <button onClick={() => setShowModal(false)} className="w-full rounded-2xl bg-white/[0.03] border border-white/[0.05] px-6 py-4 text-white font-medium hover:bg-white/[0.06] transition-colors">
                  Cancel Export
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </>
  )
}
