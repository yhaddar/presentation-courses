import React from 'react'

export interface CardProps {
  className?: string
  children: React.ReactNode
}

export const Card = ({ className, children }: CardProps) => {
  const baseClasses = 'rounded-lg border p-6'

  return (
    <div className={['flex', baseClasses, className].filter(Boolean).join(' ')}>{children}</div>
  )
}