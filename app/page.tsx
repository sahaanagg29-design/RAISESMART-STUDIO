import Header from "@/components/sections/Header"
import About from "@/components/sections/About"
import Services from "@/components/sections/Services"
import Resources from "@/components/sections/Resources"
import Pricing from "@/components/sections/Pricing"
import Career from "@/components/sections/Career"
import InternConnect from "@/components/sections/InternConnect"
import Apply from "@/components/sections/Apply"
import Footer from "@/components/sections/Footer"
import ScrollObserver from "@/components/ScrollObserver"

const SectionDivider = () => (
  <div className="w-full max-w-[1000px] mx-auto px-8 py-8 opacity-70 fade-up">
    <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-fuchsia-500/50 to-transparent"></div>
  </div>
)

export default function Page() {
  return (
    <div className="relative min-h-screen bg-[#0a0a0f] text-[#f8f9fa] selection:bg-accent-primary selection:text-white font-inter overflow-x-hidden">
      <ScrollObserver />
      
      {/* Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] rounded-full blur-[80px] opacity-40 radial-gradient-secondary orb-1" 
             style={{ background: 'radial-gradient(circle, var(--color-accent-secondary), transparent 70%)' }}></div>
        <div className="absolute -bottom-[20%] -right-[10%] w-[60vw] h-[60vw] rounded-full blur-[80px] opacity-40 radial-gradient-primary orb-2"
             style={{ background: 'radial-gradient(circle, var(--color-accent-primary), transparent 70%)' }}></div>
      </div>

      <div className="relative z-10">
        <Header />
        <main>
          <About />
          <SectionDivider />
          <Services />
          <SectionDivider />
          <Resources />
          <SectionDivider />
          <Pricing />
          <SectionDivider />
          <Career />
          <SectionDivider />
          <InternConnect />
          <SectionDivider />
          <Apply />
        </main>
        <Footer />
      </div>
    </div>
  )
}
