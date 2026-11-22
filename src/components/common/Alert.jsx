import React from 'react'
import { AlertCircle, CheckCircle2, Info, XCircle } from 'lucide-react'

export default function Alert({
  type = 'info',
  title,
  message,
  onClose,
  className = '',
}) {
  const configs = {
    info: {
      bg: 'bg-sky-50 border-sky-200 text-sky-800',
      icon: <Info className="h-5 w-5 text-sky-600 shrink-0" />,
    },
    success: {
      bg: 'bg-emerald-50 border-emerald-200 text-emerald-800',
      icon: <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />,
    },
    warning: {
      bg: 'bg-amber-50 border-amber-200 text-amber-800',
      icon: <AlertCircle className="h-5 w-5 text-amber-600 shrink-0" />,
    },
    danger: {
      bg: 'bg-rose-50 border-rose-200 text-rose-800',
      icon: <XCircle className="h-5 w-5 text-rose-600 shrink-0" />,
    },
  }

  const current = configs[type] || configs.info

  return (
    <div
      className={`flex items-start gap-3 p-4 rounded-lg border ${current.bg} ${className}`}
      role="alert"
    >
      {current.icon}
      <div className="flex-1 text-sm">
        {title && <h4 className="font-semibold mb-0.5">{title}</h4>}
        {message && <p>{message}</p>}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          type="button"
          className="text-slate-400 hover:text-slate-600 p-0.5 -mr-1"
        >
          <span className="sr-only">Dismiss</span>
          &times;
        </button>
      )}
    </div>
  )
}
