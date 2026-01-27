"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Zap, Shield, ArrowUpRight, Globe, Layers, ChevronRight } from "lucide-react"
import Link from "next/link"
import RoleModal from "@/components/layout/RoleModal"

export default function XaroElite() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const assets = [
    { name: "Invoice Alpha", apy: "12.4%", type: "Trade Finance", icon: Globe },
    { name: "Startup Equity", apy: "18.2%", type: "Venture", icon: Zap },
    { name: "Smart Bonds", apy: "05.8%", type: "Treasury", icon: Shield },
  ]

  return (
    <div className="relative min-h-screen bg-obsidian text-white overflow-x-hidden">
      <RoleModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* 1. Animated Background Gradients */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-mantle/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 blur-[100px] rounded-full" />
      </div>

      {/* 2. Professional Navigation */}
      <nav className="sticky top-0 z-50 px-8 md:px-16 py-8 border-b border-white/5 bg-obsidian/40 backdrop-blur-xl flex items-center justify-between">
        <Link href="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 bg-mantle rounded-xl flex items-center justify-center shadow-[0_0_25px_rgba(101,255,181,0.4)]">
            <Layers className="text-black" size={22} />
          </div>
          <span className="font-clash text-2xl font-bold tracking-tighter">XARO</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/about" className="text-sm font-mono text-slate-400 hover:text-white transition-colors">
            About Protocol
          </Link>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-mantle text-black px-8 py-3 rounded-full font-bold text-sm hover:scale-105 transition-all shadow-lg active:scale-95"
          >
            Connect Wallet
          </button>
        </div>
      </nav>

      {/* 3. Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-8 py-24">
        <div className="text-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-10"
          >
            <div className="w-2 h-2 rounded-full bg-mantle animate-ping" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">Institutional Liquidity v1.0</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-7xl md:text-[10rem] font-clash leading-[0.85] tracking-tighter mb-10"
          >
            REAL ASSETS.<br />
            <span className="text-mantle text-glow">UNREAL YIELD.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-slate-400 text-xl max-w-2xl mx-auto mb-14 leading-relaxed font-light"
          >
            Bridge global trade finance and startup equity with Mantle's modular L2 speed.
            Experience the next generation of fractionalized RWA infrastructure.
          </motion.p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => setIsModalOpen(true)}
              className="h-16 px-12 rounded-2xl bg-white text-black font-bold flex items-center gap-3 hover:bg-slate-200 transition-all text-lg shadow-2xl"
            >
              Enter Hub <ChevronRight size={20} />
            </motion.button>

            <Link href="/about">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="h-16 px-12 rounded-2xl bg-white/5 text-white font-bold flex items-center gap-3 hover:bg-white/10 border border-white/10 transition-all text-lg"
              >
                Protocol Details
              </motion.button>
            </Link>
          </div>
        </div>

        {/* 4. The Corrected 3-Column Asset Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {assets.map((asset, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 + 0.5 }}
              onClick={() => setIsModalOpen(true)}
              className="xaro-glass p-10 rounded-[3rem] group hover:border-mantle/40 transition-all cursor-pointer relative overflow-hidden"
            >
              {/* Animated Corner Glow */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-mantle/5 blur-2xl group-hover:bg-mantle/20 transition-all" />

              <div className="flex justify-between items-start mb-16">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-mantle group-hover:bg-mantle group-hover:text-black transition-all">
                  <asset.icon size={28} />
                </div>
                <div className="text-right">
                  <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">{asset.type}</p>
                  <p className="text-white text-xs font-bold mt-1">LSP Verified</p>
                </div>
              </div>

              <h3 className="font-clash text-3xl text-white mb-8 tracking-tight group-hover:text-mantle transition-colors">{asset.name}</h3>

              <div className="flex items-end justify-between pt-8 border-t border-white/5">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-mono tracking-widest mb-1">Target APY</p>
                  <p className="font-clash text-5xl text-mantle leading-none">{asset.apy}</p>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all shadow-lg">
                  <ArrowUpRight size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  )
}