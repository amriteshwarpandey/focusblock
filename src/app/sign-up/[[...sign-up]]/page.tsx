import { SignUp } from "@clerk/nextjs"

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F3] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl text-[#1A1714] mb-2">
            Join Focus<span className="text-[#C97B2A]">Block</span>
          </h1>
          <p className="text-[#6B6560] font-light text-sm">
            Create your free account. No credit card needed.
          </p>
        </div>
        <SignUp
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