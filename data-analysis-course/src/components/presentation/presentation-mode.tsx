import React, { useState, useEffect, useRef } from 'react'

export const PresentationMode = ({
  children,
  onSlideChange,
  initialSlide = 0,
}: {
  children: React.ReactNode
  onSlideChange?: (slideIndex: number) => void
  initialSlide?: number
}) => {
  const [isPresentation, setIsPresentation] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(initialSlide)
  const [showControls, setShowControls] = useState(false)
  const hideRef = useRef<number | null>(null)

  const handleKeyDown = (e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowRight':
      case ' ':
        setCurrentSlide((prev) => Math.min(prev + 1, 99))
        break
      case 'ArrowLeft':
        setCurrentSlide((prev) => Math.max(prev - 1, 0))
        break
      case 'Escape':
        setIsPresentation(false)
        break
    }
  }

  // Count children as slides
  const totalSlides = React.Children.count(children as React.ReactNode[])

  // Show controls on mouse move
  useEffect(() => {
    const handleMouseMove = () => {
      setShowControls(true)
      if (hideRef.current != null) {
        clearTimeout(hideRef.current)
      }
      hideRef.current = setTimeout(() => {
        setShowControls(false)
      }, 3000)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('keydown', handleKeyDown)
      if (hideRef.current != null) {
        clearTimeout(hideRef.current)
      }
    }
  }, [currentSlide])

  // Auto-hide controls when not presenting
  useEffect(() => {
    if (!isPresentation) {
      setShowControls(false)
    }
  }, [isPresentation])

  const nextSlide = () => {
    setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1))
    onSlideChange?.(currentSlide)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0))
    onSlideChange?.(currentSlide)
  }

  if (!isPresentation) {
    return <>{children}</>
  }

  return (
    <div
      onKeyDown={(e) => handleKeyDown(e as unknown as KeyboardEvent)}
      style={{
        userSelect: 'none',
        WebkitTapHighlightColor: 'transparent',
        background: 'white',
      }}
    >
      {/* Slide content area */}
      <div style={{ padding: '2rem', margin: '2rem auto', maxWidth: '800px' }}>
        {children}
      </div>

      {/* Progress bar - always visible at bottom */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        background: showControls || isPresentation ? 'navy-600' : 'transparent',
        height: '1px', transition: 'all 300ms ease-out'
      }} />

      {/* Slide counter */}
      {showControls && (
        <div style={{
          position: 'fixed', left: 4, bottom: 4, fontSize: '0.75rem', color: 'navy-500'
        }}>
          Slide {currentSlide + 1} of {totalSlides || 1}
        </div>
      )}

      {/* Navigation controls */}
      {showControls && (
        <div style={{
          position: 'fixed', right: 4, bottom: 4, display: 'flex', gap: '0.5rem'
        }}>
          <button
            onClick={prevSlide}
            style={{
              width: '32px', height: '32px', borderRadius: '50%',
              background: 'navy-100', color: 'navy-600', border: 'none',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
            aria-label="Previous slide"
          >
            <svg
              style={{ width: '16px', height: '16px' }}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path
                style={{ strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            style={{
              width: '32px', height: '32px', borderRadius: '50%',
              background: 'navy-100', color: 'navy-600', border: 'none',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}
            aria-label="Next slide"
          >
            <svg
              style={{ width: '16px', height: '16px' }}
              fill="none" stroke="currentColor" viewBox="0 0 24 24"
            >
              <path
                style={{ strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}