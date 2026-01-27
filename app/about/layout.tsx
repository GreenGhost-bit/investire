import Navbar from "@/components/layout/Navbar"
import Background from "@/components/layout/Background"

export default function AboutLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen bg-obsidian text-white font-sans selection:bg-mantle/30">
            <Background mode="public" />
            <Navbar mode="public" />
            <main className="relative z-10 w-full">
                {children}
            </main>
        </div>
    )
}
