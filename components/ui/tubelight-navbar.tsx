"use client"

import React, { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface NavItem {
  name: string
  url: string
  icon: LucideIcon
}

interface NavBarProps {
  items: NavItem[]
  className?: string
  logo?: React.ReactNode
  actionButton?: React.ReactNode
  hideActiveIndicator?: boolean
}

export function NavBar({ items, className, logo, actionButton, hideActiveIndicator }: NavBarProps) {
  const [activeTab, setActiveTab] = useState(items[0].name)

  // Active Section Tracker for Scroll Sync
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // We look at the middle of the screen to determine what section is active
      const activeTriggerPoint = scrollPosition + windowHeight / 3;

      let currentActive = items[0].name;
      
      for (const item of items) {
        const sectionId = item.url.replace("#", "");
        const element = document.getElementById(sectionId);
        if (element) {
          const { top, bottom } = element.getBoundingClientRect();
          const absoluteTop = scrollPosition + top;
          const absoluteBottom = scrollPosition + bottom;
          
          if (activeTriggerPoint >= absoluteTop && activeTriggerPoint <= absoluteBottom) {
            currentActive = item.name;
          }
        }
      }

      setActiveTab(prev => currentActive !== prev ? currentActive : prev);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial check after a slight delay to allow rendering
    setTimeout(handleScroll, 100);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [items])

  return (
    <div
      className={cn(
        "fixed bottom-0 sm:top-0 left-1/2 -translate-x-1/2 z-50 mb-6 sm:pt-6 w-[95%] max-w-[1200px]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 bg-white/[0.05] border border-white/10 backdrop-blur-2xl py-2 px-4 rounded-full shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
        
        {/* Left: Logo */}
        {logo && <div className="hidden sm:flex items-center flex-shrink-0 pl-2">{logo}</div>}

        {/* Center: Nav Items */}
        <div className="flex items-center gap-1 md:gap-2 mx-auto sm:mx-0">
          {items.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.name

            return (
              <a
                key={item.name}
                href={item.url}
                onClick={() => setActiveTab(item.name)}
                className={cn(
                  "relative cursor-pointer text-sm font-medium px-4 py-2 md:px-5 md:py-2.5 rounded-full transition-colors",
                  "text-[#a0aab2] hover:text-white",
                  isActive && "bg-white/10 text-white",
                )}
              >
                <span className="hidden md:inline">{item.name}</span>
                <span className="md:hidden">
                  <Icon size={18} strokeWidth={2.5} />
                </span>
                {isActive && !hideActiveIndicator && (
                  <motion.div
                    layoutId="lamp"
                    className="absolute inset-0 w-full bg-pink-500/10 rounded-full -z-10"
                    initial={false}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                    }}
                  >
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-fuchsia-500 to-pink-500 rounded-t-full">
                      <div className="absolute w-12 h-6 bg-pink-500/30 rounded-full blur-md -top-2 -left-2" />
                      <div className="absolute w-8 h-6 bg-pink-500/30 rounded-full blur-md -top-1" />
                      <div className="absolute w-4 h-4 bg-fuchsia-500/30 rounded-full blur-sm top-0 left-2" />
                    </div>
                  </motion.div>
                )}
              </a>
            )
          })}
        </div>

        {/* Right: Action Button */}
        {actionButton && <div className="hidden sm:flex items-center flex-shrink-0 pr-1">{actionButton}</div>}

      </div>
    </div>
  )
}
