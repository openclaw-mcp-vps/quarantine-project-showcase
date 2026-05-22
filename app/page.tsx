export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6">
          Built during lockdown? Show it off.
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Showcase Your{' '}
          <span className="text-[#58a6ff]">Quarantine Projects</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          The platform built for developers, makers, and creatives to share what they created during lockdown — and discover the incredible things others built.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Get Started — $5/mo
          </a>
          <a
            href="#faq"
            className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">2,400+</div>
            <div className="text-sm text-[#8b949e]">Projects Shared</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">18k+</div>
            <div className="text-sm text-[#8b949e]">Makers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">60+</div>
            <div className="text-sm text-[#8b949e]">Categories</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center relative">
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-3 py-1 rounded-full">
            MOST POPULAR
          </span>
          <h3 className="text-xl font-bold text-white mb-2">Pro Member</h3>
          <div className="text-5xl font-bold text-white mb-1">
            $5<span className="text-xl text-[#8b949e] font-normal">/mo</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need to showcase your work</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited project submissions',
              'Featured placement in discovery feed',
              'Custom project tags & categories',
              'Analytics dashboard',
              'Community voting & feedback',
              'Priority support',
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Start Showcasing
          </a>
          <p className="text-xs text-[#8b949e] mt-4">Cancel anytime. No hidden fees.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What counts as a quarantine project?</h3>
            <p className="text-[#8b949e] text-sm">
              Any project you started or significantly worked on during a lockdown or quarantine period — apps, games, tools, art, writing, hardware, or anything else you created.
            </p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Who is this platform for?</h3>
            <p className="text-[#8b949e] text-sm">
              Developers, designers, makers, and creative professionals who want to share their lockdown-era work and connect with others who built things during that unique period.
            </p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription?</h3>
            <p className="text-[#8b949e] text-sm">
              Yes, you can cancel anytime from your account settings. Your projects remain visible until the end of your billing period.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-sm text-[#8b949e]">
        <p>© {new Date().getFullYear()} Quarantine Project Showcase. All rights reserved.</p>
      </footer>
    </main>
  )
}
