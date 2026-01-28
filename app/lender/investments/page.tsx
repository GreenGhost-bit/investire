"use client"

import { motion } from "framer-motion"
import { Download, ArrowUpRight } from "lucide-react"
import { investments } from "@/lib/mockData"
import { PageHeader } from "@/components/layout/PageHeader"

export default function LenderInvestments() {
    return (
        <>
            <div className="flex items-end justify-between mb-12">
                <PageHeader title="My" highlight="Portfolio" />
                <button className="flex items-center gap-2 text-sm font-mono text-slate-400 hover:text-white transition-colors mb-12">
                    <Download size={16} /> Export CSV
                </button>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="xaro-glass rounded-3xl overflow-hidden"
            >
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-white/10 bg-white/5">
                                <th className="p-6 font-mono text-xs uppercase text-slate-500 tracking-wider">Asset Name</th>
                                <th className="p-6 font-mono text-xs uppercase text-slate-500 tracking-wider">Date Inv.</th>
                                <th className="p-6 font-mono text-xs uppercase text-slate-500 tracking-wider text-right">Principal</th>
                                <th className="p-6 font-mono text-xs uppercase text-slate-500 tracking-wider text-right">Current Value</th>
                                <th className="p-6 font-mono text-xs uppercase text-slate-500 tracking-wider text-right">Net Yield</th>
                                <th className="p-6 font-mono text-xs uppercase text-slate-500 tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {investments.map((row, i) => (
                                <tr key={i} className="group hover:bg-white/5 transition-colors">
                                    <td className="p-6">
                                        <span className="font-bold text-white block">{row.name}</span>
                                    </td>
                                    <td className="p-6 text-slate-400 text-sm">{row.date}</td>
                                    <td className="p-6 text-right font-mono text-slate-300">{row.principal}</td>
                                    <td className="p-6 text-right font-mono text-white font-bold">{row.val}</td>
                                    <td className="p-6 text-right">
                                        <span className="text-mantle text-sm font-mono bg-mantle/10 px-2 py-1 rounded inline-flex items-center gap-1">
                                            <ArrowUpRight size={12} /> {row.apy}
                                        </span>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-2 h-2 rounded-full ${row.status === 'Locked' ? 'bg-amber-500' : 'bg-mantle animate-pulse'}`} />
                                            <span className="text-xs uppercase font-bold text-slate-400">{row.status}</span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="p-6 border-t border-white/10 bg-white/5 flex justify-center">
                    <button className="text-sm text-slate-400 hover:text-white transition-colors">View All Transactions</button>
                </div>
            </motion.div>
        </>
    )
}
