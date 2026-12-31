export interface CardProps {
  className?: string
  onClick?: () => void
  children?: React.ReactNode
}

export const Card = ({
  className,
  onClick,
  children,
}: CardProps) => {
  return (
    <div
      className={`rounded-lg border p-6 hover:shadow-lg transition-shadow cursor-pointer ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}