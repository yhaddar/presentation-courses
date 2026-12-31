import React from 'react'

interface Lesson {
  id: string
  title: string
  content?: React.ReactNode
}

export const LessonPage = ({ lesson }: { lesson: Lesson }) => {
  return (
    <div className="prose max-w-none">
      <h1 className="text-2xl font-bold text-navy-600 mb-6">{lesson.title}</h1>
      {lesson.content ? (
        <div className="mb-8">
          {lesson.content}
        </div>
      ) : (
        <p className="text-navy-500">
          Lesson {lesson.id}: Content would be rendered here.
        </p>
      )}
    </div>
  )
}