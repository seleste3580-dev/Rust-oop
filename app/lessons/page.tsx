'use client'

import { useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { LessonCard } from '@/components/lesson-card'
import { Button } from '@/components/ui/button'
import { lessons } from '@/lib/lessons'
import { TOPICS, DIFFICULTY_LEVELS, type LessonTopic, type DifficultyLevel } from '@/lib/types'

export default function LessonsPage() {
  const searchParams = useSearchParams()
  const topicParam = searchParams.get('topic') as LessonTopic | null
  const difficultyParam = searchParams.get('difficulty') as DifficultyLevel | null

  const [selectedTopic, setSelectedTopic] = useState<LessonTopic | null>(topicParam)
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | null>(difficultyParam)

  const filteredLessons = useMemo(() => {
    return lessons.filter((lesson) => {
      const matchesTopic = !selectedTopic || lesson.topic === selectedTopic
      const matchesDifficulty = !selectedDifficulty || lesson.difficulty === selectedDifficulty
      return matchesTopic && matchesDifficulty
    })
  }, [selectedTopic, selectedDifficulty])

  const topicKeys = Object.keys(TOPICS) as LessonTopic[]
  const difficultyKeys = Object.keys(DIFFICULTY_LEVELS) as DifficultyLevel[]

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* Header */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card/30 border-b border-border">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold text-foreground mb-2">All Lessons</h1>
            <p className="text-lg text-muted-foreground">
              {filteredLessons.length} lesson{filteredLessons.length !== 1 ? 's' : ''} available
            </p>
          </div>
        </section>

        {/* Filters and Content */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Filters Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 space-y-8">
                  {/* Topic Filter */}
                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wide">
                      Topics
                    </h3>
                    <div className="space-y-2">
                      <Button
                        variant={selectedTopic === null ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedTopic(null)}
                        className="w-full justify-start text-left"
                      >
                        All Topics
                      </Button>
                      {topicKeys.map((topic) => (
                        <Button
                          key={topic}
                          variant={selectedTopic === topic ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setSelectedTopic(topic)}
                          className="w-full justify-start text-left"
                        >
                          {TOPICS[topic]}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Difficulty Filter */}
                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wide">
                      Difficulty
                    </h3>
                    <div className="space-y-2">
                      <Button
                        variant={selectedDifficulty === null ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setSelectedDifficulty(null)}
                        className="w-full justify-start text-left"
                      >
                        All Levels
                      </Button>
                      {difficultyKeys.map((difficulty) => (
                        <Button
                          key={difficulty}
                          variant={selectedDifficulty === difficulty ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setSelectedDifficulty(difficulty)}
                          className="w-full justify-start text-left"
                        >
                          {DIFFICULTY_LEVELS[difficulty].label}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Clear Filters */}
                  {(selectedTopic || selectedDifficulty) && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedTopic(null)
                        setSelectedDifficulty(null)
                      }}
                      className="w-full text-primary"
                    >
                      Clear Filters
                    </Button>
                  )}
                </div>
              </div>

              {/* Lessons Grid */}
              <div className="lg:col-span-3">
                {filteredLessons.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredLessons.map((lesson) => (
                      <LessonCard key={lesson.id} lesson={lesson} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-lg text-muted-foreground mb-4">
                      No lessons match your filters.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setSelectedTopic(null)
                        setSelectedDifficulty(null)
                      }}
                    >
                      Clear Filters
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
