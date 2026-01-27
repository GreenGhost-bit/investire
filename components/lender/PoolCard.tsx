"use client"

import { motion } from "framer-motion"
import { Pool } from "@/lib/types"
import { ChevronRight } from "lucide-react"

interface PoolCardProps {
    pool: Pool
    delay?: number
}

export default function PoolCard({ pool, delay = 0 }: PoolCardProps) {
    const Icon = pool.icon

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className="xaro-glass p-1 rounded-[2rem] group hover:border-mantle/30 transition-all"
        >
            <div className="bg-obsidian/50 rounded-[1.8rem] p-6 h-full flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                    <Icon size={120} />
                </div>

                <div className="flex justify-between items-start mb-8 relative z-10">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-mantle group-hover:bg-mantle group-hover:text-black transition-all shadow-lg">
                        <Icon size={22} />
                    </div>
                    <span className="font-mono text-[10px] border border-white/10 px-2 py-1 rounded-full uppercase text-slate-400">{pool.type}</span>
                </div>

                <div className="relative z-10 flex-grow">
                    <h3 className="font-clash text-2xl text-white mb-1 group-hover:text-mantle transition-colors">{pool.name}</h3>
                    <p className="text-xs text-slate-500 font-mono mb-6">Lock Duration: <span className="text-slate-300">{pool.duration}</span></p>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="p-3 rounded-xl bg-white/5">
                            <p className="text-[10px] uppercase text-slate-500 font-mono mb-1">APY</p>
                            <p className="text-2xl font-clash text-mantle">{pool.apy}</p>
                        </div>
                        <div className="p-3 rounded-xl bg-white/5">
                            <p className="text-[10px] uppercase text-slate-500 font-mono mb-1">TVL</p>
                            <p className="text-xl font-clash text-white">{pool.tvl}</p>
                        </div>
                    </div>
                </div>

                <button className="w-full py-4 rounded-xl bg-white text-black font-bold text-sm tracking-wide hover:bg-mantle transition-colors flex items-center justify-center gap-2 group-hover:shadow-[0_0_20px_rgba(101,255,181,0.2)]">
                    Deposit Liquidity <ChevronRight size={16} />
                </button>
            </div>
        </motion.div>
    )
}
