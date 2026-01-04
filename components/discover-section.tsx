"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Building2, TrendingUp } from "lucide-react"

export function DiscoverSection() {
  return (
    <section className="py-32 px-6" id="discover">
      <div className="container mx-auto">
        <div className="text-center mb-20">
          <h2 className="font-heading text-6xl font-bold text-white mb-6">
            The <span className="text-primary">Blueprint</span>
          </h2>
          <p className="text-white/60 text-xl max-w-3xl mx-auto text-pretty">
            From tokenization to settlement. Our streamlined infrastructure connects traditional finance with DeFi.
          </p>
        </div>

        <div className="relative mb-20">
          <svg className="w-full h-32" viewBox="0 0 1000 100" preserveAspectRatio="xMidYMid meet">
            {/* Path connecting the flow */}
            <motion.path
              d="M 100 50 L 300 50 L 300 50 L 500 50 L 500 50 L 700 50 L 700 50 L 900 50"
              stroke="url(#gradient)"
              strokeWidth="2"
              fill="none"
              strokeDasharray="10 5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(80, 70, 228, 0.5)" />
                <stop offset="50%" stopColor="rgba(0, 255, 133, 0.8)" />
                <stop offset="100%" stopColor="rgba(80, 70, 228, 0.5)" />
              </linearGradient>
            </defs>
          </svg>

          <div className="absolute inset-0 flex justify-between items-center px-4">
            {["MSME", "Tokenization Engine", "DeFi Lending Pool", "Investor"].map((label, idx) => (
              <div
                key={idx}
                className="glass rounded-lg px-4 py-2 text-sm font-mono text-primary border border-primary/30"
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Founders Card */}
          <Card className="group relative overflow-hidden bg-card/50 backdrop-blur-sm border-white/10 p-10 hover:border-primary/30 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="relative z-10">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-primary" />
              </div>

              <h3 className="font-heading text-3xl font-bold text-white mb-4">For Founders</h3>

              <p className="text-white/60 text-lg mb-6 leading-relaxed">
                Access instant liquidity without diluting equity. Tokenize invoices and trade receivables on-chain with
                transparent pricing.
              </p>

              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                  <span className="text-white/80">No equity dilution</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                  <span className="text-white/80">Instant capital access</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                  <span className="text-white/80">Transparent rates</span>
                </li>
              </ul>
            </div>
          </Card>

          {/* Investors Card */}
          <Card className="group relative overflow-hidden bg-card/50 backdrop-blur-sm border-white/10 p-10 hover:border-secondary/30 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="relative z-10">
              <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center mb-6">
                <Building2 className="w-7 h-7 text-secondary" />
              </div>

              <h3 className="font-heading text-3xl font-bold text-white mb-4">For Investors</h3>

              <p className="text-white/60 text-lg mb-6 leading-relaxed">
                Access high-yield DeFi opportunities backed by real-world assets. Trade tokenized securities with
                instant settlement.
              </p>

              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                  <span className="text-white/80">Institutional yields</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                  <span className="text-white/80">Real asset backing</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full" />
                  <span className="text-white/80">Liquid secondary markets</span>
                </li>
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
