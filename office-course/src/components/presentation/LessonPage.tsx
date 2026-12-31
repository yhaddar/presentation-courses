import React from 'react'

type LessonProps = {
  lesson: {
    id: string
    title: string
    content: string
    exercises?: Array<{
      id: string
      title: string
      description: string
    }>
  }
  onSlideChange?: (slideIndex: number) => void
}

export const LessonPage = ({ lesson, onSlideChange }: LessonProps) => {
  return (
    <div className="p-6">
      <h2 className="font-semibold text-navy-600 mb-4 border-b navy-200 pb-3">
        {lesson.title}
      </h2>

      <div className="prose max-w-none text-navy-600 dark:text-navy-100">
        {lesson.content}
      </div>

      {lesson.exercises && lesson.exercises.length > 0 && (
        <div className="mt-8 p-5 bg-navy-50 dark:bg-navy-900 rounded-lg">
          <h3 className="font-medium mb-3 text-navy-600">Exercices</h3>
          <ol className="list-decimal list-inside text-navy-500 space-y-2">
            {lesson.exercises.map((exercise) => (
              <li key={exercise.id} className="mb-2">
                <strong>{exercise.title}</strong>: {exercise.description}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}