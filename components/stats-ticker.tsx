"use client"

export function StatsTicker() {
  const stats = [
    { label: "TVL", value: "$1.2B" },
    { label: "Invoices Discounted", value: "4,500" },
    { label: "Active Dev Grants", value: "320" },
    { label: "Avg APY", value: "12.4%" },
  ]

  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-card/30 backdrop-blur-sm">
      <div className="ticker flex gap-16 py-6">
        {/* Duplicate stats for seamless loop */}
        {[...stats, ...stats, ...stats].map((stat, idx) => (
          <div key={idx} className="flex items-center gap-12 min-w-fit px-8">
            <div className="flex items-center gap-3">
              <span className="text-white/50 text-sm font-mono">{stat.label}:</span>
              <span className="font-mono text-2xl font-bold text-primary">{stat.value}</span>
            </div>
            <div className="w-px h-8 bg-white/10" />
          </div>
        ))}
      </div>
    </div>
  )
}
