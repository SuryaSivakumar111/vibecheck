import { NavLink, useLocation } from 'react-router-dom'
import { useState } from 'react'
import {
  HiHome,
  HiMagnifyingGlass,
  HiDocumentArrowUp,
  HiChartBar,
  HiClock,
  HiInformationCircle,
  HiBars3,
  HiXMark,
} from 'react-icons/hi2'

const navItems = [
  { path: '/', label: 'Home', icon: HiHome },
  { path: '/analyze', label: 'Analyze Text', icon: HiMagnifyingGlass },
  { path: '/batch', label: 'Batch Analysis', icon: HiDocumentArrowUp },
  { path: '/dashboard', label: 'Dashboard', icon: HiChartBar },
  { path: '/history', label: 'History', icon: HiClock },
  { path: '/about', label: 'How It Works', icon: HiInformationCircle },
]

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  return (
    <>
      <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <HiXMark /> : <HiBars3 />}
      </button>

      {isOpen && <div className="sidebar-overlay" onClick={() => setIsOpen(false)} />}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">💗</div>
          <span className="sidebar-logo-text">VibeCheck</span>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
              onClick={() => setIsOpen(false)}
              end={item.path === '/'}
            >
              <span className="sidebar-link-icon">
                <item.icon />
              </span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p className="sidebar-footer-text">
            VibeCheck v1.0<br />
            AI-Powered Sentiment Analysis
          </p>
        </div>
      </aside>
    </>
  )
}

export default Sidebar
