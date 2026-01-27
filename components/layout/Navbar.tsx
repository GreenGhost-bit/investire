"use client"

import { Layers } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface NavbarProps {
    mode: "lender" | "borrower" | "public"
}

export default function Navbar({ mode }: NavbarProps) {
    const pathname = usePathname()
    const isLender = mode === "lender"
    const isPublic = mode === "public"

    // Public uses Lender's Mantle Green, Borrower uses Purple
    const accent = (isLender || isPublic) ? "bg-mantle" : "bg-purple-500"
    const textAccent = (isLender || isPublic) ? "text-slate-500" : "text-purple-300"
    const activeColor = (isLender || isPublic) ? "bg-mantle" : "bg-purple-400"
    const iconColor = (isLender || isPublic) ? "text-black" : "text-white"

    let links = []
    if (isLender) {
        links = [
            { name: "Dashboard", href: "/lender/dashboard" },
            { name: "Pools", href: "/lender/pools" },
            { name: "Portfolio", href: "/lender/investments" }
        ]
    } else if (mode === "borrower") {
        links = [
            { name: "Overview", href: "/borrower/dashboard" },
            { name: "Assets", href: "/borrower/assets" },
            { name: "Loans", href: "/borrower/loans" }
        ]
    } else {
        // Public / About Links
        links = [
            { name: "Home", href: "/" },
            { name: "Protocol", href: "/about" },
            { name: "Docs", href: "#" }, // Placeholder
        ]
    }

    return (
        <nav className="sticky top-0 z-50 px-8 py-6 border-b border-white/5 bg-obsidian/40 backdrop-blur-xl flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                <div className={`w-8 h-8 ${accent} rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.2)]`}>
                    <Layers className={iconColor} size={18} />
                </div>
                <span className="font-clash text-xl font-bold tracking-tight">
                    XARO <span className={`font-mono text-xs ml-2 ${textAccent}`}>{mode.toUpperCase()}</span>
                </span>
            </Link>
            <div className="flex items-center gap-6">
                <div className="hidden md:flex gap-6 text-sm font-mono text-slate-400">
                    {links.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`transition-colors ${pathname === link.href ? 'text-white' : 'hover:text-white'}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
                <div className="h-8 w-[1px] bg-white/10 mx-2" />
                {isPublic ? (
                    <Link href="/lender/dashboard" className="bg-white/10 hover:bg-white/20 px-6 py-2 rounded-full border border-white/5 text-xs font-mono transition-colors">
                        Launch App
                    </Link>
                ) : (
                    <div className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/5">
                        <div className={`w-2 h-2 rounded-full ${activeColor} animate-pulse`} />
                        <span className="font-mono text-xs">0x4F...892A</span>
                    </div>
                )}
            </div>
        </nav>
    )
}
