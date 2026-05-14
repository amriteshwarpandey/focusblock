import Link from "next/link"

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#FAF8F3] font-sans">
      <Nav />
      <Hero />
      <Problem />
      <Features />
      <Testimonials />
      <Pricing />
      <CTABanner />
      <Footer />
    </main>
  )
}

function Nav() {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-5 border-b border-[#E5DFD3] bg-[#FAF8F3]/90 backdrop-blur-md">
      <span className="font-serif text-xl">Focus<span className="text-[#C97B2A]">Block</span></span>
      <div className="flex items-center gap-8">
        <Link href="#features" className="text-sm text-[#6B6560] hover:text-[#1A1714] transition-colors">Features</Link>
        <Link href="#pricing" className="text-sm text-[#6B6560] hover:text-[#1A1714] transition-colors">Pricing</Link>
        <Link href="/sign-up" className="bg-[#1A1714] text-[#FAF8F3] px-5 py-2 rounded-lg text-sm font-medium hover:opacity-85 transition-opacity">
          Get started free
        </Link>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section className="max-w-4xl mx-auto px-8 pt-24 pb-16 text-center">
      <div className="inline-flex items-center gap-2 bg-[#FDF3DC] border border-[#F2C87A] text-[#C97B2A] text-xs font-mono px-4 py-1.5 rounded-full mb-8">
        <span className="w-1.5 h-1.5 rounded-full bg-[#C97B2A] animate-pulse" />
        Built for students who mean it
      </div>
      <h1 className="font-serif text-6xl leading-tight tracking-tight mb-6">
        Stop drifting.<br />Start doing. <em className="text-[#C97B2A]">Actually.</em>
      </h1>
      <p className="text-lg text-[#6B6560] max-w-xl mx-auto mb-10 font-light leading-relaxed">
        FocusBlock gives you a smart Pomodoro timer, an AI-built daily study plan, and honest analytics — so every session counts.
      </p>
      <div className="flex items-center justify-center gap-4">
        <Link href="/sign-up" className="bg-[#1A1714] text-[#FAF8F3] px-8 py-3.5 rounded-xl font-medium hover:-translate-y-0.5 transition-transform shadow-[0_4px_0_rgba(26,23,20,0.35)]">
          Start focusing free →
        </Link>
        <Link href="#features" className="text-sm text-[#6B6560] hover:text-[#1A1714] transition-colors">
          See how it works ↓
        </Link>
      </div>
    </section>
  )
}

