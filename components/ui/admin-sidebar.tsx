'use client'

import { Activity, ShieldAlert, BarChart3, FileText, Server } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTrustStore } from '@/lib/trust-store'

const ADMIN_NAV_ITEMS = [
  { name: 'Command Center', href: '/admin', icon: Server },
  { name: 'Live Sessions', href: '/admin/live-session', icon: Activity },
  { name: 'Active Threats', href: '/admin/threats', icon: ShieldAlert },
  { name: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
  { name: 'Reports', href: '/admin/reports', icon: FileText },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const { sessionPhase, trustScore } = useTrustStore()

  // Match glowing accent based on global state
  const getAccentColor = () => {
    switch (sessionPhase) {
      case 'trusted': return 'bg-[#D7FF3F]'
      case 'monitoring': return 'bg-[#A1A1AA]'
      case 'suspicious': return 'bg-[#FFA500]'
      case 'critical': return 'bg-[#FF4D4D]'
      default: return 'bg-[#D7FF3F]'
    }
  }

  const getTextColor = () => {
    switch (sessionPhase) {
      case 'trusted': return 'text-[#D7FF3F]'
      case 'monitoring': return 'text-[#A1A1AA]'
      case 'suspicious': return 'text-[#FFA500]'
      case 'critical': return 'text-[#FF4D4D]'
      default: return 'text-[#D7FF3F]'
    }
  }

  return (
    <aside className="fixed left-6 top-32 bottom-6 w-64 z-40 hidden lg:flex flex-col rounded-[32px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] p-6 shadow-[0_0_40px_-10px_rgba(0,0,0,0.5)]">
      <div className="flex-1 space-y-2">
        <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-widest mb-6 px-4">SOC Navigation</h3>
        <nav className="space-y-2">
          {ADMIN_NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link 
                key={item.name} 
                href={item.href}
                className={`relative flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 group ${
                  isActive ? 'bg-white/[0.06] text-white' : 'text-[#A1A1AA] hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                {/* Active Indicator dynamically colored by threat state */}
                {isActive && (
                  <div className={`absolute left-0 w-1 h-6 rounded-r-full shadow-[0_0_10px_currentColor] ${getAccentColor()}`} />
                )}
                
                <item.icon className={`w-5 h-5 transition-colors duration-300 ${isActive ? getTextColor() : 'group-hover:text-white'}`} />
                <span className="font-medium">{item.name}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Trust Status Mini Indicator */}
      <div className="mt-auto p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex flex-col gap-3">
        <span className="text-xs text-neutral-400 font-medium uppercase tracking-widest">Global Status</span>
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full animate-pulse shadow-[0_0_10px_currentColor] ${getAccentColor()}`} />
          <span className={`text-2xl font-black tracking-tight ${getTextColor()}`}>{trustScore}%</span>
        </div>
      </div>
    </aside>
  )
}
