'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { LessonCard } from '@/components/lesson-card'
import { lessons } from '@/lib/lessons'
import { Code2, Zap, Shield, BookOpen, Cpu, AlertCircle } from 'lucide-react'

export default function Home() {
  // Get featured lessons (one from each topic and difficulty mix)
  const featuredLessons = lessons.slice(0, 3)

  const features = [
    {
      icon: Code2,
      title: 'Comprehensive Lessons',
      description: 'Learn Rust from fundamentals to advanced concepts with expert-curated content.',
    },
    {
      icon: Zap,
      title: 'Interactive Code Examples',
      description: 'Run and experiment with code examples directly in your browser.',
    },
    {
      icon: Cpu,
      title: 'Embedded Systems',
      description: 'Master microcontroller programming and real-time systems with Rust.',
    },
    {
      icon: Shield,
      title: 'Safe & Performant',
      description: 'Learn Rust&apos;s memory safety guarantees and performance advantages.',
    },
    {
      icon: BookOpen,
      title: 'Curated Resources',
      description: 'Access hand-picked books, documentation, and tools for your journey.',
    },
    {
      icon: AlertCircle,
      title: 'OOP Patterns',
      description: 'Discover how to apply object-oriented principles in Rust idiomatically.',
    },
  ]

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-20 pb-32">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary rounded-full blur-3xl" />
            <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-secondary rounded-full blur-3xl" />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 mb-6">
                <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                  Learn Rust & Embedded Systems
                </Badge>
              </div>

              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-foreground mb-6 leading-tight text-balance">
                Master <span className="text-primary">Rust</span> from the Ground Up
              </h1>

              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8 text-balance leading-relaxed">
                Learn Rust programming, object-oriented design patterns, and embedded systems development through comprehensive lessons, interactive code examples, and real-world projects.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/lessons">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    Start Learning
                  </Button>
                </Link>
                <Link href="/playground">
                  <Button size="lg" variant="outline" className="border-primary/30 text-primary hover:bg-primary/10">
                    Try Playground
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Why Choose Rust OOP?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Everything you need to become a proficient Rust developer
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Featured Lessons Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-4xl font-bold text-foreground mb-2">Featured Lessons</h2>
                <p className="text-lg text-muted-foreground">Start your learning journey</p>
              </div>
              <Link href="/lessons">
                <Button variant="outline" className="border-primary/30">
                  View All Lessons
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredLessons.map((lesson) => (
                <LessonCard key={lesson.id} lesson={lesson} />
              ))}
            </div>
          </div>
        </section>

        {/* Learning Paths Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">Learning Paths</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Choose your learning path based on your interests and experience level
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Rust Fundamentals',
                  description: 'Start from scratch and master the core concepts of Rust programming',
                  lessons: lessons.filter(l => l.topic === 'rust-basics').length,
                  color: 'from-primary to-primary/50',
                },
                {
                  title: 'OOP Patterns',
                  description: 'Learn object-oriented design patterns and apply them in Rust',
                  lessons: lessons.filter(l => l.topic === 'oop-patterns').length,
                  color: 'from-secondary to-secondary/50',
                },
                {
                  title: 'Embedded Systems',
                  description: 'Build microcontroller applications and real-time systems',
                  lessons: lessons.filter(l => l.topic === 'embedded-systems').length,
                  color: 'from-accent to-accent/50',
                },
              ].map((path, index) => (
                <Link key={index} href={`/lessons?topic=${['rust-basics', 'oop-patterns', 'embedded-systems'][index]}`}>
                  <Card className="p-8 h-full hover:shadow-lg transition-all hover:border-primary cursor-pointer">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${path.color} mb-4`} />
                    <h3 className="text-xl font-semibold text-foreground mb-2">{path.title}</h3>
                    <p className="text-muted-foreground mb-6">{path.description}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-primary font-semibold">{path.lessons} lessons</span>
                      <span className="text-muted-foreground">→</span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 to-secondary/10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-foreground mb-6">Ready to Master Rust OOP?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of developers learning Rust and building amazing embedded systems.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/lessons">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  Explore All Lessons
                </Button>
              </Link>
              <Link href="/about#contact">
                <Button size="lg" variant="outline" className="border-primary/30">
                  Get in Touch
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
