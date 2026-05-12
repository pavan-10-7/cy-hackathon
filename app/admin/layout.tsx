import { FloatingNavbar } from '@/components/ui/floating-navbar'
import { AdminSidebar } from '@/components/ui/admin-sidebar'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-screen">
      <FloatingNavbar>
        <div className="px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          SOC Mode
        </div>
      </FloatingNavbar>
      <AdminSidebar />
      
      {/* Main content wrapper with padding for sidebar and navbar */}
      <main className="pt-32 pb-12 px-6 lg:pl-80 lg:pr-12 max-w-[1800px] mx-auto min-h-screen">
        {children}
      </main>
    </div>
  )
}
