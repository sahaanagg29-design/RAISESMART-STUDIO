import { IconTarget, IconTrendingUp, IconHeartHandshake, IconBolt } from "@tabler/icons-react"
import { DottedSurface } from "@/components/ui/dotted-surface"

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <DottedSurface />
      <div className="max-w-[1200px] mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div className="fade-left">
          <h2 className="font-outfit text-5xl md:text-6xl font-bold mb-8 leading-tight text-white">
            Consulting built for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-pink-500">real outcomes</span>
          </h2>
          <p className="text-xl text-white mb-6 leading-relaxed">
            Services span startup strategy, market analysis, brand growth, digital visibility, product support, media, AI workflows, personal branding, influencer marketing, real estate support, and recruitment — all under one studio.
          </p>
          <p className="text-lg text-[#a0aab2] mb-10 leading-relaxed">
            We collaborate through customized, flexible, practical, growth-focused service models designed to fit your unique stage and ambition.
          </p>
          <div className="flex flex-wrap gap-4">
            {["Customized", "Flexible", "Practical", "Growth-Focused"].map((badge, i) => (
              <span key={i} className="px-5 py-2 rounded-full bg-[#2a1638] border border-[#4a235a] text-[#0ea5e9] font-semibold text-sm">
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* Right Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 fade-right delay-1">
          <div className="glass-panel p-8 rounded-2xl bg-[#121629]/40 border border-white/5 hover:border-white/10 transition-all">
            <IconTarget className="text-white mb-6" size={28} stroke={1.5} />
            <h3 className="font-outfit text-xl font-bold text-white mb-3">Business-First</h3>
            <p className="text-[#a0aab2] text-sm leading-relaxed">
              Every decision anchored in your business goals, not generic playbooks.
            </p>
          </div>
          
          <div className="glass-panel p-8 rounded-2xl bg-[#121629]/40 border border-white/5 hover:border-white/10 transition-all">
            <IconTrendingUp className="text-white mb-6" size={28} stroke={1.5} />
            <h3 className="font-outfit text-xl font-bold text-white mb-3">Measurable Value</h3>
            <p className="text-[#a0aab2] text-sm leading-relaxed">
              KPIs, outcomes, and milestones — not just activity and effort.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-2xl bg-[#121629]/40 border border-white/5 hover:border-white/10 transition-all">
            <IconHeartHandshake className="text-white mb-6" size={28} stroke={1.5} />
            <h3 className="font-outfit text-xl font-bold text-white mb-3">Partnership Mindset</h3>
            <p className="text-[#a0aab2] text-sm leading-relaxed">
              We grow when you grow. Long-term thinking, every engagement.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-2xl bg-[#121629]/40 border border-white/5 hover:border-white/10 transition-all">
            <IconBolt className="text-white mb-6" size={28} stroke={1.5} />
            <h3 className="font-outfit text-xl font-bold text-white mb-3">Goal-Tailored</h3>
            <p className="text-[#a0aab2] text-sm leading-relaxed">
              No two clients are the same. Your plan is built from scratch for you.
            </p>
          </div>
        </div>

        </div>
      </div>
    </section>
  )
}
