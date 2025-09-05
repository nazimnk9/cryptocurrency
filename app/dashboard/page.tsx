import DashboardLayout from "@/components/dashboard/layout"
import UserInfoCard from "@/components/dashboard/user-info-card"
import BalanceCards from "@/components/dashboard/balance-cards"
import type { User, ECMBalance } from "@/types/dashboard"

// Mock data - replace with actual API calls
const mockUser: User = {
  id: "1",
  username: "hello12345",
  email: "user@example.com",
  walletAddress: "0x73fCA0F1b86701ABb3De296C5B6B1b4bA1Ca2F9b",
  verificationLevel: 1,
  isVerified: true,
}

const mockBalance: ECMBalance = {
  current: 45345,
  staked: 24500,
  estimatedProfit: 2400,
  purchased: 24500,
  referralBonus: 2400,
  milestoneBonus: 3210,
}

export default function DashboardPage() {
  return (
    <DashboardLayout title="User Management">
      <div className="dashboard-box">
        <UserInfoCard user={mockUser} />
        <BalanceCards balance={mockBalance} />
      </div>
    </DashboardLayout>
  )
}
