"use client"

import { useState, FormEvent } from "react"

export default function Apply() {
  const [isSending, setIsSending] = useState(false)
  const [isSent, setIsSent] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setIsSending(true)
    setTimeout(() => {
      setIsSending(false)
      setIsSent(true)
      setTimeout(() => setIsSent(false), 3000)
    }, 1500)
  }

  return (
    <section id="apply" className="py-24">
      <div className="max-w-[1200px] mx-auto px-8">
        <div className="glass-panel p-8 md:p-12 rounded-3xl fade-up grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-outfit text-4xl font-bold mb-4">
              Get <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-pink-500">Started</span>
            </h2>
            <p className="text-[#a0aab2] mb-8 leading-relaxed text-lg">
              Ready to find smart opportunities and own your growth? Reach out to us.
            </p>
            <div className="space-y-4">
              <p className="text-sm">
                <strong className="text-white">Email:</strong> <a href="mailto:hello@raisesmartstudio.com" className="text-[#a0aab2] hover:text-accent-primary transition-colors">hello@raisesmartstudio.com</a>
              </p>
              <p className="text-sm">
                <strong className="text-white">WhatsApp:</strong> <a href="tel:+919999999999" className="text-[#a0aab2] hover:text-accent-primary transition-colors">+91 99999 99999</a>
              </p>
              <p className="text-sm">
                <strong className="text-white">Location:</strong> <span className="text-[#a0aab2]">India · Remote-first Studio</span>
              </p>
              <p className="text-sm">
                <strong className="text-white">Response Time:</strong> <span className="text-[#a0aab2]">Within 24 hours</span>
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="firstName" className="text-sm font-medium text-white block">First Name</label>
                <input type="text" id="firstName" required className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-primary focus:bg-white/10 transition-all" />
              </div>
              <div className="space-y-2">
                <label htmlFor="lastName" className="text-sm font-medium text-white block">Last Name</label>
                <input type="text" id="lastName" required className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-primary focus:bg-white/10 transition-all" />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-medium text-white block">Email Address</label>
              <input type="email" id="email" required className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-primary focus:bg-white/10 transition-all" />
            </div>
            <div className="space-y-2">
              <label htmlFor="company" className="text-sm font-medium text-white block">Company/Brand</label>
              <input type="text" id="company" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-primary focus:bg-white/10 transition-all" />
            </div>
            <div className="space-y-2">
              <label htmlFor="service" className="text-sm font-medium text-white block">Service Interest</label>
              <select id="service" required defaultValue="" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-[#a0aab2] focus:outline-none focus:border-accent-primary focus:bg-white/10 transition-all appearance-none">
                <option value="" disabled>Select a service</option>
                <option value="startup">Startup Strategy</option>
                <option value="market">Market Analysis</option>
                <option value="brand">Brand Growth</option>
                <option value="ai">AI Workflows</option>
                <option value="recruitment">Recruitment</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-white block">Message</label>
              <textarea id="message" rows={4} required className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-primary focus:bg-white/10 transition-all resize-none"></textarea>
            </div>
            <button 
              type="submit" 
              disabled={isSending || isSent}
              className={`w-full py-4 rounded-xl font-outfit font-semibold text-lg transition-all ${
                isSent 
                  ? 'bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 cursor-default backdrop-blur-md' 
                  : 'glass-button text-white'
              }`}
            >
              {isSending ? "Sending..." : isSent ? "Message Sent!" : "Get Started"}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
