"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Box, Shield, Zap, Lock, Globe, Database, Network } from "lucide-react"

export default function AboutPage() {
    const problemPoints = [
        { title: "Inaccessible Capital", desc: "Businesses struggle to access capital.", icon: Lock },
        { title: "Opaque Yields", desc: "Lenders lack transparent, high-quality yield.", icon: Shield },
        { title: "Illiquid Assets", desc: "Real-world assets are locked and illiquid.", icon: Box },
    ]

    const mechanisms = [
        { title: "1. Identity On-Chain", desc: "Businesses get a digital identity. Assets become verifiable digital objects.", icon: Globe },
        { title: "2. Asset Tokenization", desc: "Invoices, inventory, and contracts become programmable tokens.", icon: Database },
        { title: "3. Decentralized Pools", desc: "Lenders deposit capital. Smart contracts fund assets automatically.", icon: Network },
        { title: "4. Automated Credit", desc: "Protocol logic enforces repayment. Risk rules are programmable.", icon: Zap },
    ]

    return (
        <div className="max-w-6xl mx-auto px-8 py-20">
            {/* Hero */}
            <section className="mb-32 text-center max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8"
                >
                    <span className="w-1.5 h-1.5 rounded-full bg-mantle animate-pulse" />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">Fundamental Protocol Architecture</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-7xl font-clash leading-tight mb-8"
                >
                    The Infrastructure for <br /> <span className="text-mantle text-glow">Real-World Lending.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl md:text-2xl text-slate-400 leading-relaxed font-light"
                >
                    Xaro is a decentralized lending protocol that connects real businesses with global capital
                    by tokenizing real-world assets and automating credit on blockchain infrastructure.
                </motion.p>
            </section>

            {/* Problem */}
            <section className="mb-32 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-3xl font-clash mb-6">Traditional Finance is <span className="text-slate-500">Broken.</span></h2>
                    <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                        Global businesses face a structural problem. Access to capital is slow, expensive, and centralized.
                        Traditional credit markets are opaque, fragmented, and inefficient.
                    </p>
                    <div className="pl-4 border-l-2 border-mantle">
                        <p className="text-white text-xl font-clash">Xaro reimagines this system from the ground up.</p>
                    </div>
                </div>
                <div className="grid gap-6">
                    {problemPoints.map((p, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="xaro-glass p-6 rounded-2xl flex items-center gap-4"
                        >
                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-slate-300">
                                <p.icon size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-white">{p.title}</h3>
                                <p className="text-sm text-slate-500">{p.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* How It Works Grid */}
            <section className="mb-40">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-clash mb-4">What Xaro <span className="text-mantle">Does</span></h2>
                    <p className="text-slate-400">We replace opaque finance with transparent infrastructure.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {mechanisms.map((m, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group xaro-glass p-8 rounded-[2rem] hover:border-mantle/30 transition-all"
                        >
                            <div className="w-14 h-14 bg-mantle/10 rounded-2xl flex items-center justify-center text-mantle mb-6 group-hover:scale-110 transition-transform">
                                <m.icon size={28} />
                            </div>
                            <h3 className="text-2xl font-clash mb-3">{m.title}</h3>
                            <p className="text-slate-400 leading-relaxed">
                                {m.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Transparency / Vision */}
            <section className="mb-20">
                <div className="xaro-glass p-12 rounded-[3rem] text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-mantle/5 to-transparent pointer-events-none" />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative z-10 max-w-3xl mx-auto"
                    >
                        <h2 className="text-4xl md:text-5xl font-clash mb-8">
                            The Future is <span className="text-white">Programmable.</span>
                        </h2>
                        <p className="text-xl text-slate-400 mb-10 leading-relaxed">
                            Xaro is building a world where capital moves at the speed of software,
                            where real businesses access funding without borders,
                            and where credit is governed by transparent, decentralized systems.
                        </p>

                        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                            <p className="font-mono text-sm text-slate-500 uppercase tracking-widest">
                                Crypto Capital <span className="text-mantle mx-2">→</span> Real Businesses <span className="text-mantle mx-2">→</span> Real Output
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            <footer className="text-center pt-20 border-t border-white/5">
                <p className="text-2xl font-clash text-white mb-2">XARO IS A PROTOCOL.</p>
                <p className="text-slate-500 text-sm">Not a bank. Not a marketplace.</p>
            </footer>
        </div>
    )
}
