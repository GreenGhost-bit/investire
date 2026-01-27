"use client"

import { motion } from "framer-motion"
import { Banknote, Calendar, ChevronDown } from "lucide-react"
import { loans } from "@/lib/mockData"
import { PageHeader } from "@/components/layout/PageHeader"

export default function BorrowerLoans() {
    return (
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <PageHeader
                    title="Active"
                    highlight="Loans"
                    description="Track repayment schedules and interest rates."
                    accentColor="text-purple-400"
                />
            </div>

            <div className="space-y-6">
                {loans.map((loan, i) => (
                    <motion.div
                        key={loan.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.15 }}
                        className="xaro-glass p-8 rounded-3xl relative overflow-hidden group"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-purple-300">
                                        <Banknote size={18} />
                                    </div>
                                    <span className="font-mono text-xs text-slate-500 pt-1">{loan.id}</span>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-1">{loan.name}</h3>
                                <p className="text-sm text-purple-300">{loan.rate}</p>
                            </div>

                            <div className="md:col-span-2">
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-slate-400">Outstanding Balance</span>
                                    <span className="text-white font-mono">{loan.balance} <span className="text-slate-600">/ {loan.amount}</span></span>
                                </div>
                                <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden mb-4">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${loan.progress}%` }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        className="h-full bg-purple-500 relative"
                                    >
                                        <div className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-white/30 to-transparent" />
                                    </motion.div>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2 text-xs text-slate-400 bg-white/5 px-3 py-1.5 rounded-lg">
                                        <Calendar size={12} /> Next Payment: <span className="text-white">{loan.nextPay}</span>
                                    </div>
                                    <button className="text-sm font-bold text-purple-400 hover:text-purple-300 transition-colors flex items-center gap-1">
                                        Manage <ChevronDown size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}
