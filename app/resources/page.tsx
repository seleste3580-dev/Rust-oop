'use client'

import { useState, useMemo } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { resources } from '@/lib/resources'
import { TOPICS, type LessonTopic } from '@/lib/types'
import { ExternalLink, BookOpen, Video, FileText, Wrench, BookMarked } from 'lucide-react'

export default function ResourcesPage() {
  const [selectedTopic, setSelectedTopic] = useState<LessonTopic | null>(null)

  const filteredResources = useMemo(() => {
    return resources.filter((resource) => {
      if (!selectedTopic) return true
      return resource.topic === selectedTopic
    })
  }, [selectedTopic])

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'book':
        return <BookOpen className="w-5 h-5" />
      case 'video':
        return <Video className="w-5 h-5" />
      case 'documentation':
        return <FileText className="w-5 h-5" />
      case 'tool':
        return <Wrench className="w-5 h-5" />
      case 'course':
        return <BookMarked className="w-5 h-5" />
      default:
        return <FileText className="w-5 h-5" />
    }
  }

  const getTypeLabel = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1)
  }

  const topicKeys = Object.keys(TOPICS) as LessonTopic[]

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* Header */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card/30 border-b border-border">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold text-foreground mb-4">Learning Resources</h1>
            <p className="text-lg text-muted-foreground">
              Curated collection of books, documentation, tools, and courses for Rust and embedded systems development.
            </p>
          </div>
        </section>

        {/* Filters and Content */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Topic Filter */}
            <div className="mb-12">
              <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wide">
                Filter by Topic
              </h3>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={selectedTopic === null ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedTopic(null)}
                  className="text-sm"
                >
                  All Resources
                </Button>
                {topicKeys.map((topic) => (
                  <Button
                    key={topic}
                    variant={selectedTopic === topic ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setSelectedTopic(topic)}
                    className="text-sm"
                  >
                    {TOPICS[topic]}
                  </Button>
                ))}
              </div>
            </div>

            {/* Resources Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource) => (
                <Card
                  key={resource.id}
                  className="p-6 hover:shadow-lg transition-shadow flex flex-col h-full"
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                      {getResourceIcon(resource.type)}
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {getTypeLabel(resource.type)}
                    </Badge>
                  </div>

                  <h3 className="text-lg font-semibold text-foreground mb-2 flex-1">
                    {resource.title}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-4 flex-1">
                    {resource.description}
                  </p>

                  {resource.topic && (
                    <div className="mb-4">
                      <Badge variant="outline" className="text-xs">
                        {TOPICS[resource.topic]}
                      </Badge>
                    </div>
                  )}

                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full text-primary border-primary/20 hover:bg-primary/10"
                    >
                      Visit Resource
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </a>
                </Card>
              ))}
            </div>

            {filteredResources.length === 0 && (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">
                  No resources found for the selected topic.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Additional Info */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card/30">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-8">How to Use These Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">Books</h3>
                <p className="text-muted-foreground">
                  Deep-dive learning materials and comprehensive guides for Rust and systems programming.
                </p>
              </Card>
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">Documentation</h3>
                <p className="text-muted-foreground">
                  Official documentation and API references for Rust standard library and tools.
                </p>
              </Card>
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">Tools & Courses</h3>
                <p className="text-muted-foreground">
                  Practical tools for development and structured courses for guided learning paths.
                </p>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
