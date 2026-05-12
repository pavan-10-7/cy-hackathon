'use client'

import { motion } from 'framer-motion'
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts'
import CountUp from 'react-countup'
import { TrendingUp, Users, Globe, Database, Zap } from 'lucide-react'
import { useEffect, useState } from 'react'

const trafficData = Array.from({ length: 30 }).map((_, i) => ({
  day: i,
  visitors: 5000 + Math.random() * 5000 + (i * 200),
  bandwidth: 100 + Math.random() * 50 + (i * 2),
}))

const distributionData = [
  { name: 'North America', value: 45 },
  { name: 'Europe', value: 30 },
  { name: 'Asia Pacific', value: 15 },
  { name: 'Other', value: 10 },
]

const COLORS = ['#D7FF3F', '#A1A1AA', '#FFFFFF', '#333333']

export default function Analytics() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null;

  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-black tracking-tight text-white mb-4"
        >
          Analytics Intelligence
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-[#A1A1AA] text-lg font-light max-w-2xl"
        >
          Deep dive into your organization's traffic, performance, and global distribution metrics in real-time.
        </motion.p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Visitors', value: 245000, suffix: '', icon: Users },
          { label: 'Bandwidth Usage', value: 4.2, suffix: 'TB', icon: Database },
          { label: 'Avg. Latency', value: 45, suffix: 'ms', icon: Zap },
        ].map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 + 0.2 }}
            className="group relative p-8 rounded-[32px] bg-white/[0.02] hover:bg-white/[0.04] backdrop-blur-xl border border-white/[0.05] transition-all duration-500 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative z-10 flex justify-between items-start mb-6">
              <span className="text-[#A1A1AA] font-medium">{stat.label}</span>
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center border border-white/[0.05] group-hover:bg-[#D7FF3F]/10 group-hover:border-[#D7FF3F]/20 transition-all">
                <stat.icon className="w-5 h-5 text-white group-hover:text-[#D7FF3F] transition-colors" />
              </div>
            </div>
            <div className="relative z-10 flex items-baseline gap-1">
              <span className="text-5xl font-black tracking-tighter text-white">
                <CountUp end={stat.value} duration={2.5} separator="," decimals={stat.value % 1 !== 0 ? 1 : 0} />
              </span>
              <span className="text-xl text-neutral-500 ml-1">{stat.suffix}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Traffic Overview */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="xl:col-span-2 p-8 rounded-[32px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05]"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#D7FF3F]" />
              Traffic Volume (30 Days)
            </h3>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D7FF3F" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#D7FF3F" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" hide />
                <YAxis hide domain={['dataMin - 1000', 'dataMax + 1000']} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#050505', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}
                  itemStyle={{ color: '#D7FF3F' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="visitors" 
                  stroke="#D7FF3F" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorVisitors)" 
                  isAnimationActive={true}
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Global Distribution */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="p-8 rounded-[32px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] flex flex-col"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Globe className="w-5 h-5 text-[#A1A1AA]" />
              Global Distribution
            </h3>
          </div>
          
          <div className="flex-1 flex flex-col items-center justify-center relative">
            <div className="h-[250px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={distributionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                    isAnimationActive={true}
                  >
                    {distributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#050505', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Center Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-black text-white">4</span>
                <span className="text-xs text-neutral-500 uppercase tracking-widest font-medium">Regions</span>
              </div>
            </div>
            
            <div className="w-full space-y-3 mt-6">
              {distributionData.map((item, idx) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx] }} />
                    <span className="text-[#A1A1AA] text-sm">{item.name}</span>
                  </div>
                  <span className="text-white font-semibold">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

    </div>
  )
}
