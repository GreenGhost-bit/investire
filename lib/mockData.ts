import { Globe, Zap, Shield, Wallet, TrendingUp, DollarSign } from "lucide-react"
import { Pool, Investment, Asset, Loan, Stat, Transaction, Repayment } from "./types"

export const pools: Pool[] = [
    { name: "Global Trade Fin I", apy: "12.4%", tvl: "$5.2M", type: "Invoice", icon: Globe, duration: "90 Days" },
    { name: "Silicon Valley Debt", apy: "18.2%", tvl: "$2.1M", type: "Venture", icon: Zap, duration: "3 Years" },
    { name: "US Gov T-Bills", apy: "05.8%", tvl: "$15.5M", type: "Treasury", icon: Shield, duration: "Liquid" },
    { name: "Real Estate Inc", apy: "09.5%", tvl: "$8.4M", type: "Property", icon: Globe, duration: "5 Years" },
    { name: "Logistics Fleet", apy: "11.1%", tvl: "$3.3M", type: "Equipment", icon: Zap, duration: "2 Years" },
    { name: "Agri-Tech Yield", apy: "14.5%", tvl: "$1.2M", type: "Commodities", icon: Globe, duration: "6 Months" },
]

export const investments: Investment[] = [
    { name: "Invoice Alpha Pool", date: "Oct 24, 2024", principal: "50,000 USDC", val: "52,450 USDC", apy: "+12.4%", status: "Accruing" },
    { name: "Tech Ventures Equity", date: "Sep 12, 2024", principal: "25,000 USDT", val: "28,200 USDT", apy: "+18.2%", status: "Accruing" },
    { name: "Smart Bonds Ser. A", date: "Jan 10, 2025", principal: "10,000 DAI", val: "10,050 DAI", apy: "+5.8%", status: "Locked" },
]

export const assets: Asset[] = [
    { name: "Warehouse Logistics Center", id: "RWA-7721", val: "$1,200,000", type: "Real Estate", status: "Tokenized" },
    { name: "Q4 Supply Invoices", id: "INV-9920", val: "$450,000", type: "Invoice", status: "Tokenized" },
    { name: "Fleet Expansion Series", id: "EQ-8812", val: "$880,000", type: "Equipment", status: "Pending" },
    { name: "Patent IP Bundle", id: "IP-2231", val: "$2,100,000", type: "Intellectual Property", status: "Verifying" },
]

export const loans: Loan[] = [
    { id: "LOAN-1024", name: "Series A Extension", amount: "$500,000", balance: "$320,000", progress: 36, rate: "8.5% APR", nextPay: "Oct 12", status: "Active" },
    { id: "LOAN-1029", name: "Inventory Financing Q4", amount: "$150,000", balance: "$145,000", progress: 3, rate: "11.2% APR", nextPay: "Sep 28", status: "Active" },
]

export const lenderStats: Stat[] = [
    { label: "Total Value Locked", value: "$4,281,902.55", trend: "+12.4%", icon: Wallet },
    { label: "Net APY (Weighted)", value: "14.82%", trend: "+2.1%", icon: TrendingUp },
    { label: "Total Earnings", value: "$156,200.00", trend: "+$4,200 today", icon: DollarSign },
]

export const borrowerStats: Stat[] = [
    { label: "Active Loans", value: "$1,250,000", sub: "3 Active Lines" },
    { label: "Collateral Value", value: "$2,800,000", sub: "14 Assets Tokenized" },
    { label: "Health Factor", value: "2.15", sub: "Low Risk", color: "text-green-400" },
    { label: "Used Credit", value: "45%", sub: "$1.5M Available" },
]

export const recentDeployments: Transaction[] = [
    { id: "1", asset: "Invoice Pool A", type: "Trade Finance", amount: "50,000 USDC", time: "2h ago", status: "Active" },
    { id: "2", asset: "Tech Ventures Fund", type: "Equity", amount: "25,000 USDT", time: "5h ago", status: "Active" },
    { id: "3", asset: "US Treasury Bill", type: "Bonds", amount: "100,000 DAI", time: "1d ago", status: "Settled" },
]

export const upcomingRepayments: Repayment[] = [
    { id: "LN-2024-001", amount: "12,500 USDC", due: "In 3 Days", status: "Due Soon" },
    { id: "LN-2024-004", amount: "4,200 DAI", due: "In 12 Days", status: "Upcoming" },
]
