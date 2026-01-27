interface BackgroundProps {
    mode: "lender" | "borrower" | "public";
}

export default function Background({ mode }: BackgroundProps) {
    if (mode === "lender" || mode === "public") {
        return (
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-mantle/5 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/5 blur-[100px] rounded-full" />
            </div>
        )
    }
    return (
        <div className="fixed inset-0 pointer-events-none z-0">
            <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-500/10 blur-[120px] rounded-full animate-pulse" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-500/10 blur-[100px] rounded-full" />
        </div>
    )
}
