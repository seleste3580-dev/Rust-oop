export type LessonTopic = 'rust-basics' | 'oop-patterns' | 'embedded-systems'
export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced'

export interface CodeExample {
  id: string
  language: string
  title: string
  code: string
  description?: string
}

export interface Lesson {
  id: string
  title: string
  description: string
  topic: LessonTopic
  difficulty: DifficultyLevel
  duration: number // in minutes
  content: string
  codeExamples: CodeExample[]
  prerequisites?: string[]
  nextLesson?: string
}

export interface Resource {
  id: string
  title: string
  type: 'book' | 'video' | 'documentation' | 'tool' | 'course'
  url: string
  description: string
  topic?: LessonTopic
}

export const TOPICS: Record<LessonTopic, string> = {
  'rust-basics': 'Rust Fundamentals',
  'oop-patterns': 'OOP Patterns',
  'embedded-systems': 'Embedded Systems',
}

export const DIFFICULTY_LEVELS: Record<DifficultyLevel, { label: string; color: string }> = {
  beginner: { label: 'Beginner', color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200' },
  intermediate: { label: 'Intermediate', color: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200' },
  advanced: { label: 'Advanced', color: 'bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200' },
}
