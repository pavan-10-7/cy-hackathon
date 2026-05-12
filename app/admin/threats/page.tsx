'use client'

import { motion } from 'framer-motion'
import { ShieldAlert, AlertOctagon, Terminal } from 'lucide-react'
import { useTrustStore } from '@/lib/trust-store'
import { useEffect, useState } from 'react'

export default function Threats() {
  const { threatLogs } = useTrustStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null;

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-black tracking-tight text-white">Active Threats</h1>
        <p className="text-[#A1A1AA] text-lg font-light">Monitor critical anomalies and behavioral escalations.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-8 rounded-[32px] bg-[#FF4D4D]/5 border border-[#FF4D4D]/20 flex items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-[#FF4D4D]/10 flex items-center justify-center">
            <AlertOctagon className="w-8 h-8 text-[#FF4D4D]" />
          </div>
          <div>
            <div className="text-3xl font-black text-white">3</div>
            <div className="text-sm text-[#FF4D4D] font-bold uppercase tracking-widest mt-1">Critical Anomalies</div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {threatLogs.map((log, idx) => (
          <motion.div 
            key={log.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`p-6 rounded-[24px] backdrop-blur-xl border flex items-start gap-4 ${
              log.severity === 'high' ? 'bg-[#FF4D4D]/10 border-[#FF4D4D]/30' : 'bg-white/[0.02] border-white/[0.05]'
            }`}
          >
            <div className="mt-1">
              {log.severity === 'high' ? <ShieldAlert className="w-6 h-6 text-[#FF4D4D]" /> : <Terminal className="w-6 h-6 text-[#A1A1AA]" />}
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className={`text-sm font-bold uppercase tracking-widest ${log.severity === 'high' ? 'text-[#FF4D4D]' : 'text-[#D7FF3F]'}`}>
                  {log.severity === 'high' ? 'High Risk' : 'Verified'}
                </span>
                <span className="text-xs font-mono text-neutral-500">{new Date(log.timestamp).toLocaleString()}</span>
              </div>
              <p className="text-white text-lg">{log.message}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
