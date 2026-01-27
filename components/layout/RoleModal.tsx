"use client"

// Unused imports removed


import { motion, AnimatePresence } from "framer-motion"
import { Layers, Briefcase, ChevronRight, X } from "lucide-react"
import Link from "next/link"

interface RoleModalProps {
    isOpen: boolean
    onClose: () => void
}

export default function RoleModal({ isOpen, onClose }: RoleModalProps) {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[70] w-full max-w-2xl px-4"
                    >
                        <div className="relative xaro-glass p-8 rounded-[3rem] overflow-hidden">
                            <button
                                onClick={onClose}
                                className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors z-20"
                            >
                                <X size={20} />
                            </button>

                            <div className="text-center mb-10">
                                <h2 className="text-3xl font-clash text-white mb-2">Choose your <span className="text-mantle text-glow">Path</span></h2>
                                <p className="text-slate-400">Are you providing liquidity or seeking capital?</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Lender Option */}
                                <Link href="/lender/dashboard" className="group relative bg-[#0b0c15] hover:bg-mantle p-8 rounded-3xl transition-all duration-300 border border-white/5 hover:border-mantle">
                                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity text-black">
                                        <ChevronRight size={24} />
                                    </div>
                                    <div className="w-14 h-14 bg-mantle/10 group-hover:bg-black/10 rounded-2xl flex items-center justify-center text-mantle group-hover:text-black mb-6 transition-colors">
                                        <Layers size={28} />
                                    </div>
                                    <h3 className="text-2xl font-clash text-white group-hover:text-black mb-2 transition-colors">Lender</h3>
                                    <p className="text-sm text-slate-400 group-hover:text-black/60 transition-colors">
                                        Earn institutional yields by funding real-world assets.
                                    </p>
                                </Link>

                                {/* Borrower Option */}
                                <Link href="/borrower/dashboard" className="group relative bg-[#0b0c15] hover:bg-purple-500 p-8 rounded-3xl transition-all duration-300 border border-white/5 hover:border-purple-500">
                                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity text-white">
                                        <ChevronRight size={24} />
                                    </div>
                                    <div className="w-14 h-14 bg-purple-500/10 group-hover:bg-white/20 rounded-2xl flex items-center justify-center text-purple-400 group-hover:text-white mb-6 transition-colors">
                                        <Briefcase size={28} />
                                    </div>
                                    <h3 className="text-2xl font-clash text-white mb-2">Borrower</h3>
                                    <p className="text-sm text-slate-400 group-hover:text-purple-100 transition-colors">
                                        Tokenize assets to access instant global liquidity.
                                    </p>
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}
