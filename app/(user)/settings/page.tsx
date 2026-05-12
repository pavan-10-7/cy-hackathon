'use client'

import { motion } from 'framer-motion'
import { ShieldAlert, Key, Bell, Smartphone } from 'lucide-react'
import { useState } from 'react'

const SETTINGS = [
  {
    category: 'Authentication',
    icon: Smartphone,
    items: [
      { title: 'Multi-Factor Authentication', description: 'Require an extra security step when logging in.', enabled: true },
      { title: 'Biometric Login', description: 'Use Touch ID or Face ID on supported devices.', enabled: true },
    ]
  },
  {
    category: 'Session Controls',
    icon: ShieldAlert,
    items: [
      { title: 'Strict Behavioral Enforcement', description: 'Instantly lock session upon trust degradation.', enabled: false },
      { title: 'Idle Timeout', description: 'Automatically log out after 15 minutes of inactivity.', enabled: true },
    ]
  },
  {
    category: 'Developer Settings',
    icon: Key,
    items: [
      { title: 'API Access', description: 'Allow generation of personal access tokens.', enabled: false },
    ]
  }
]

export default function Settings() {
  const [toggles, setToggles] = useState<Record<string, boolean>>(
    SETTINGS.flatMap(s => s.items).reduce((acc, item) => ({ ...acc, [item.title]: item.enabled }), {})
  )

  const handleToggle = (title: string) => {
    setToggles(prev => ({ ...prev, [title]: !prev[title] }))
  }

  return (
    <div className="space-y-12 max-w-4xl">
      <div className="space-y-2">
        <h1 className="text-4xl font-black tracking-tight text-white">Security Settings</h1>
        <p className="text-[#A1A1AA] text-lg font-light">Configure your account preferences and adaptive verification thresholds.</p>
      </div>

      <div className="space-y-8">
        {SETTINGS.map((section, sIdx) => (
          <motion.div 
            key={section.category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: sIdx * 0.1 }}
            className="rounded-[32px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] overflow-hidden"
          >
            <div className="p-6 border-b border-white/[0.05] flex items-center gap-3">
              <section.icon className="w-5 h-5 text-[#D7FF3F]" />
              <h2 className="text-xl font-bold text-white tracking-tight">{section.category}</h2>
            </div>
            
            <div className="divide-y divide-white/[0.05]">
              {section.items.map((item) => (
                <div key={item.title} className="p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                  <div>
                    <h3 className="text-white font-medium mb-1">{item.title}</h3>
                    <p className="text-[#A1A1AA] text-sm">{item.description}</p>
                  </div>
                  
                  <button 
                    onClick={() => handleToggle(item.title)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ${toggles[item.title] ? 'bg-[#D7FF3F]' : 'bg-white/10'}`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${toggles[item.title] ? 'translate-x-6 bg-black' : 'translate-x-1'}`} />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
