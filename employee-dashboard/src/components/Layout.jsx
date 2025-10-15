import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { FiUser, FiDollarSign, FiCreditCard, FiClock, FiCalendar, FiMenu } from 'react-icons/fi'

const navItems = [
  { to: '/profile', label: 'Profile', Icon: FiUser },
  { to: '/salary', label: 'Salary', Icon: FiDollarSign },
  { to: '/loans', label: 'Loans', Icon: FiCreditCard },
  { to: '/timesheet', label: 'Timesheet', Icon: FiClock },
  { to: '/leave', label: 'Leave', Icon: FiCalendar },
]

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <div className="app-shell">
      <aside className={`sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="brand">Employee Dashboard</div>
        <nav className="nav">
          {navItems.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setIsSidebarOpen(false)}
            >
              <Icon className="nav-icon" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="main">
        <header className="topbar">
          <button aria-label="Toggle navigation" className="icon-button" onClick={() => setIsSidebarOpen((v) => !v)}>
            <FiMenu />
          </button>
          <div className="topbar-title">Employee Dashboard</div>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
