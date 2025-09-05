"use client"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface SidebarProps {
  isCollapsed: boolean
  onToggle: () => void
}

export default function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const pathname = usePathname()

  const menuItems = [
    {
      href: "/dashboard",
      icon: "/dashboard-icon.png",
      label: "User Dashboard",
      isActive: pathname === "/dashboard",
    },
    {
      href: "/transactions",
      icon: "/transaction-icon.png",
      label: "Transactions",
      isActive: pathname === "/transactions",
    },
    {
      href: "/ico",
      icon: "/ico-icon.jpg",
      label: "ICO",
      isActive: pathname === "/ico",
    },
    {
      href: "/referral",
      icon: "/referral-icon.png",
      label: "Referral User",
      isActive: pathname === "/referral",
    },
  ]

  return (
    <div className={`dashboard-left position-relative ${isCollapsed ? "" : "menu-icon-show"}`}>
      {/* Logo */}
      <div className="logo mb40">
        <Link href="/dashboard">
          <Image src="/mycoinpoll-logo.jpg" alt="Mycoinpoll" width={220} height={32} className="w-100" />
        </Link>
      </div>

      {/* Small Logo for collapsed state */}
      <div className="logo2 mb40">
        <Link href="/dashboard">
          <Image src="/small-logo.png" alt="Logo" width={40} height={40} className="w-100" />
        </Link>
      </div>

      {/* Navigation Menu */}
      <div className="dashboard-left-menu">
        <ul>
          {menuItems.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={item.isActive ? "menu-active-bg" : ""}>
                <Image src={item.icon || "/placeholder.svg"} alt={item.label} width={20} height={20} />
                <span className="left-menu-text">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
