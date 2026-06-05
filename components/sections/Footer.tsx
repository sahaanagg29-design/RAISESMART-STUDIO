/* eslint-disable @next/next/no-img-element */
export default function Footer() {
  return (
    <footer className="bg-[#050508] pt-20 pb-10 border-t border-white/10 relative z-10">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <a href="#home" className="inline-block mb-6">
              <img src="/logo.png" alt="Raise Smart Studio" className="h-16 md:h-20 w-auto" />
            </a>
            <p className="text-[#a0aab2] text-sm max-w-xs leading-relaxed">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-pink-500 font-bold text-base">Find It, Own It.</span><br/>Turning strategy into measurable results.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-white mb-6">Services</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-sm text-[#a0aab2] hover:text-accent-primary transition-colors">Startup Strategy</a></li>
              <li><a href="#services" className="text-sm text-[#a0aab2] hover:text-accent-primary transition-colors">Market Analysis</a></li>
              <li><a href="#services" className="text-sm text-[#a0aab2] hover:text-accent-primary transition-colors">Brand Growth</a></li>
              <li><a href="#services" className="text-sm text-[#a0aab2] hover:text-accent-primary transition-colors">AI Workflows</a></li>
              <li><a href="#services" className="text-sm text-[#a0aab2] hover:text-accent-primary transition-colors">Recruitment</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Studio</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="text-sm text-[#a0aab2] hover:text-accent-primary transition-colors">About Us</a></li>
              <li><a href="#career" className="text-sm text-[#a0aab2] hover:text-accent-primary transition-colors">Careers</a></li>
              <li><a href="#pricing" className="text-sm text-[#a0aab2] hover:text-accent-primary transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6">Resources & Socials</h4>
            <ul className="space-y-3 mb-8">
              <li><a href="#resources" className="text-sm text-[#a0aab2] hover:text-accent-primary transition-colors">Case Studies</a></li>
              <li><a href="#resources" className="text-sm text-[#a0aab2] hover:text-accent-primary transition-colors">Blog</a></li>
              <li><a href="#resources" className="text-sm text-[#a0aab2] hover:text-accent-primary transition-colors">Podcast</a></li>
              <li><a href="#resources" className="text-sm text-[#a0aab2] hover:text-accent-primary transition-colors">Events</a></li>
            </ul>
            <div className="flex flex-wrap gap-3">
              <a href="#" className="px-4 py-2 bg-white/5 rounded-full text-xs text-[#a0aab2] hover:bg-accent-primary hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="px-4 py-2 bg-white/5 rounded-full text-xs text-[#a0aab2] hover:bg-accent-primary hover:text-white transition-colors">Instagram</a>
              <a href="#" className="px-4 py-2 bg-white/5 rounded-full text-xs text-[#a0aab2] hover:bg-accent-primary hover:text-white transition-colors">X</a>
              <a href="#" className="px-4 py-2 bg-white/5 rounded-full text-xs text-[#a0aab2] hover:bg-accent-primary hover:text-white transition-colors">YouTube</a>
            </div>
          </div>
        </div>
        
        <div className="text-center pt-8 border-t border-white/10 text-[#a0aab2] text-xs">
          &copy; 2026 Raise Smart Studio. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
