import React from 'react'
import { Menu, Bell, HelpCircle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import logo from '../../assets/pinakin_logo_final.png'

export default function Navbar({ onToggleSidebar }) {
  const { user } = useAuth()

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8 bg-white border-b border-slate-200 shadow-xs">
      <div className="flex items-center gap-3">
        {/* Mobile menu button */}
        <button
          onClick={onToggleSidebar}
          type="button"
          className="p-2 text-slate-600 rounded-lg lg:hidden hover:bg-slate-100 focus:outline-none"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Mobile Logo fallback */}
        <div className="lg:hidden flex items-center">
          <img src={logo} alt="Pinakin Logo" className="h-8 w-auto object-contain" />
        </div>

        <div className="hidden sm:block">
          <h2 className="text-sm font-medium text-slate-500">
            Welcome back,{' '}
            <span className="font-semibold text-slate-800">
              {user?.name || 'Client'}
            </span>
          </h2>
        </div>
      </div>

      {/* Header Actions */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          title="Support Helpdesk"
          className="p-2 text-slate-500 hover:text-pinakin-600 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <HelpCircle className="h-5 w-5" />
        </button>

        <button
          type="button"
          title="Notifications"
          className="relative p-2 text-slate-500 hover:text-pinakin-600 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-pinakin-500 ring-2 ring-white" />
        </button>

        <div className="h-6 w-px bg-slate-200 hidden sm:block mx-1" />

        <div className="flex items-center gap-2.5 pl-1">
          <div className="h-8 w-8 rounded-full bg-pinakin-500 text-white flex items-center justify-center font-semibold text-xs shadow-sm">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="hidden md:block text-left">
            <span className="block text-xs font-semibold text-slate-800 leading-tight">
              {user?.name || 'Client'}
            </span>
            <span className="block text-[11px] text-slate-400 leading-tight">
              {user?.role || 'Client Member'}
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}
