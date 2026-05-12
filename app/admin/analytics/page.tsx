'use client'

import { motion } from 'framer-motion'
import { LineChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Activity } from 'lucide-react'
import { useEffect, useState } from 'react'

const data = Array.from({ length: 30 }).map((_, i) => ({
  day: i,
  trustAverages: 80 + Math.random() * 20,
  incidents: Math.floor(Math.random() * 5)
}))

export default function Analytics() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null;
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-black tracking-tight text-white">Security Analytics</h1>
        <p className="text-[#A1A1AA] text-lg font-light">Historical trust data and incident frequencies.</p>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-8 rounded-[32px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] h-[500px] flex flex-col"
      >
        <div className="flex items-center gap-3 mb-8">
          <Activity className="w-6 h-6 text-[#D7FF3F]" />
          <h2 className="text-xl font-bold text-white">Global Trust Average (30 Days)</h2>
        </div>
        
        <div className="flex-1 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis dataKey="day" stroke="#333" />
              <YAxis domain={[0, 100]} stroke="#333" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#050505', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                itemStyle={{ color: '#D7FF3F', fontWeight: 'bold' }}
              />
              <Line 
                type="monotone" 
                dataKey="trustAverages" 
                stroke="#D7FF3F" 
                strokeWidth={3}
                dot={{ fill: '#D7FF3F', strokeWidth: 0, r: 4 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </motion.div>
    </div>
  )
}
