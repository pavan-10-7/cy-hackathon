import { FloatingNavbar } from '@/components/ui/floating-navbar'
import { UserSidebar } from '@/components/ui/user-sidebar'

export default function UserLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-screen">
      <FloatingNavbar />
      <UserSidebar />
      
      {/* Main content wrapper with padding for sidebar and navbar */}
      <main className="pt-32 pb-12 px-6 lg:pl-80 lg:pr-12 max-w-[1600px] mx-auto min-h-screen">
        {children}
      </main>
    </div>
  )
}
