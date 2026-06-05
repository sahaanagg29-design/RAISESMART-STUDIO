"use client"

import { AuroraBackground } from "@/components/ui/aurora-background"
import { useMediaQuery } from "@/hooks/use-media-query"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

const plans = [
  {
    title: "For Now",
    subtitle: "For One",
    tag: "Project-Based",
    tagColor: "text-[#3b82f6]",
    features: ["Single service focus", "Defined scope & timeline", "Clear deliverables", "Outcome-first execution"],
    isPopular: false,
  },
  {
    title: "For Long",
    subtitle: "Monthly / Quarterly",
    tag: "Ongoing",
    tagColor: "text-[#0ea5e9]",
    features: ["Multi-studio access", "Strategy sessions", "Ongoing review & iteration", "Priority support"],
    isPopular: true,
  },
  {
    title: "For Life",
    subtitle: "For Life",
    tag: "Strategic Partnership",
    tagColor: "text-[#0ea5e9]",
    features: ["Full studio access", "Custom design", "Long-term roadmap", "Dedicated team"],
    isPopular: false,
  }
]

export default function Pricing() {
  const isDesktop = useMediaQuery("(min-width: 768px)");

  return (
    <section id="pricing" className="relative z-10 bg-gradient-to-br from-[#fdfaf6] via-[#eff6ff] to-[#e0f2fe] overflow-hidden">
      <AuroraBackground className="py-24 w-full bg-transparent">
      <div className="max-w-[1200px] mx-auto px-8 relative z-10">
        <div className="text-center mb-16 fade-up">
          <h2 className="font-outfit text-4xl md:text-5xl font-bold mb-4 text-gray-900">
            Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-pink-500">Plan</span>
          </h2>
          <p className="text-gray-600 text-lg">Three flexible models. One studio fully behind you.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mt-12 [perspective:1000px]">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 1 }}
              whileInView={
                isDesktop
                  ? {
                      y: plan.isPopular ? -20 : 0,
                      opacity: 1,
                    }
                  : {}
              }
              viewport={{ once: true }}
              transition={{
                duration: 1.2,
                type: "spring",
                stiffness: 100,
                damping: 30,
                delay: index * 0.15,
                opacity: { duration: 0.5 },
              }}
              className={cn(
                "glass-panel-light p-8 rounded-3xl flex flex-col relative transition-all",
                plan.isPopular ? "z-10 shadow-xl" : "z-0 mt-8"
              )}
            >
              {plan.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-fuchsia-500 to-pink-500 px-6 py-1.5 rounded-full text-sm font-bold text-white shadow-[0_0_20px_rgba(217,70,239,0.4)]">
                  Suggested
                </div>
              )}
              
              <div className="text-center mb-6 mt-2">
                <h3 className="font-outfit text-3xl font-bold text-gray-900 mb-2">{plan.title}</h3>
                <p className="text-gray-600 text-sm">{plan.subtitle}</p>
              </div>
              
              <div className="w-full bg-white/60 rounded-full py-2 mb-8 text-center shadow-sm">
                <span className={`text-xs font-bold uppercase tracking-widest ${plan.tagColor}`}>{plan.tag}</span>
              </div>
              
              <ul className="flex-grow space-y-4 mb-8">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-900 text-sm">
                    <span className="text-emerald-500 font-bold">✓</span> {f}
                  </li>
                ))}
              </ul>
              
              <a href="#apply" className={cn(
                "w-full py-3 rounded-xl font-semibold text-center transition-all",
                plan.isPopular 
                  ? "text-white bg-gradient-to-r from-fuchsia-500 to-pink-500 hover:shadow-[0_0_20px_rgba(217,70,239,0.4)] hover:-translate-y-0.5" 
                  : "text-white bg-gray-900 hover:bg-gray-800 shadow-md hover:shadow-lg"
              )}>
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
      </AuroraBackground>
    </section>
  )
}
