"use client"

import { Button } from "@/components/ui/button"
import { useEffect, useRef } from "react"

export function HeroSection() {
  const orbRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!orbRef.current) return

      const rect = orbRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2

      const deltaX = (e.clientX - centerX) / 50
      const deltaY = (e.clientY - centerY) / 50

      orbRef.current.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1)`
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section className="pt-[120px] pb-32 px-6 relative overflow-hidden">
      <div className="container mx-auto text-center">
        <h1 className="font-heading text-7xl md:text-8xl font-bold text-white mb-6 text-balance">
          Real World Assets.
          <br />
          Unreal Speed.
        </h1>

        <p className="text-white/60 text-xl max-w-2xl mx-auto mb-12 text-pretty">
          Institutional-grade liquidity for MSMEs. Perpetual equity for the next generation of founders.
        </p>

        <div className="relative w-[400px] h-[400px] mx-auto mb-12">
          <div ref={orbRef} className="absolute inset-0 transition-transform duration-200 ease-out">
            <div
              className="w-full h-full rounded-full animate-spin-slow"
              style={{
                background: "radial-gradient(circle, rgba(80, 70, 228, 0.6) 0%, rgba(0, 255, 133, 0.4) 100%)",
                filter: "blur(40px)",
                animation: "pulse 4s ease-in-out infinite, spin 20s linear infinite",
              }}
            />
            <div
              className="absolute inset-12 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(80, 70, 228, 0.8) 0%, rgba(0, 255, 133, 0.6) 100%)",
                filter: "blur(20px)",
                animation: "pulse 3s ease-in-out infinite",
              }}
            />
          </div>
        </div>

        <div className="flex items-center justify-center gap-4">
          <Button size="lg" className="glass bg-card/50 text-white hover:bg-card/70 font-medium border-white/20">
            Connect Wallet
          </Button>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </section>
  )
}
