'use client'

import { motion } from 'framer-motion'
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis } from 'recharts'
import CountUp from 'react-countup'
import Link from 'next/link'
import { ArrowRight, Activity, Users, Shield, Zap } from 'lucide-react'
import { useTrustStore } from '@/lib/trust-store'
import { useEffect, useState } from 'react'

const data = Array.from({ length: 20 }).map((_, i) => ({
  time: i,
  value: 4000 + Math.random() * 2000 + (i * 100),
}))

const STATS = [
  { label: 'Monthly Revenue', value: 124500, prefix: '$', icon: Activity },
  { label: 'API Requests', value: 8.4, suffix: 'M', icon: Zap },
  { label: 'Active Team Members', value: 142, icon: Users },
  { label: 'Organization Health', value: 99.9, suffix: '%', icon: Shield },
]

export default function Dashboard() {
  const { sessionPhase } = useTrustStore()
  const isTrusted = sessionPhase === 'trusted'
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null;

  return (
    <div className="space-y-12">
      
      {/* Hero Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <h1 className="text-4xl font-black tracking-tight text-white">Welcome back, Akash</h1>
          <p className="text-[#A1A1AA] text-lg font-light">Here's what's happening with your organization today.</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.05] backdrop-blur-md"
        >
          <div className={`w-2.5 h-2.5 rounded-full animate-pulse ${isTrusted ? 'bg-[#D7FF3F] shadow-[0_0_12px_#D7FF3F]' : 'bg-[#FF4D4D] shadow-[0_0_12px_#FF4D4D]'}`} />
          <span className={`text-sm font-bold tracking-widest uppercase ${isTrusted ? 'text-[#D7FF3F]' : 'text-[#FF4D4D]'}`}>
            {isTrusted ? 'Live Trusted Session' : 'Security Alert'}
          </span>
        </motion.div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group relative p-6 rounded-[32px] bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-xl border border-white/[0.05] transition-all duration-500 hover:-translate-y-1 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10 flex justify-between items-start mb-6">
              <span className="text-[#A1A1AA] font-medium">{stat.label}</span>
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center border border-white/[0.05] group-hover:bg-[#D7FF3F]/10 group-hover:border-[#D7FF3F]/20 transition-all">
                <stat.icon className="w-5 h-5 text-white group-hover:text-[#D7FF3F] transition-colors" />
              </div>
            </div>
            
            <div className="relative z-10 flex items-baseline gap-1">
              {stat.prefix && <span className="text-2xl text-neutral-500">{stat.prefix}</span>}
              <span className="text-4xl font-black tracking-tighter text-white">
                <CountUp end={stat.value} duration={2} separator="," decimals={stat.value % 1 !== 0 ? 1 : 0} />
              </span>
              {stat.suffix && <span className="text-xl text-neutral-500">{stat.suffix}</span>}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Cinematic Analytics Graph */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="xl:col-span-2 p-8 rounded-[32px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white">Revenue Intelligence</h3>
            <div className="px-3 py-1 rounded-full bg-white/[0.05] text-xs text-neutral-400 font-medium">Last 30 Days</div>
          </div>
          
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <XAxis dataKey="time" hide />
                <YAxis hide domain={['dataMin - 1000', 'dataMax + 1000']} />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#D7FF3F" 
                  strokeWidth={3}
                  dot={false}
                  isAnimationActive={true}
                  animationDuration={2000}
                  style={{ filter: 'drop-shadow(0px 4px 12px rgba(215,255,63,0.3))' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Action Panel */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-8 rounded-[32px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] flex flex-col justify-between"
        >
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white">Secure Actions</h3>
            <p className="text-[#A1A1AA] font-light">
              Manage your sensitive organization data with adaptive trust verification.
            </p>
          </div>

          <div className="mt-12">
            <Link href="/export-data">
              <button className="w-full group relative flex items-center justify-between rounded-2xl bg-[#D7FF3F] px-6 py-5 text-black font-semibold hover:scale-[1.02] transition-all duration-500 ease-out hover:shadow-[0_0_40px_rgba(215,255,63,0.3)]">
                <span className="text-lg">Export Sensitive Data</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>
        </motion.div>

      </div>
    </div>
  )
}
