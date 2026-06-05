import { AuroraBackground } from "@/components/ui/aurora-background"

export default function InternConnect() {
  return (
    <section id="intern-connect" className="relative z-10 bg-gradient-to-br from-[#fdfaf6] via-[#eff6ff] to-[#e0f2fe]">
      <AuroraBackground className="py-24 w-full bg-transparent">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="glass-panel-light p-12 rounded-3xl text-center fade-up">
          <h2 className="font-outfit text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Intern <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-pink-500">Connect</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-[600px] mx-auto leading-relaxed">
            A dedicated platform to bridge the gap between emerging talent and real-world opportunities.
          </p>
          <p className="text-gray-500 italic">
            More details coming soon...
          </p>
        </div>
      </div>
      </AuroraBackground>
    </section>
  )
}
