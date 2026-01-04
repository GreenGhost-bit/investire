"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Home, Store, Briefcase, TrendingUp, Gift } from "lucide-react"
import { motion } from "framer-motion"

function AnimatedNumber({ value }: { value: string }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="font-mono"
    >
      {value}
    </motion.span>
  )
}

export default function DAppPage() {
  const [sliderValue, setSliderValue] = useState([50])
  const [selectedSentiment, setSelectedSentiment] = useState<"yes" | "no" | null>(null)

  // Mock security cards data
  const securities = [
    {
      id: 1,
      name: "TechCorp Invoice #1247",
      riskScore: "A+",
      apy: "12.4%",
      tvl: "$2.4M",
      sparklineData: [20, 35, 30, 45, 40, 55, 50, 65, 60, 70],
    },
    {
      id: 2,
      name: "StartupXYZ Equity Token",
      riskScore: "A",
      apy: "18.2%",
      tvl: "$1.8M",
      sparklineData: [30, 40, 35, 50, 45, 60, 55, 70, 65, 75],
    },
    {
      id: 3,
      name: "TradeFinance Pool #42",
      riskScore: "A+",
      apy: "10.8%",
      tvl: "$3.2M",
      sparklineData: [25, 30, 28, 35, 33, 40, 38, 45, 43, 50],
    },
  ]

  const sidebarItems = [
    { icon: Home, label: "Home", active: false },
    { icon: Store, label: "Marketplace", active: true },
    { icon: Briefcase, label: "Portfolio", active: false },
    { icon: TrendingUp, label: "Prediction", active: false },
    { icon: Gift, label: "Grants", active: false },
  ]

  return (
    <div className="min-h-screen bg-background mesh-gradient flex">
      <aside className="w-20 glass border-r border-white/10 flex flex-col items-center py-8 gap-6 fixed left-0 top-0 bottom-0">
        <div className="w-10 h-10 bg-primary rounded-lg mb-4" />
        {sidebarItems.map((item, idx) => (
          <button
            key={idx}
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
              item.active
                ? "bg-primary/20 text-primary border border-primary/30"
                : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
            }`}
          >
            <item.icon className="w-5 h-5" />
          </button>
        ))}
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-20 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="font-heading text-4xl font-bold text-white mb-2">Marketplace</h1>
            <p className="text-white/60">Discover tokenized real-world assets and DeFi opportunities</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {securities.map((security) => (
              <Card
                key={security.id}
                className="group glass border-white/10 p-6 hover:border-primary/30 transition-all duration-500"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-heading text-lg font-semibold text-white">{security.name}</h3>
                  <span className="px-3 py-1 bg-primary/20 text-primary text-sm font-mono rounded-full border border-primary/30">
                    {security.riskScore}
                  </span>
                </div>

                <div className="mb-4 h-16">
                  <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none">
                    <polyline
                      points={security.sparklineData
                        .map((val, idx) => `${idx * 11.11},${40 - (val / 75) * 40}`)
                        .join(" ")}
                      fill="none"
                      stroke="url(#sparklineGradient)"
                      strokeWidth="2"
                    />
                    <defs>
                      <linearGradient id="sparklineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(80, 70, 228, 0.8)" />
                        <stop offset="100%" stopColor="rgba(0, 255, 133, 0.8)" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-white/50 text-xs mb-1">APY</div>
                    <div className="font-mono text-xl font-bold text-primary">
                      <AnimatedNumber value={security.apy} />
                    </div>
                  </div>
                  <div>
                    <div className="text-white/50 text-xs mb-1">TVL</div>
                    <div className="font-mono text-xl font-bold text-white">
                      <AnimatedNumber value={security.tvl} />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-white/60">Quick Trade</span>
                    <span className="font-mono text-white">${(sliderValue[0] * 100).toLocaleString()}</span>
                  </div>
                  <Slider
                    value={sliderValue}
                    onValueChange={setSliderValue}
                    max={100}
                    step={1}
                    className="w-full"
                    style={
                      {
                        "--slider-color": `linear-gradient(to right, rgba(80, 70, 228, 1) 0%, rgba(0, 255, 133, 1) ${sliderValue[0]}%)`,
                      } as React.CSSProperties
                    }
                  />
                  <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 mt-2">
                    Trade Now
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <Card className="glass border-white/10 p-8">
            <h2 className="font-heading text-2xl font-bold text-white mb-6">Prediction Market</h2>
            <p className="text-white/60 mb-6">Will TechCorp reach $100M ARR by Q4 2025?</p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <Button
                size="lg"
                onClick={() => setSelectedSentiment("yes")}
                className={`relative h-24 text-xl font-bold transition-all ${
                  selectedSentiment === "yes"
                    ? "bg-primary/20 text-primary border-2 border-primary shadow-[0_0_30px_rgba(0,255,133,0.5)]"
                    : "glass text-white hover:bg-primary/10 border border-white/10"
                }`}
              >
                <div className="flex flex-col items-center gap-2">
                  <span>YES</span>
                  <span className="font-mono text-sm opacity-80">67.2%</span>
                </div>
              </Button>

              <Button
                size="lg"
                onClick={() => setSelectedSentiment("no")}
                className={`relative h-24 text-xl font-bold transition-all ${
                  selectedSentiment === "no"
                    ? "bg-destructive/20 text-destructive border-2 border-destructive shadow-[0_0_30px_rgba(239,68,68,0.5)]"
                    : "glass text-white hover:bg-destructive/10 border border-white/10"
                }`}
              >
                <div className="flex flex-col items-center gap-2">
                  <span>NO</span>
                  <span className="font-mono text-sm opacity-80">32.8%</span>
                </div>
              </Button>
            </div>

            <div className="space-y-2">
              <div className="text-white/60 text-sm">Community Sentiment</div>
              <div className="h-4 rounded-full overflow-hidden flex">
                <div className="bg-primary transition-all duration-500" style={{ width: "67.2%" }} />
                <div className="bg-destructive transition-all duration-500" style={{ width: "32.8%" }} />
              </div>
              <div className="flex justify-between text-xs font-mono text-white/60">
                <span>67.2% YES</span>
                <span>32.8% NO</span>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
