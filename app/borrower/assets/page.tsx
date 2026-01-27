"use client"

import { motion } from "framer-motion"
import { assets } from "@/lib/mockData"
import AssetCard from "@/components/borrower/AssetCard"
import { PageHeader } from "@/components/layout/PageHeader"

export default function BorrowerAssets() {
    return (
        <>
            <div className="flex items-end justify-between mb-12">
                <PageHeader
                    title="My"
                    highlight="Assets"
                    accentColor="text-purple-400"
                />
                <button className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-xl font-bold text-sm transition-colors shadow-lg shadow-purple-900/20 mb-12">
                    + Tokenize Asset
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {assets.map((asset, i) => (
                    <AssetCard key={i} asset={asset} delay={i * 0.1} />
                ))}
            </div>
        </>
    )
}