function Problem() {
  const pains = [
    { icon: "📱", title: "Constant distraction", desc: "The average student loses 23 minutes every time they check their phone. It adds up fast." },
    { icon: "🤷", title: "No structure", desc: "Knowing what to study is easy. In what order, for how long, with what breaks — that's the hard part." },
    { icon: "🕳️", title: "No proof you worked", desc: "Hours feel wasted when you can't see what you've done. Progress invisible = motivation zero." },
  ]
  return (
    <section className="bg-[#1A1714] text-[#FAF8F3] py-20 px-8 text-center">
      <h2 className="font-serif text-4xl tracking-tight mb-4">The problem with studying</h2>
      <p className="text-[#9B968F] max-w-md mx-auto mb-12 font-light">
        You sit down with good intentions and hours later you've done nothing. Sound familiar?
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
        {pains.map((p) => (
          <div key={p.title} className="bg-[#26221F] border border-[#3A342F] rounded-2xl p-6 text-left">
            <div className="text-2xl mb-3">{p.icon}</div>
            <h3 className="font-medium mb-2">{p.title}</h3>
            <p className="text-sm text-[#9B968F] font-light leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Features() {
  const features = [
    { icon: "⏱", title: "Smart Pomodoro Timer", desc: "Customizable intervals, auto-transitions, a satisfying chime, and a session log that builds over time.", pro: false },
    { icon: "🤖", title: "AI Daily Planner", desc: "Type your tasks and hours available. AI breaks your day into Pomodoro blocks — ready to start in one click.", pro: true },
    { icon: "📊", title: "Focus Analytics", desc: "Total focus hours, daily streaks, and a study heatmap. Proof you showed up — and fuel to keep going.", pro: false },
  ]
  return (
    <section id="features" className="max-w-5xl mx-auto px-8 py-20">
      <p className="font-mono text-xs text-[#C97B2A] tracking-widest uppercase mb-2">What you get</p>
      <h2 className="font-serif text-4xl tracking-tight mb-12 max-w-md">Three tools that change how you study</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {features.map((f) => (
          <div key={f.title} className="bg-white border border-[#E5DFD3] rounded-2xl p-7 relative hover:-translate-y-1 transition-transform">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#C97B2A] rounded-t-2xl" />
            {f.pro && (
              <span className="absolute top-4 right-4 bg-[#FDF3DC] text-[#C97B2A] font-mono text-xs px-2 py-0.5 rounded-full">Pro</span>
            )}
            <div className="w-11 h-11 bg-[#FDF3DC] rounded-xl flex items-center justify-center text-xl mb-4">{f.icon}</div>
            <h3 className="font-semibold mb-2">{f.title}</h3>
            <p className="text-sm text-[#6B6560] font-light leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Testimonials() {
  const testimonials = [
    { quote: "I went from 2 productive hours a day to 5. The AI planner is the part I didn't know I needed.", name: "Riya M.", role: "Medical student, Mumbai", color: "#C97B2A" },
    { quote: "Seeing my streak hit 14 days made me actually not want to break it. Surprisingly motivating.", name: "Aryan K.", role: "Engineering, IIT Delhi", color: "#185FA5" },
    { quote: "The design is clean, it doesn't nag me, and it just works. That's all I wanted.", name: "Priya S.", role: "CA prep, Bangalore", color: "#0F6E56" },
  ]
  return (
    <section className="bg-[#FDF3DC] py-20 px-8">
      <h2 className="font-serif text-3xl text-center tracking-tight mb-12">Students who actually use it</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
        {testimonials.map((t) => (
          <div key={t.name} className="bg-white border border-[#E5DFD3] rounded-2xl p-6">
            <div className="text-[#C97B2A] mb-3">★★★★★</div>
            <blockquote className="font-serif italic text-sm leading-relaxed mb-4">"{t.quote}"</blockquote>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: t.color }}>
                {t.name[0]}
              </div>
              <div>
                <div className="text-sm font-medium">{t.name}</div>
                <div className="text-xs text-[#6B6560]">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="pricing" className="max-w-3xl mx-auto px-8 py-20 text-center">
      <h2 className="font-serif text-4xl tracking-tight mb-2">Simple, honest pricing</h2>
      <p className="text-[#6B6560] mb-12 font-light">Start free. Upgrade when you're ready for the AI planner.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="border border-[#E5DFD3] rounded-2xl p-8 text-left bg-white">
          <p className="font-mono text-xs tracking-widest text-[#6B6560] mb-1">FREE</p>
          <p className="font-serif text-5xl mb-1">₹0</p>
          <p className="text-sm text-[#6B6560] font-light mb-6">forever</p>
          <ul className="space-y-3 mb-8 text-sm font-light">
            {["5 focus sessions per day","Basic analytics & streak","Custom timer intervals","7-day session history"].map(f => (
              <li key={f} className="flex items-center gap-2"><span className="text-[#C97B2A] font-bold">✓</span>{f}</li>
            ))}
          </ul>
          <Link href="/sign-up" className="block text-center py-3 rounded-xl border-2 border-[#E5DFD3] text-sm font-medium hover:bg-[#FDF3DC] transition-colors">
            Get started
          </Link>
        </div>
        <div className="border-2 border-[#C97B2A] rounded-2xl p-8 text-left bg-[#1A1714] text-[#FAF8F3] relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#C97B2A] text-white text-xs font-mono px-4 py-1 rounded-full">Most popular</div>
          <p className="font-mono text-xs tracking-widest text-[#9B968F] mb-1">PRO</p>
          <p className="font-serif text-5xl mb-1">₹499</p>
          <p className="text-sm text-[#9B968F] font-light mb-6">per month</p>
          <ul className="space-y-3 mb-8 text-sm font-light">
            {["Unlimited focus sessions","AI daily study planner","Full analytics + heatmap","Lifetime session history","Priority support"].map(f => (
              <li key={f} className="flex items-center gap-2 text-[#C8C2BC]"><span className="text-[#C97B2A] font-bold">✓</span>{f}</li>
            ))}
          </ul>
          <Link href="/sign-up" className="block text-center py-3 rounded-xl bg-[#C97B2A] text-white text-sm font-medium hover:opacity-90 transition-opacity">
            Upgrade to Pro
          </Link>
        </div>
      </div>
    </section>
  )
}

function CTABanner() {
  return (
    <section className="bg-[#1A1714] text-[#FAF8F3] text-center py-20 px-8">
      <h2 className="font-serif text-5xl tracking-tight mb-4">
        Your next session<br />starts <em className="text-[#F2C87A]">right now.</em>
      </h2>
      <p className="text-[#9B968F] font-light mb-10 max-w-sm mx-auto">
        Join students who stopped planning to study and started actually doing it.
      </p>
      <Link href="/sign-up" className="inline-block bg-[#FAF8F3] text-[#1A1714] px-8 py-3.5 rounded-xl font-medium hover:opacity-90 transition-opacity">
        Create your free account →
      </Link>
      <p className="text-[#9B968F] font-mono text-xs mt-4 tracking-wide">No credit card · Takes 30 seconds</p>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-[#E5DFD3] px-8 py-6 flex items-center justify-between flex-wrap gap-4">
      <span className="font-serif">Focus<span className="text-[#C97B2A]">Block</span></span>
      <div className="flex gap-6 text-sm text-[#6B6560]">
        <Link href="/privacy" className="hover:text-[#1A1714] transition-colors">Privacy</Link>
        <Link href="/terms" className="hover:text-[#1A1714] transition-colors">Terms</Link>
        <Link href="/support" className="hover:text-[#1A1714] transition-colors">Support</Link>
      </div>
      <p className="text-xs text-[#6B6560]">© 2025 FocusBlock</p>
    </footer>
  )
}