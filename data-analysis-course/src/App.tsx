import React, { useState, useRef, useEffect } from 'react'
import { PresentationMode } from './components/presentation/presentation-mode'
import { dataAnalysisModules } from './content/modules'
import { Button } from './components/ui/button'
import { Card } from './components/ui/card'
import { LessonPage } from './components/presentation/LessonPage'

interface Module {
  id: string
  title: string
  lessons: Lesson[]
}

interface Lesson {
  id: string
  title: string
  content?: React.ReactNode
}

export default function App() {
  const [activeModule, setActiveModule] = useState<Module>(dataAnalysisModules[0])
  const [activeLesson, setActiveLesson] = useState<Lesson>(activeModule.lessons[0])
  const [showPresentation, setShowPresentation] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const hideRef = useRef<number | null>(null)

  const handleModuleClick = (module: Module) => {
    setActiveModule(module)
    setActiveLesson(module.lessons[0])
    setShowPresentation(false)
  }

  const handleLessonClick = (lesson: Lesson) => {
    setActiveLesson(lesson)
    setShowPresentation(false)
  }

  useEffect(() => {
    const handleMouseMove = () => {
      setShowPresentation(true)
      if (hideRef.current != null) {
        clearTimeout(hideRef.current)
      }
      hideRef.current = setTimeout(() => {
        setShowPresentation(false)
      }, 3000)
    }

    document.addEventListener('mousemove', handleMouseMove)
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      if (hideRef.current != null) {
        clearTimeout(hideRef.current)
      }
    }
  }, [currentSlide])

  const nextSlide = () => {
    setCurrentSlide((prev) => Math.min(prev + 1, 99))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0))
  }

  return (
    <div className="min-h-screen bg-navy-50 dark:bg-navy-950">
      <header className="border-b border-navy-200 dark:border-navy-800 bg-white/90 dark:bg-navy-900/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg
              className="w-8 h-8 navy-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                style={{ strokeLinecap: 'round', strokeLinejoin: 'round' }}
                d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
              />
            </svg>
            <h1 className="text-xl font-bold tracking-tight navy-600 dark:text-navy-100">
              Data Analysis Course
            </h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Button variant="ghost" size="sm">
              Browse Modules
            </Button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {dataAnalysisModules.map((module: Module) => (
            <Card
              key={module.id}
              onClick={() => handleModuleClick(module)}
            >
              <div className="p-6 flex flex-col">
                <div className="w-12 h-12 rounded-md flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 navy-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      style={{ strokeLinecap: 'round', strokeLinejoin: 'round' }}
                      d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                    />
                  </svg>
                </div>
                <h3 className="font-semibold text-navy-600 mb-1">
                  {module.title}
                </h3>
                <p className="text-navy-500 text-sm leading-relaxed">
                  {module.lessons.length} lessons
                </p>
              </div>
            </Card>
          ))}
        </section>

        <section>
          <h2 className="font-semibold text-navy-600 mb-6">
            {activeModule.title}
          </h2>
          <div className="grid grid-cols-1 gap-6">
            {activeModule.lessons.map((lesson: Lesson) => (
              <Card
                key={lesson.id}
                className="p-5 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-navy-600">
                      {lesson.title}
                    </h3>
                    <p className="text-navy-500 text-sm mt-1">
                      {lesson.id}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLessonClick(lesson)}
                  >
                    View
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {activeLesson && (
          <div className="mt-8">
            <LessonPage lesson={activeLesson} />
          </div>
        )}
      </main>

      {showPresentation && (
        <PresentationMode
          onSlideChange={(slideIndex: number) => setCurrentSlide(slideIndex)}
          initialSlide={0}
        >
          <div className="p-6">
            <h2 className="font-semibold text-navy-600 mb-4">
              Presentation Mode
            </h2>
            <p className="text-navy-500">
              Slide {currentSlide + 1} of {activeModule.lessons.length}
            </p>
            <p className="text-navy-400 mb-6">
              This is where the selected lesson content would be presented
              in full-screen mode. Use arrow keys or click navigation controls
              to move between slides.
            </p>
            <div className="bg-navy-50 dark:bg-navy-900 rounded-lg p-4">
              <h3 className="font-medium mb-3">Key Concepts</h3>
              <ul className="list-disc list-inside text-navy-500 space-y-1">
                <li>Data analysis fundamentals</li>
                <li>Statistical methods</li>
                <li>Data visualization techniques</li>
              </ul>
            </div>
          </div>
        </PresentationMode>
      )}
    </div>
  )
}