import { getOrCreateUser } from "@/lib/get-or-create-user"

export default async function DashboardPage() {
  const user = await getOrCreateUser()

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 text-center">
      <h1 className="font-serif text-4xl text-[#1A1714] mb-3">
        Ready to focus, {user?.email?.split("@")[0]}?
      </h1>
      <p className="text-[#6B6560] font-light mb-10">
        Your dashboard is being built. Timer is next.
      </p>
      <div className="inline-flex items-center gap-2 bg-[#FDF3DC] border border-[#F2C87A] text-[#C97B2A] text-sm font-mono px-6 py-3 rounded-full">
        ✓ Auth + DB working
      </div>
    </div>
  )
}