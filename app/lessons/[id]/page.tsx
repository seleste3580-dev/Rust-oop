import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CodeDisplay } from '@/components/code-display'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { lessons } from '@/lib/lessons'
import { TOPICS, DIFFICULTY_LEVELS } from '@/lib/types'
import { Clock, ArrowLeft, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

interface LessonDetailPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function LessonDetailPage({ params }: LessonDetailPageProps) {
  const { id } = await params
  const lesson = lessons.find((l) => l.id === id)

  if (!lesson) {
    notFound()
  }

  const topicLabel = TOPICS[lesson.topic]
  const difficultyInfo = DIFFICULTY_LEVELS[lesson.difficulty]

  // Find next and previous lessons
  const currentIndex = lessons.findIndex((l) => l.id === params.id)
  const previousLesson = currentIndex > 0 ? lessons[currentIndex - 1] : null
  const nextLesson = currentIndex < lessons.length - 1 ? lessons[currentIndex + 1] : null

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* Header */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card/30 border-b border-border">
          <div className="max-w-4xl mx-auto">
            <Link href="/lessons" className="flex items-center gap-2 text-primary hover:underline mb-6">
              <ArrowLeft className="w-4 h-4" />
              Back to Lessons
            </Link>

            <div className="flex flex-wrap gap-3 mb-4">
              <Badge variant="secondary">{topicLabel}</Badge>
              <Badge className={`${difficultyInfo.color}`}>{difficultyInfo.label}</Badge>
            </div>

            <h1 className="text-4xl font-bold text-foreground mb-4">{lesson.title}</h1>
            <p className="text-lg text-muted-foreground mb-6">{lesson.description}</p>

            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{lesson.duration} minutes</span>
              </div>
              <div>
                <span>{lesson.codeExamples.length} code example{lesson.codeExamples.length !== 1 ? 's' : ''}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            {/* Main Content */}
            <div className="prose dark:prose-invert max-w-none mb-12">
              <div className="prose-headings:text-foreground prose-p:text-foreground prose-strong:text-foreground">
                <p className="text-lg leading-relaxed text-muted-foreground mb-8">
                  {lesson.content}
                </p>
              </div>
            </div>

            {/* Code Examples */}
            {lesson.codeExamples.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-foreground mb-8">Code Examples</h2>
                <div className="space-y-6">
                  {lesson.codeExamples.map((example) => (
                    <CodeDisplay key={example.id} example={example} />
                  ))}
                </div>
              </div>
            )}

            {/* Prerequisites */}
            {lesson.prerequisites && lesson.prerequisites.length > 0 && (
              <div className="mb-12 p-6 bg-card/50 border border-border rounded-lg">
                <h3 className="text-lg font-semibold text-foreground mb-4">Prerequisites</h3>
                <ul className="space-y-2">
                  {lesson.prerequisites.map((prereq, index) => (
                    <li key={index} className="text-muted-foreground flex items-center gap-2">
                      <span className="w-2 h-2 bg-primary rounded-full" />
                      {prereq}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Navigation */}
            <div className="border-t border-border pt-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {previousLesson ? (
                  <Link href={`/lessons/${previousLesson.id}`}>
                    <Button variant="outline" className="w-full justify-between h-auto p-4">
                      <div className="text-left">
                        <div className="text-xs text-muted-foreground mb-1">Previous Lesson</div>
                        <div className="font-semibold text-foreground line-clamp-2">
                          {previousLesson.title}
                        </div>
                      </div>
                      <ArrowLeft className="w-4 h-4 flex-shrink-0" />
                    </Button>
                  </Link>
                ) : (
                  <div />
                )}

                {nextLesson ? (
                  <Link href={`/lessons/${nextLesson.id}`}>
                    <Button variant="outline" className="w-full justify-between h-auto p-4">
                      <div className="text-left">
                        <div className="text-xs text-muted-foreground mb-1">Next Lesson</div>
                        <div className="font-semibold text-foreground line-clamp-2">
                          {nextLesson.title}
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 flex-shrink-0" />
                    </Button>
                  </Link>
                ) : (
                  <div />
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
