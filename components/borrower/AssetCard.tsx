"use client"

import { motion } from "framer-motion"
import { Asset } from "@/lib/types"
import { Box, CheckCircle, Clock, FileText } from "lucide-react"

interface AssetCardProps {
    asset: Asset
    delay?: number
}

export default function AssetCard({ asset, delay = 0 }: AssetCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className="xaro-glass p-1 rounded-3xl group"
        >
            <div className="bg-[#0b0c15] rounded-[1.4rem] p-6 h-full flex flex-col">
                <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all duration-300">
                        <Box size={22} />
                    </div>
                    {asset.status === 'Tokenized' ? (
                        <div className="flex items-center gap-1 text-green-400 bg-green-400/10 px-2 py-1 rounded-lg text-[10px] font-bold uppercase">
                            <CheckCircle size={12} /> Live
                        </div>
                    ) : (
                        <div className="flex items-center gap-1 text-amber-400 bg-amber-400/10 px-2 py-1 rounded-lg text-[10px] font-bold uppercase">
                            <Clock size={12} /> {asset.status}
                        </div>
                    )}
                </div>

                <div className="mb-6">
                    <h3 className="font-clash text-xl text-white mb-1 group-hover:text-purple-400 transition-colors">{asset.name}</h3>
                    <p className="text-xs text-slate-500 font-mono">ID: {asset.id}</p>
                </div>

                <div className="mt-auto space-y-3">
                    <div className="flex justify-between text-sm border-b border-white/5 pb-3">
                        <span className="text-slate-500">Valuation</span>
                        <span className="text-white font-mono">{asset.val}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-500">Type</span>
                        <span className="text-white">{asset.type}</span>
                    </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 grid grid-cols-2 gap-2">
                    <button className="py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300 transition-colors flex items-center justify-center gap-2">
                        <FileText size={14} /> Documents
                    </button>
                    <button className="py-2 rounded-lg border border-purple-500/30 text-purple-400 hover:bg-purple-500/10 text-xs transition-colors">
                        View On-Chain
                    </button>
                </div>
            </div>
        </motion.div>
    )
}
