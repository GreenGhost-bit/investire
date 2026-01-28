import { FC } from "react"
import { motion } from "framer-motion"

interface PageHeaderProps {
    title: string
    highlight: string
    description?: string
    accentColor?: string
}

export const PageHeader: FC<PageHeaderProps> = ({ title, highlight, description, accentColor = "text-mantle" }) => {
    return (
        <div className="mb-12">
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-5xl font-clash mb-2"
            >
                {title} <span className={`${accentColor} text-glow`}>{highlight}</span>
            </motion.h1>
            {description && <p className="text-slate-400 max-w-xl">{description}</p>}
        </div>
    )
}
