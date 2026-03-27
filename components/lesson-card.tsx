'use client'

import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Lesson, TOPICS, DIFFICULTY_LEVELS } from '@/lib/types'
import { Clock, ArrowRight } from 'lucide-react'

interface LessonCardProps {
  lesson: Lesson
}

export function LessonCard({ lesson }: LessonCardProps) {
  const topicLabel = TOPICS[lesson.topic]
  const difficultyInfo = DIFFICULTY_LEVELS[lesson.difficulty]

  return (
    <Card className="flex flex-col hover:shadow-lg transition-shadow duration-300 h-full">
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">
              {lesson.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {lesson.description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4 mt-auto">
          <Badge variant="secondary" className="text-xs">
            {topicLabel}
          </Badge>
          <Badge className={`text-xs ${difficultyInfo.color}`}>
            {difficultyInfo.label}
          </Badge>
        </div>

        <div className="flex items-center justify-between text-sm text-muted-foreground mb-4 border-t border-border pt-4">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{lesson.duration} min</span>
          </div>
          <span className="text-xs">
            {lesson.codeExamples.length} example{lesson.codeExamples.length !== 1 ? 's' : ''}
          </span>
        </div>

        <Link href={`/lessons/${lesson.id}`} className="w-full">
          <Button
            variant="outline"
            size="sm"
            className="w-full text-primary border-primary hover:bg-primary/10"
          >
            View Lesson
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </div>
    </Card>
  )
}
