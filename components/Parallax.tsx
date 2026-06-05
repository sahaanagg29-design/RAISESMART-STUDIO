"use client"

import { useEffect, useState, ReactNode } from "react"

interface ParallaxProps {
  children: ReactNode
  speed?: number
  className?: string
}

export default function Parallax({ children, speed = 0.1, className = "" }: ParallaxProps) {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      // Small optimization: only update state if we actually scrolled
      setOffset(window.scrollY * speed)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll() // Initial calculation

    return () => window.removeEventListener("scroll", handleScroll)
  }, [speed])

  return (
    <div 
      className={className} 
      style={{ 
        transform: `translateY(${offset}px)`, 
        willChange: 'transform' 
      }}
    >
      {children}
    </div>
  )
}
