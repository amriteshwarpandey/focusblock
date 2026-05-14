import Link from "next/link"
import { UserButton } from "@clerk/nextjs"
import { currentUser } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await currentUser()
  if (!user) redirect("/sign-in")

  return (
    <div className="min-h-screen bg-[#FAF8F3]">
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 border-b border-[#E5DFD3] bg-[#FAF8F3]/90 backdrop-blur-md">
        <div className="flex items-center gap-8">
          <Link href="/app/dashboard" className="font-serif text-lg">
            Focus<span className="text-[#C97B2A]">Block</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <NavLink href="/app/timer">Timer</NavLink>
            <NavLink href="/app/planner">AI Planner</NavLink>
            <NavLink href="/app/analytics">Analytics</NavLink>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-[#6B6560] hidden md:block">
            Hey, {user.firstName ?? "there"} 👋
          </span>
          <UserButton />
        </div>
      </nav>
      <main>{children}</main>
    </div>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-sm text-[#6B6560] hover:text-[#1A1714] transition-colors font-medium"
    >
      {children}
    </Link>
  )
}