"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, LucideIcon } from "lucide-react"

interface StatCardProps {
    label: string
    value: string
    trend?: string
    sub?: string
    icon?: LucideIcon
    color?: string
    delay?: number
}

export default function StatCard({ label, value, trend, sub, icon: Icon, color = "text-white", delay = 0 }: StatCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className="xaro-glass p-6 rounded-3xl relative overflow-hidden group"
        >
            {Icon && (
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Icon size={64} />
                </div>
            )}
            <div className="relative z-10">
                <p className="font-mono text-xs text-slate-500 uppercase tracking-widest mb-4">{label}</p>
                <h3 className={`font-clash text-3xl mb-2 ${color}`}>{value}</h3>
                {trend && (
                    <div className="inline-flex items-center gap-1 text-mantle text-sm font-mono bg-mantle/10 px-2 py-1 rounded">
                        <ArrowUpRight size={14} />
                        {trend}
                    </div>
                )}
                {sub && <p className="text-xs text-slate-400">{sub}</p>}
            </div>
        </motion.div>
    )
}
