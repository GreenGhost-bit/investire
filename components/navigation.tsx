"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Navigation() {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)

  const menuItems = [
    { label: "Home", href: "/" },
    { label: "Discover", href: "#discover" },
    { label: "Community", href: "#community" },
    { label: "Contact", href: "#contact" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[60px] glass">
      <div className="container mx-auto h-full flex items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg" />
          <span className="font-heading text-xl font-bold text-white">Liquidity</span>
        </Link>

        <div className="flex items-center gap-8">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="relative text-sm text-white/80 hover:text-white transition-colors"
              onMouseEnter={() => setHoveredItem(item.label)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              {item.label}
              {hoveredItem === item.label && (
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full" />
              )}
            </a>
          ))}
        </div>

        <Link href="/dapp">
          <Button className="shimmer bg-transparent border-2 border-primary text-primary hover:bg-primary/10 font-medium">
            Launch App
          </Button>
        </Link>
      </div>
    </nav>
  )
}
