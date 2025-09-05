"use client"

import Link from "next/link"

import type React from "react"

import { useState } from "react"
import Sidebar from "./sidebar"
import DashboardHeader from "./header"

interface DashboardLayoutProps {
  children: React.ReactNode
  title: string
}

export default function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  return (
    <div className="dashboard-main-area">
      {/* Background ellipses */}
      <div className="ellipse ellipse1"></div>
      <div className="ellipse ellipse2"></div>
      <div className="ellipse ellipse3"></div>

      <div className="dashboard-area d-flex align-items-start">
        <Sidebar isCollapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

        <div className="dashboard-right">
          <DashboardHeader title={title} onSidebarToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

          <div className="dashboard-body mt30">{children}</div>
        </div>
      </div>

      {/* Copyright */}
      <div className="copyright-box d-flex align-items-center justify-content-center">
        <p className="gradient-color">Current Version 1.0</p>
        <p>
          &copy; 2025{" "}
          <Link href="/" className="gradient-color">
            Developed By Mycoinpoll
          </Link>
        </p>
      </div>
    </div>
  )
}
