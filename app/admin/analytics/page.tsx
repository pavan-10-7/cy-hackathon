'use client'

import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, Users, Activity } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const mockAnalyticsData = Array.from({ length: 14 }).map((_, i) => ({
  date: new Date(Date.now() - (13 - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  baseline: Math.floor(Math.random() * 200) + 800,
  anomalies: Math.floor(Math.random() * 50) + 10,
}))

export default function AdminAnalytics() {
  return (
    <div className="space-y-6 min-h-[800px]">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">Trust Analytics</h1>
          <p className="text-[#A1A1AA] text-sm">Organizational behavioral posture and verification statistics.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { title: 'Global Trust Average', val: '94%', trend: '+2.1%' },
          { title: 'Adaptive Intercepts', val: '1,204', trend: '+14%' },
          { title: 'False Positive Rate', val: '0.03%', trend: '-0.01%' }
        ].map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="p-8 rounded-[32px] bg-white/[0.02] border border-white/[0.05]">
            <h3 className="text-xs font-semibold tracking-widest text-neutral-500 uppercase mb-4">{stat.title}</h3>
            <div className="flex items-end gap-4">
              <span className="text-5xl font-black text-white">{stat.val}</span>
              <span className="text-[#D7FF3F] font-bold mb-2">{stat.trend}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="h-[400px] rounded-[40px] bg-white/[0.02] border border-white/[0.05] p-8 flex flex-col">
         <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-semibold tracking-widest text-neutral-500 uppercase flex items-center gap-2">
              <Activity className="w-4 h-4" /> 14-Day Behavioral Threat Distribution
            </h2>
          </div>
          <div className="flex-1 w-full min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockAnalyticsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorBaseline" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D7FF3F" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#D7FF3F" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorAnomalies" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FFA500" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#FFA500" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="rgba(255,255,255,0.2)" fontSize={12} tickMargin={10} />
                <YAxis stroke="rgba(255,255,255,0.2)" fontSize={12} />
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(10,10,10,0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '16px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="baseline" stroke="#D7FF3F" strokeWidth={2} fillOpacity={1} fill="url(#colorBaseline)" name="Trusted Sessions" />
                <Area type="monotone" dataKey="anomalies" stroke="#FFA500" strokeWidth={2} fillOpacity={1} fill="url(#colorAnomalies)" name="Anomalies Intercepted" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
      </motion.div>
    </div>
  )
}
