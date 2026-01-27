"use client"

import { motion } from "framer-motion"
import { Search, Filter } from "lucide-react"
import { pools } from "@/lib/mockData"
import PoolCard from "@/components/lender/PoolCard"

export default function LenderPools() {
    return (
        <>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                <div>
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-4xl md:text-6xl font-clash leading-[0.9]"
                    >
                        Liquidity <span className="text-mantle">Pools</span>
                    </motion.h1>
                    <p className="text-slate-400 mt-4 max-w-xl">
                        Deploy capital into verified real-world assets. Institutional grade security, on-chain transparency.
                    </p>
                </div>

                <div className="flex gap-3">
                    <div className="relative group">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-hover:text-mantle transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Search pools..."
                            className="bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-mantle/50 w-64 transition-all"
                        />
                    </div>
                    <button className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3 transition-colors">
                        <Filter size={18} className="text-slate-300" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pools.map((pool, i) => (
                    <PoolCard key={i} pool={pool} delay={i * 0.05} />
                ))}
            </div>
        </>
    )
}
