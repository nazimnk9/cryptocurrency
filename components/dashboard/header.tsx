"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"

interface HeaderProps {
  title: string
  onSidebarToggle: () => void
}

export default function DashboardHeader({ title, onSidebarToggle }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false)

  return (
    <div className="dashboard-right-header-area d-flex align-items-center justify-content-between">
      <div className="page-info d-flex align-items-center">
        <div className="resize-icon" onClick={onSidebarToggle}>
          <i className="fa-solid fa-expand"></i>
        </div>
        <h5 className="page-title">{title}</h5>
      </div>

      <div className="dashboard-header-right">
        <div className="d-flex align-items-center dashboard-header-right-group">
          {/* USDT Balance */}
          <div className="text-btn d-flex align-items-center border-gradient">
            310 USDT
            <span>
              <Image src="/wallet-icon.png" alt="wallet" width={24} height={24} />
            </span>
          </div>

          {/* CRM Balance */}
          <div className="text-btn d-flex align-items-center border-gradient">
            300 CRM
            <span>
              <Image src="/wallet-icon.png" alt="wallet" width={24} height={24} />
            </span>
          </div>

          {/* Notifications */}
          <div className="notification-icon position-relative">
            <span>2+</span>
            <Image
              src="/notification-bell.png"
              alt="notifications"
              width={54}
              height={52}
              className="dropdown-toggle"
              onClick={() => setShowNotifications(!showNotifications)}
            />

            {showNotifications && (
              <ul className="dropdown notification-box" style={{ height: "303px" }}>
                <li>
                  <Image src="/notification-icon.png" alt="notification" width={35} height={35} />
                  <h6>
                    Order Shipped <b>(2h ago)</b>
                  </h6>
                  <p>Lorem ipsum dolor sit amet, consectetur adicing elit.</p>
                </li>
                <li>
                  <Image src="/notification-icon.png" alt="notification" width={35} height={35} />
                  <h6>
                    Order Shipped <b>(2h ago)</b>
                  </h6>
                  <p>Lorem ipsum dolor sit amet, consectetur adicing elit.</p>
                </li>
                <li>
                  <Link href="/notifications" className="gradient-btn-small">
                    Show All
                  </Link>
                </li>
              </ul>
            )}
          </div>

          {/* Profile */}
          <div className="profile-mini-icon">
            <Link href="/profile">
              <Image src="/diverse-user-avatars.png" alt="user" width={50} height={50} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
