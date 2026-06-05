"use client"

import { useEffect } from "react"

export default function ScrollObserver() {
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.15,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible")
        } else {
          entry.target.classList.remove("visible")
        }
      })
    }, observerOptions)

    const observeElements = () => {
      document.querySelectorAll(".fade-up, .fade-left, .fade-right, .fade-scale").forEach((el) => {
        observer.observe(el)
      })
    }

    // Observe immediately
    observeElements()

    // And observe after a short delay to catch late renders
    const timeout = setTimeout(observeElements, 100)

    return () => {
      observer.disconnect()
      clearTimeout(timeout)
    }
  }, [])

  return null
}
