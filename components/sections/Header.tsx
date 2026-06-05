/* eslint-disable @next/next/no-img-element */
"use client"

import { useEffect, useState } from "react"
import { NavBar } from "@/components/ui/tubelight-navbar"
import { Info, Briefcase, FileText, DollarSign, Users, GraduationCap } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Header() {
  const [currentBg, setCurrentBg] = useState(0)
  const [isApplyActive, setIsApplyActive] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  const heroImages = [
    "/hero/RAT_2679.JPG",
    "/hero/RAT_2703.JPG",
    "/hero/RAT_3322.JPG",
    "/hero/RAT_7909.JPG",
    "/hero/RAT_8270.JPG",
  ]

  // Hero Background Rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % heroImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [heroImages.length])

  // Track if we are in the Apply section & Handle Hide on Scroll Down
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // 1. Hide on scroll down logic
      if (currentScrollY > lastScrollY && currentScrollY > 150) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      setLastScrollY(currentScrollY);

      // 2. Apply section tracking logic
      const applySection = document.getElementById("apply");
      if (applySection) {
        const { top, bottom } = applySection.getBoundingClientRect();
        const activeTriggerPoint = window.innerHeight / 3;
        
        if (top <= activeTriggerPoint && bottom >= activeTriggerPoint) {
          setIsApplyActive(true);
        } else {
          setIsApplyActive(false);
        }
      }
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    setTimeout(handleScroll, 100);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navItems = [
    { name: "About", url: "#about", icon: Info },
    { name: "Services", url: "#services", icon: Briefcase },
    { name: "Resources", url: "#resources", icon: FileText },
    { name: "Pricing", url: "#pricing", icon: DollarSign },
    { name: "Career", url: "#career", icon: Users },
    { name: "Intern Connect", url: "#intern-connect", icon: GraduationCap }
  ]

  const LogoNode = (
    <a href="#home" className="flex items-center gap-2 outline-none">
      <img src="/logo.png" alt="Raise Smart Studio" className="h-10 md:h-12 w-auto drop-shadow-xl hover:scale-105 transition-transform" />
    </a>
  );

  const ActionButtonNode = (
    <a
      href="#apply"
      className={cn(
        "px-5 py-2 rounded-full font-semibold transition-all shadow-sm text-sm border backdrop-blur-lg",
        isApplyActive 
          ? "bg-gradient-to-r from-fuchsia-500 to-pink-500 text-white border-transparent shadow-[0_0_20px_rgba(217,70,239,0.4)]"
          : "bg-white/10 hover:bg-white/20 text-white border-white/10"
      )}
    >
      Get Started
    </a>
  );

  return (
    <>
      {/* Floating Center Navbar with Logo and CTA */}
      <NavBar 
        items={navItems} 
        logo={LogoNode}
        actionButton={ActionButtonNode}
        hideActiveIndicator={isApplyActive}
        className={`transition-all duration-500 ease-in-out ${
          isVisible 
            ? "translate-y-0 opacity-100" 
            : "sm:-translate-y-[150%] translate-y-[150%] opacity-0 pointer-events-none"
        }`}
      />

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex flex-col justify-center items-center pt-32 pb-16 relative overflow-hidden">
        {/* Animated Background Images */}
        {heroImages.map((src, i) => (
          <div
            key={src}
            className={`absolute inset-0 z-0 transition-opacity duration-1000 ease-in-out ${
              i === currentBg ? "opacity-100" : "opacity-0"
            }`}
          >
            <img src={src} alt="Hero Background" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-[#0a0a0f]/60" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/50 to-transparent" />
          </div>
        ))}

        <div className="max-w-[1200px] mx-auto px-8 w-full z-10">
          <div className="max-w-[900px] mx-auto text-center fade-up flex flex-col items-center">
            <h1 className="font-outfit text-6xl md:text-8xl font-bold leading-[1.1] mb-8 tracking-tight">
              Raise Smart Studio <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-fuchsia-500 to-pink-500">Find it. Own it.</span>
            </h1>
            <p className="text-xl md:text-2xl text-[#a0aab2] mb-12 max-w-[700px] mx-auto leading-relaxed">
              A consulting and growth platform for businesses and professionals ready to find smart opportunities, own their growth, and turn strategy into measurable results.
            </p>
          </div>

          <div className="mt-12 w-full max-w-[1000px] mx-auto glass-panel rounded-2xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-8 md:gap-0 fade-up delay-1">
            {[
              { value: "11+", label: "Core Services" },
              { value: "3", label: "Engagement Models" },
              { value: "100%", label: "Tailored to You" },
              { value: "∞", label: "Growth Potential" },
            ].map((stat, i) => (
              <div key={i} className={`flex-1 w-full text-center ${i !== 3 ? 'md:border-r border-white/10' : ''}`}>
                <div className="font-outfit text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-pink-500">{stat.value}</div>
                <div className="text-sm text-[#a0aab2] font-medium tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
