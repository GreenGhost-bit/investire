"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function DualCoreSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-32 px-6 relative" id="products" ref={ref}>
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Left: Bill Discounting - Grayscale, minimalist, architectural */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Card className="group relative overflow-hidden bg-card/50 backdrop-blur-sm border-white/10 p-12 hover:border-white/20 transition-all duration-500 h-full rounded-r-none">
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6 border border-white/10">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>

                <h3 className="font-heading text-4xl font-bold text-white mb-4">Bill Discounting</h3>

                <p className="text-white/60 text-lg mb-6 leading-relaxed">
                  Tokenized Trade Invoices. Convert receivables into instant liquidity with transparent rates and
                  blockchain settlement.
                </p>

                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-white/40 rounded-full" />
                    <span className="text-white/80 font-mono text-sm">Up to 90% advance rate</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-white/40 rounded-full" />
                    <span className="text-white/80 font-mono text-sm">24-hour settlement</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-white/40 rounded-full" />
                    <span className="text-white/80 font-mono text-sm">Transparent pricing</span>
                  </div>
                </div>

                <Button className="group/btn bg-transparent border border-white/20 text-white hover:bg-white/5">
                  Explore Solution
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Right: Startup Equity - Vibrant indigo-to-emerald glow */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Card className="group relative overflow-hidden backdrop-blur-sm border-primary/20 p-12 hover:border-primary/40 transition-all duration-500 h-full rounded-l-none bg-gradient-to-br from-secondary/20 via-secondary/10 to-primary/20">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Glow effect */}
              <div className="absolute inset-0 opacity-50 blur-3xl bg-gradient-to-br from-secondary/30 to-primary/30" />

              <div className="relative z-10">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 border border-primary/30">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>

                <h3 className="font-heading text-4xl font-bold text-white mb-4">Startup Equity</h3>

                <p className="text-white/60 text-lg mb-6 leading-relaxed">
                  Dev Perpetuals & Prediction Markets. Unlock liquidity for shareholders with tokenized equity and
                  fractional ownership.
                </p>

                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    <span className="text-white/80 font-mono text-sm">Instant token minting</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    <span className="text-white/80 font-mono text-sm">Prediction market trading</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    <span className="text-white/80 font-mono text-sm">Dev grant funding</span>
                  </div>
                </div>

                <Button className="group/btn bg-primary text-primary-foreground hover:bg-primary/90">
                  Explore Solution
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
