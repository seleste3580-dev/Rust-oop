'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Play, Copy, RotateCcw, ExternalLink } from 'lucide-react'

export default function PlaygroundPage() {
  const [code, setCode] = useState(`fn main() {
    let x = 5;
    let y = {
        let x = 3;
        x + 1
    };

    println!("x is: {}", x);
    println!("y is: {}", y);
}`)

  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(false)

  const runCode = async () => {
    setLoading(true)
    setOutput('Compiling...')
    
    try {
      // Using the Rust Playground API
      const response = await fetch('https://play.rust-lang.org/execute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          code,
          edition: '2021',
          crate_type: 'bin',
          tests: false,
          backtrace: false,
        }),
      })

      if (!response.ok) {
        setOutput('Error: Could not execute code. Please try again.')
        return
      }

      const data = await response.json()
      setOutput(data.stdout || data.stderr || 'Program executed successfully!')
    } catch (error) {
      setOutput('Error: Unable to run code. Please ensure you have an internet connection.')
      console.error('Error running code:', error)
    } finally {
      setLoading(false)
    }
  }

  const resetCode = () => {
    setCode(`fn main() {
    let x = 5;
    let y = {
        let x = 3;
        x + 1
    };

    println!("x is: {}", x);
    println!("y is: {}", y);
}`)
    setOutput('')
  }

  const copyCode = () => {
    navigator.clipboard.writeText(code)
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* Header */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card/30 border-b border-border">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl font-bold text-foreground mb-4">Rust Playground</h1>
            <p className="text-lg text-muted-foreground mb-4">
              Write and execute Rust code directly in your browser. Experiment, learn, and test your Rust skills.
            </p>
            <a
              href="https://play.rust-lang.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:underline"
            >
              Full Playground <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </section>

        {/* Playground */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Editor */}
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-semibold text-foreground">Code Editor</h2>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={copyCode}
                      className="text-muted-foreground"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={resetCode}
                      className="text-muted-foreground"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <Card className="overflow-hidden">
                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full h-96 p-4 bg-[#1e1e1e] text-foreground font-mono text-sm resize-none focus:outline-none focus:ring-0 border-0"
                    spellCheck="false"
                  />
                </Card>

                <Button
                  onClick={runCode}
                  disabled={loading}
                  className="w-full mt-4 bg-primary hover:bg-primary/90 text-primary-foreground"
                  size="lg"
                >
                  <Play className="w-4 h-4 mr-2" />
                  {loading ? 'Running...' : 'Run Code'}
                </Button>
              </div>

              {/* Output */}
              <div>
                <h2 className="text-lg font-semibold text-foreground mb-4">Output</h2>
                <Card className="overflow-hidden">
                  <pre className="w-full h-96 p-4 bg-[#1e1e1e] text-foreground font-mono text-sm overflow-auto">
                    <code>{output || 'Output will appear here...'}</code>
                  </pre>
                </Card>

                <div className="mt-4 p-4 bg-card/50 border border-border rounded-lg">
                  <h3 className="text-sm font-semibold text-foreground mb-2">Tips:</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Write Rust code and click "Run Code" to execute it</li>
                    <li>• Use `println!()` to display output</li>
                    <li>• Experiment with different code snippets</li>
                    <li>• Visit the full playground for more features</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Examples */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-card/30">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-8">Quick Examples</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  title: 'Hello, World!',
                  code: 'fn main() {\n    println!("Hello, world!");\n}',
                },
                {
                  title: 'Variables',
                  code: 'fn main() {\n    let mut x = 5;\n    x = 6;\n    println!("x is: {}", x);\n}',
                },
                {
                  title: 'Functions',
                  code: 'fn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nfn main() {\n    println!("Result: {}", add(5, 3));\n}',
                },
                {
                  title: 'Ownership',
                  code: 'fn main() {\n    let s1 = String::from("hello");\n    let s2 = s1;\n    println!("{}", s2);\n}',
                },
                {
                  title: 'Pattern Matching',
                  code: 'fn main() {\n    let num = 5;\n    match num {\n        1..=3 => println!("Small"),\n        4..=6 => println!("Medium"),\n        _ => println!("Large"),\n    }\n}',
                },
                {
                  title: 'Structs',
                  code: 'struct Point {\n    x: i32,\n    y: i32,\n}\n\nfn main() {\n    let p = Point { x: 0, y: 7 };\n    println!("({}, {})", p.x, p.y);\n}',
                },
              ].map((example, index) => (
                <Card
                  key={index}
                  className="p-4 cursor-pointer hover:shadow-lg transition-shadow"
                  onClick={() => setCode(example.code)}
                >
                  <h3 className="font-semibold text-foreground mb-2">{example.title}</h3>
                  <p className="text-xs text-muted-foreground">Click to load example</p>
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
