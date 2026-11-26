import React, { useState, useRef, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Menu,
  Bell,
  HelpCircle,
  LogOut,
  User,
  Ticket,
  CheckCheck,
  PhoneCall,
  ExternalLink,
  ChevronDown,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import logo from '../../assets/pinakin_logo_final.png'

export default function Navbar({ onToggleSidebar }) {
  const { user, logout } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const [showNotifications, setShowNotifications] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)
  const [showHelpModal, setShowHelpModal] = useState(false)

  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Ticket #TCK-1042 Updated',
      description: 'Pinakin Engineer posted a reply regarding the webhook fix.',
      time: '10 min ago',
      unread: true,
      link: '/tickets/TCK-1042',
    },
    {
      id: 2,
      title: 'Milestone Completed',
      description: 'Phase 2: Cloud Database Migration marked QA verified.',
      time: '1 hour ago',
      unread: true,
      link: '/dashboard',
    },
    {
      id: 3,
      title: 'Scheduled System Maintenance',
      description: 'Staging servers will undergo 15 min upgrade on Sunday.',
      time: '1 day ago',
      unread: false,
      link: '/dashboard',
    },
  ])

  const notifRef = useRef(null)
  const userMenuRef = useRef(null)

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false)
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const unreadCount = notifications.filter((n) => n.unread).length

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
    toast.info('All notifications marked as read.')
  }

  const handleLogout = () => {
    logout()
    toast.success('Signed out successfully.')
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-2xs">
      <div className="flex items-center gap-3">
        {/* Mobile menu button */}
        <button
          onClick={onToggleSidebar}
          type="button"
          className="p-2 text-slate-600 rounded-lg lg:hidden hover:bg-slate-100 hover:text-slate-900 focus:outline-none transition-colors"
          aria-label="Toggle navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Mobile Logo fallback */}
        <div className="lg:hidden flex items-center">
          <img src={logo} alt="Pinakin Logo" className="h-8 w-auto object-contain" />
        </div>

        {/* System Health / Status indicator */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-emerald-50/80 border border-emerald-200/60 rounded-full text-xs font-medium text-emerald-800">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>Support Desk Online</span>
        </div>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Help / Emergency Support */}
        <button
          type="button"
          onClick={() => setShowHelpModal(true)}
          title="Direct Support Desk"
          className="p-2 text-slate-500 hover:text-pinakin-600 hover:bg-pinakin-50/60 rounded-xl transition-all"
        >
          <HelpCircle className="h-5 w-5" />
        </button>

        {/* Notifications Dropdown */}
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setShowNotifications(!showNotifications)}
            title="Notifications"
            className="relative p-2 text-slate-500 hover:text-pinakin-600 hover:bg-pinakin-50/60 rounded-xl transition-all"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pinakin-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-pinakin-500 ring-2 ring-white" />
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="flex items-center justify-between px-4 py-3 bg-slate-50/80 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Notifications
                  </h4>
                  {unreadCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-pinakin-500 text-white">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllRead}
                    className="text-[11px] font-semibold text-pinakin-600 hover:text-pinakin-700 flex items-center gap-1"
                  >
                    <CheckCheck className="h-3 w-3" /> Mark all read
                  </button>
                )}
              </div>

              <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                {notifications.map((item) => (
                  <Link
                    key={item.id}
                    to={item.link}
                    onClick={() => setShowNotifications(false)}
                    className={`block p-3.5 hover:bg-slate-50 transition-colors ${
                      item.unread ? 'bg-amber-50/30' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h5 className="text-xs font-semibold text-slate-800">
                        {item.title}
                      </h5>
                      <span className="text-[10px] text-slate-400 shrink-0">
                        {item.time}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                      {item.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="h-6 w-px bg-slate-200 hidden sm:block mx-1" />

        {/* User Account Menu */}
        <div className="relative" ref={userMenuRef}>
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            type="button"
            className="flex items-center gap-2.5 p-1 rounded-xl hover:bg-slate-50 transition-colors group"
          >
            <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-pinakin-600 to-amber-400 text-white flex items-center justify-center font-bold text-xs shadow-xs group-hover:ring-2 group-hover:ring-pinakin-300 transition-all">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="hidden md:block text-left">
              <span className="block text-xs font-bold text-slate-800 leading-tight">
                {user?.name || 'Client'}
              </span>
              <span className="block text-[11px] text-slate-400 leading-tight">
                {user?.company || 'Organization'}
              </span>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400 hidden sm:block" />
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-2xl border border-slate-100 p-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
              <div className="px-3 py-2 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-800 truncate">
                  {user?.name || 'Client'}
                </p>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">
                  {user?.email || 'client@pinakintech.com'}
                </p>
              </div>

              <div className="py-1 space-y-0.5 text-xs">
                <Link
                  to="/profile"
                  onClick={() => setShowUserMenu(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100 font-medium transition-colors"
                >
                  <User className="h-4 w-4 text-slate-400" /> My Profile
                </Link>
                <Link
                  to="/tickets"
                  onClick={() => setShowUserMenu(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-700 hover:bg-slate-100 font-medium transition-colors"
                >
                  <Ticket className="h-4 w-4 text-slate-400" /> My Tickets
                </Link>
              </div>

              <div className="pt-1 border-t border-slate-100">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-rose-600 hover:bg-rose-50 font-medium text-xs transition-colors"
                >
                  <LogOut className="h-4 w-4" /> Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Support Direct Modal */}
      {showHelpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-100 p-6 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-pinakin-50 text-pinakin-600">
                  <PhoneCall className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">
                    Pinakin Dedicated Support
                  </h3>
                  <p className="text-xs text-slate-400">
                    Direct engineer contact for active clients
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowHelpModal(false)}
                className="text-slate-400 hover:text-slate-700 p-1"
              >
                &times;
              </button>
            </div>

            <div className="py-4 space-y-3 text-xs text-slate-600">
              <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                <p className="font-semibold text-slate-700">Dedicated Client Lead:</p>
                <p className="text-slate-900 font-medium">Rajiv Sharma (Solutions Architect)</p>
                <p className="text-pinakin-700">rajiv@pinakintech.com</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl space-y-1">
                <p className="font-semibold text-slate-700">Priority Hotline:</p>
                <p className="text-slate-900 font-mono font-medium">+1 (800) 555-PINAKIN (Ext. 402)</p>
                <p className="text-slate-400">Available Mon - Sat &bull; 9 AM - 8 PM EST</p>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setShowHelpModal(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-xs rounded-lg transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
