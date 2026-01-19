'use client'

import { ReactNode } from 'react'

type Props = {
  open: boolean
  onClose: () => void
  children: ReactNode
}

export function Modal({ open, onClose, children }: Props) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
      />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 animate-[fadeIn_0.2s_ease-out]">
        {children}
      </div>
    </div>
  )
}
