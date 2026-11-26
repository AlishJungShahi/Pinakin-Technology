import React from 'react'

export default function Badge({
  children,
  variant = 'neutral',
  size = 'md',
  dot = false,
  pulse = false,
  className = '',
}) {
  const variants = {
    neutral: {
      badge: 'bg-slate-100 text-slate-700 border-slate-200/80',
      dot: 'bg-slate-400',
    },
    brand: {
      badge: 'bg-pinakin-50 text-pinakin-800 border-pinakin-200/90 shadow-2xs',
      dot: 'bg-pinakin-500',
    },
    success: {
      badge: 'bg-emerald-50 text-emerald-800 border-emerald-200/90 shadow-2xs',
      dot: 'bg-emerald-500',
    },
    warning: {
      badge: 'bg-amber-50 text-amber-900 border-amber-200/90 shadow-2xs',
      dot: 'bg-amber-500',
    },
    danger: {
      badge: 'bg-rose-50 text-rose-800 border-rose-200/90 shadow-2xs',
      dot: 'bg-rose-500',
    },
    info: {
      badge: 'bg-sky-50 text-sky-800 border-sky-200/90 shadow-2xs',
      dot: 'bg-sky-500',
    },
    purple: {
      badge: 'bg-purple-50 text-purple-800 border-purple-200/90 shadow-2xs',
      dot: 'bg-purple-500',
    },
  }

  const sizes = {
    sm: 'text-[11px] px-2 py-0.5',
    md: 'text-xs font-medium px-2.5 py-1',
    lg: 'text-xs font-semibold px-3 py-1.5',
  }

  const current = variants[variant] || variants.neutral

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium ${
        current.badge
      } ${sizes[size] || sizes.md} ${className}`}
    >
      {dot && (
        <span className="relative flex h-2 w-2 mr-1.5">
          {pulse && (
            <span
              className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${current.dot}`}
            />
          )}
          <span
            className={`relative inline-flex rounded-full h-2 w-2 ${current.dot}`}
          />
        </span>
      )}
      {children}
    </span>
  )
}
