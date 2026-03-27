'use client'

import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Cog, Users, Target, Zap } from 'lucide-react'

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* Hero */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/30 border-b border-border">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-bold text-foreground mb-6">About Seleste Technologies</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We&apos;re dedicated to empowering developers to master Rust and build incredible embedded systems. Our mission is to make advanced programming education accessible, practical, and engaging.
            </p>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              <Card className="p-8 text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Our Mission</h3>
                <p className="text-muted-foreground text-sm">
                  Make Rust education accessible and practical for developers at all levels.
                </p>
              </Card>

              <Card className="p-8 text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Performance</h3>
                <p className="text-muted-foreground text-sm">
                  Create high-quality content optimized for learning efficiency and retention.
                </p>
              </Card>

              <Card className="p-8 text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Community</h3>
                <p className="text-muted-foreground text-sm">
                  Build a supportive community of developers passionate about systems programming.
                </p>
              </Card>

              <Card className="p-8 text-center">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Cog className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Innovation</h3>
                <p className="text-muted-foreground text-sm">
                  Stay current with the latest Rust features and embedded systems trends.
                </p>
              </Card>
            </div>

            {/* What We Offer */}
            <div className="mb-16">
              <h2 className="text-3xl font-bold text-foreground mb-8">What We Offer</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Comprehensive Curriculum</h3>
                  <p className="text-muted-foreground mb-4">
                    Our carefully structured curriculum covers Rust fundamentals, object-oriented design patterns, and embedded systems programming. Each lesson is crafted to build upon previous knowledge and provide practical, hands-on experience.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Interactive Learning</h3>
                  <p className="text-muted-foreground mb-4">
                    Write and run code directly in your browser with our interactive playground. Experiment with concepts, test your understanding, and get immediate feedback on your code.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Expert Resources</h3>
                  <p className="text-muted-foreground mb-4">
                    Access a curated collection of books, documentation, tools, and courses. We&apos;ve gathered the best learning materials from across the Rust ecosystem.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">Real-World Focus</h3>
                  <p className="text-muted-foreground mb-4">
                    All lessons are designed with real-world applications in mind. Learn concepts that directly apply to building production systems and embedded applications.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/30" id="contact">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Get in Touch</h2>
            <p className="text-center text-muted-foreground mb-8">
              Have questions or feedback? We&apos;d love to hear from you. Drop us a message and we&apos;ll get back to you as soon as possible.
            </p>

            <Card className="p-8">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Name
                    </label>
                    <Input
                      type="text"
                      placeholder="Your name"
                      className="w-full bg-background border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email
                    </label>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full bg-background border-border"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Subject
                  </label>
                  <Input
                    type="text"
                    placeholder="What is this about?"
                    className="w-full bg-background border-border"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Message
                  </label>
                  <Textarea
                    placeholder="Tell us what you think..."
                    className="w-full h-32 bg-background border-border resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  size="lg"
                >
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Built With Modern Tech</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              {[
                'Next.js',
                'React',
                'TypeScript',
                'Tailwind CSS',
                'Rust',
                'Vercel',
                'UI Components',
                'Modern Web APIs',
              ].map((tech) => (
                <Card key={tech} className="p-4">
                  <p className="text-foreground font-medium">{tech}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
