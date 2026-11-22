import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Ticket,
  PlusCircle,
  User,
  LogOut,
  X,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import logo from '../../assets/pinakin_logo_final.png'

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const navItems = [
    { name: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
    { name: 'Tickets', to: '/tickets', icon: Ticket, end: true },
    { name: 'Create Ticket', to: '/tickets/new', icon: PlusCircle },
    { name: 'Profile', to: '/profile', icon: User },
  ]

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-pinakin-500 text-white shadow-sm shadow-pinakin-900/30 font-semibold'
        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
    }`

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden transition-opacity"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col w-64 bg-slate-900 text-slate-100 border-r border-slate-800 transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header with Pinakin Logo */}
        <div className="flex items-center justify-between h-20 px-4 border-b border-slate-800 shrink-0 bg-slate-950/40">
          <NavLink to="/dashboard" className="flex items-center gap-2 overflow-hidden">
            <img
              src={logo}
              alt="Pinakin Technology"
              className="h-12 w-auto object-contain max-w-[170px]"
            />
          </NavLink>
          <button
            onClick={onClose}
            type="button"
            className="p-1.5 text-slate-400 hover:text-white lg:hidden rounded-lg hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 overflow-y-auto px-3.5 py-5 space-y-1">
          <div className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            Menu
          </div>
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={linkClass}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.name}</span>
              </NavLink>
            )
          })}
        </div>

        {/* Footer / User Profile Card */}
        <div className="p-3 border-t border-slate-800 shrink-0 bg-slate-950/30">
          <div className="flex items-center justify-between p-2 rounded-lg bg-slate-800/60">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="h-9 w-9 rounded-full bg-pinakin-500/20 text-pinakin-400 border border-pinakin-500/30 flex items-center justify-center font-semibold text-sm shrink-0">
                {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-white truncate leading-tight">
                  {user?.name || 'Client User'}
                </p>
                <p className="text-xs text-slate-400 truncate mt-0.5">
                  {user?.company || user?.email || 'Acme Corp'}
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              title="Sign Out"
              className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-700/60 rounded-md transition-colors"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
