
import { type LucideIcon } from "lucide-react"

export interface Pool {
    name: string
    apy: string
    tvl: string
    type: string
    icon: LucideIcon
    duration: string
}

export interface Investment {
    name: string
    date: string
    principal: string
    val: string
    apy: string
    status: "Accruing" | "Locked" | "Settled"
}

export interface Asset {
    name: string
    id: string
    val: string
    type: string
    status: "Tokenized" | "Pending" | "Verifying"
}

export interface Loan {
    id: string
    name: string
    amount: string
    balance: string
    progress: number
    rate: string
    nextPay: string
    status: "Active" | "Closed" | "Defaulted"
}

export interface Stat {
    label: string
    value: string
    trend?: string
    sub?: string
    color?: string
    icon?: LucideIcon
}

export interface Transaction {
    id: string; // Add ID
    asset: string;
    type: string;
    amount: string;
    time: string;
    status: string;
}

export interface Repayment {
    id: string;
    amount: string;
    due: string;
    status: "Due Soon" | "Upcoming";
}
