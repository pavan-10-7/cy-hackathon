'use client'

import { LayoutDashboard, Activity, Users, FileText, ShieldCheck, KeyRound } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_ITEMS = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Analytics', href: '/analytics', icon: Activity },
  { name: 'Team', href: '/profile', icon: Users },
  { name: 'Reports', href: '/export-data', icon: FileText },
  { name: 'Security', href: '/settings', icon: ShieldCheck },
  { name: 'Change Password', href: '/change-password', icon: KeyRound },
]

export function UserSidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-6 top-32 bottom-6 w-64 z-40 hidden lg:flex flex-col rounded-[32px] bg-white/[0.02] backdrop-blur-xl border border-white/[0.05] p-6 shadow-[0_0_40px_-10px_rgba(0,0,0,0.5)]">
      <div className="flex-1 space-y-2">
        <h3 className="text-xs font-semibold text-neutral-500 uppercase tracking-widest mb-6 px-4">Menu</h3>
        <nav className="space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link 
                key={item.name} 
                href={item.href}
                className={`relative flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 group ${
                  isActive ? 'bg-white/[0.06] text-white' : 'text-[#A1A1AA] hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                {/* Active Indicator */}
                {isActive && (
                  <div className="absolute left-0 w-1 h-6 bg-[#D7FF3F] rounded-r-full shadow-[0_0_10px_#D7FF3F]" />
                )}
                
                <item.icon className={`w-5 h-5 transition-colors duration-300 ${isActive ? 'text-[#D7FF3F]' : 'group-hover:text-white'}`} />
                <span className="font-medium">{item.name}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      {/* Trust Status Mini Indicator */}
      <div className="mt-auto p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex items-center gap-3">
        <div className="w-2 h-2 rounded-full bg-[#D7FF3F] animate-pulse shadow-[0_0_10px_#D7FF3F]" />
        <div className="flex flex-col">
          <span className="text-xs text-neutral-400 font-medium">Session Status</span>
          <span className="text-sm font-bold text-white tracking-tight">Verified</span>
        </div>
      </div>
    </aside>
  )
}
