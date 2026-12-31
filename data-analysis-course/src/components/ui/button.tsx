import React from 'react'

export interface ButtonProps {
  variant?: 'default' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  children: React.ReactNode
  disabled?: boolean
}

export const Button = ({
  variant = 'default',
  size = 'md',
  onClick,
  children,
  disabled = false,
}: ButtonProps) => {
  const variantStyles = {
    default: 'bg-navy-600 text-white hover:bg-navy-700 dark:bg-navy-400 dark:hover:bg-navy-500',
    ghost: 'text-navy-600 hover:bg-navy-100 dark:hover:bg-navy-900',
    outline: 'border-2 border-navy-600 text-navy-600 hover:bg-navy-50 dark:hover:bg-navy-900 dark:text-navy-400',
  }

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  }

  const classes = [
    'inline-flex items-center justify-center rounded-md text-center transition-colors focus:outline-none focus:ring-2 focus:ring-navy-500 focus:ring-offset-2',
    variantStyles[variant],
    sizeStyles[size],
    disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
  ].join(' ')

  return (
    <button
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-disabled={disabled}
    >
      {children}
    </button>
  )
}