import React from 'react'

export default function Loader({ size = 'md', text = 'Loading...' }) {
  const sizes = {
    sm: 'h-4 w-4 border-2',
    md: 'h-8 w-8 border-3',
    lg: 'h-12 w-12 border-4',
  }

  return (
    <div className="flex flex-col items-center justify-center py-12 gap-3">
      <div
        className={`animate-spin rounded-full border-pinakin-500 border-t-transparent ${
          sizes[size] || sizes.md
        }`}
      />
      {text && <p className="text-xs font-medium text-slate-500">{text}</p>}
    </div>
  )
}
