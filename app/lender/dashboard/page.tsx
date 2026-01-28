"use client"

import { motion } from "framer-motion"
import { Activity } from "lucide-react"
import { lenderStats, recentDeployments } from "@/lib/mockData"
import StatCard from "@/components/shared/StatCard"
import { PageHeader } from "@/components/layout/PageHeader"

export default function LenderDashboard() {
    return (
        <>
            <PageHeader
                title="Welcome back,"
                highlight="Investor."
                description="Here's your liquidity performance overview."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                {lenderStats.map((stat, i) => (
                    <StatCard
                        key={i}
                        {...stat}
                        delay={i * 0.1}
                    />
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="xaro-glass p-8 rounded-[2rem]"
            >
                <div className="flex items-center justify-between mb-8">
                    <h3 className="font-clash text-2xl">Recent Deployments</h3>
                    <button className="text-sm font-mono text-slate-400 hover:text-white transition-colors">View All Analysis</button>
                </div>

                <div className="space-y-4">
                    {recentDeployments.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300">
                                    <Activity size={18} />
                                </div>
                                <div>
                                    <p className="font-bold text-white mb-0.5">{item.asset}</p>
                                    <p className="text-xs text-slate-500 font-mono">{item.type}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-mono text-white mb-0.5">{item.amount}</p>
                                <div className="flex items-center justify-end gap-2">
                                    <span className="text-[10px] text-slate-600 font-mono">{item.time}</span>
                                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${item.status === 'Active' ? 'bg-mantle/20 text-mantle' : 'bg-slate-800 text-slate-400'}`}>
                                        {item.status}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </>
    )
}
