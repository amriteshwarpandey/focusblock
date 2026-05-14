import { SignIn } from "@clerk/nextjs"

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F3] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl text-[#1A1714] mb-2">
            Welcome back to Focus<span className="text-[#C97B2A]">Block</span>
          </h1>
          <p className="text-[#6B6560] font-light text-sm">
            Sign in to continue your streak.
          </p>
        </div>
        <SignIn
          appearance={{
            elements: {
              rootBox: "w-full",
              card: "shadow-none border border-[#E5DFD3] rounded-2xl bg-white",
              headerTitle: "hidden",
              headerSubtitle: "hidden",
              socialButtonsBlockButton: "border border-[#E5DFD3] hover:bg-[#FDF3DC] transition-colors",
              formButtonPrimary: "bg-[#1A1714] hover:bg-[#333] text-[#FAF8F3]",
              footerActionLink: "text-[#C97B2A] hover:text-[#A0601A]",
            },
          }}
        />
      </div>
    </div>
  )
}