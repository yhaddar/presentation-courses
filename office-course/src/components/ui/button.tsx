export interface ButtonProps {
  variant?: 'default' | 'secondary' | 'ghost'
  size?: 'sm' | 'default' | 'lg'
  disabled?: boolean
  onClick?: () => void
  className?: string
  children?: React.ReactNode
}

export const Button = ({
  variant = 'default',
  size = 'default',
  disabled = false,
  onClick,
  className,
  children,
}: ButtonProps) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-navy-500'

  let bgClass = ''
  let textClass = ''
  let borderClass = 'navy-200'

  if (variant === 'default') {
    bgClass = 'navy-600'
    textClass = 'white'
    borderClass = 'navy-600'
  } else if (variant === 'secondary') {
    bgClass = 'white'
    textClass = 'navy-600'
    borderClass = 'navy-200'
  } else if (variant === 'ghost') {
    bgClass = 'transparent'
    textClass = 'navy-600'
    borderClass = 'navy-200'
  }

  let sizeClass = ''
  if (size === 'sm') {
    sizeClass = 'h-8 py-1 px-3'
  } else if (size === 'lg') {
    sizeClass = 'h-10 py-2 px-6'
  } else {
    sizeClass = 'h-9 py-2 px-4'
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} bg-${bgClass} text-${textClass} border border-${borderClass} hover:bg-navy-700 dark:hover:bg-navy-400 ${sizeClass} ${className}`}
    >
      {children}
    </button>
  )
}