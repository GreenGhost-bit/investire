import Navbar from "@/components/layout/Navbar"
import Background from "@/components/layout/Background"

export default function LenderLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen bg-obsidian text-white font-sans selection:bg-mantle/30">
            <Background mode="lender" />
            <Navbar mode="lender" />
            <main className="relative z-10 max-w-7xl mx-auto px-8 py-12">
                {children}
            </main>
        </div>
    )
}
