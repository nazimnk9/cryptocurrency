export interface User {
  id: string
  username: string
  email: string
  walletAddress: string
  verificationLevel: number
  isVerified: boolean
}

export interface ECMBalance {
  current: number
  staked: number
  estimatedProfit: number
  purchased: number
  referralBonus: number
  milestoneBonus: number
}

export interface BatchLevel {
  id: string
  name: string
  icon: string
  isActive: boolean
  isUnlocked: boolean
  unlockCondition: string
}

export interface Transaction {
  id: string
  date: string
  name: string
  email: string
  phone: string
  uuId: string
  totalReferral: number
  status: "Active" | "Deactive"
}

export interface NotificationItem {
  id: string
  title: string
  message: string
  time: string
  isRead: boolean
}
