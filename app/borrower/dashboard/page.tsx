"use client"

import { motion } from "framer-motion"
import { CreditCard, Activity, AlertCircle, Plus, ChevronRight } from "lucide-react"
import { borrowerStats, upcomingRepayments } from "@/lib/mockData"
import StatCard from "@/components/shared/StatCard"
import { PageHeader } from "@/components/layout/PageHeader"

export default function BorrowerDashboard() {
    return (
        <>
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
                <PageHeader
                    title="Credit"
                    highlight="Overview"
                    description="Manage your collateral and credit lines."
                    accentColor="text-purple-400"
                />
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="bg-white text-black px-6 py-4 rounded-xl font-bold text-sm hover:bg-purple-50 flex items-center gap-2 shadow-lg h-fit"
                >
                    <Plus size={18} /> New Borrow Request
                </motion.button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                {borrowerStats.map((stat, i) => (
                    <StatCard
                        key={i}
                        {...stat}
                        delay={i * 0.1}
                    />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="lg:col-span-2 xaro-glass p-8 rounded-[2rem]"
                >
                    <h3 className="font-clash text-2xl mb-6">Upcoming Repayments</h3>
                    <div className="space-y-4">
                        {upcomingRepayments.map((item, i) => (
                            <div key={i} className="flex items-center justify-between bg-white/5 p-4 rounded-xl border border-white/5">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
                                        <CreditCard size={18} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-white">{item.id}</p>
                                        <p className="text-xs text-slate-400 font-mono">Payment Due</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-6">
                                    <span className="font-mono text-white">{item.amount}</span>
                                    <div className="text-right">
                                        <span className="block text-xs text-slate-400 font-mono">{item.due}</span>
                                        {item.status === 'Due Soon' && (
                                            <span className="flex items-center gap-1 text-[10px] text-amber-400 font-bold uppercase">
                                                <AlertCircle size={10} /> {item.status}
                                            </span>
                                        )}
                                    </div>
                                    <button className="bg-purple-500 hover:bg-purple-400 text-white p-2 rounded-lg transition-colors">
                                        <ChevronRight size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 }}
                    className="xaro-glass p-8 rounded-[2rem] bg-purple-900/10"
                >
                    <div className="flex items-center gap-2 mb-6 text-purple-300">
                        <Activity size={20} />
                        <h3 className="font-clash text-xl">Action Required</h3>
                    </div>
                    <div className="space-y-4">
                        <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
                            <p className="text-sm text-purple-200 font-bold mb-1">Verify Invoice #9921</p>
                            <p className="text-xs text-purple-300/60 mb-3">Documents pending review for tokenization.</p>
                            <button className="w-full py-2 bg-purple-500 text-white text-xs font-bold rounded-lg hover:bg-purple-400 transition-colors">
                                Upload Docs
                            </button>
                        </div>
                        <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
                            <p className="text-sm text-purple-200 font-bold mb-1">Update KYC</p>
                            <p className="text-xs text-purple-300/60 mb-3">Annual renewal required.</p>
                            <button className="w-full py-2 bg-transparent border border-purple-500/30 text-purple-300 text-xs font-bold rounded-lg hover:bg-purple-500/20 transition-colors">
                                Start Verification
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </>
    )
}
