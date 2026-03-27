'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CodeExample } from '@/lib/types'
import { Copy, Check } from 'lucide-react'

interface CodeDisplayProps {
  example: CodeExample
}

export function CodeDisplay({ example }: CodeDisplayProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(example.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  // Simple syntax highlighting for Rust code
  const highlightedCode = example.code
    .split('\n')
    .map((line) => {
      let highlighted = line
      // Keywords
      const keywords = ['fn', 'let', 'mut', 'struct', 'impl', 'trait', 'pub', 'use', 'if', 'else', 'match', 'for', 'while', 'loop', 'return', 'async', 'await']
      keywords.forEach((keyword) => {
        const regex = new RegExp(`\\b${keyword}\\b`, 'g')
        highlighted = highlighted.replace(regex, `<span class="text-secondary">${keyword}</span>`)
      })

      // Strings
      highlighted = highlighted.replace(/"[^"]*"/g, (match) => `<span class="text-accent">${match}</span>`)

      // Comments
      highlighted = highlighted.replace(/\/\/.*$/g, (match) => `<span class="text-muted-foreground">${match}</span>`)

      return highlighted
    })
    .join('\n')

  return (
    <Card className="overflow-hidden mb-6">
      <div className="bg-[#1e1e1e] dark:bg-[#0d1117] p-4">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              {example.language}
            </div>
            {example.title && (
              <div className="text-sm text-muted-foreground">
                — {example.title}
              </div>
            )}
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={copyToClipboard}
            className="text-muted-foreground hover:text-foreground"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </>
            )}
          </Button>
        </div>

        <pre className="text-sm text-foreground font-mono overflow-x-auto">
          <code dangerouslySetInnerHTML={{ __html: highlightedCode }} />
        </pre>
      </div>

      {example.description && (
        <div className="px-4 py-3 bg-card border-t border-border">
          <p className="text-sm text-muted-foreground">{example.description}</p>
        </div>
      )}
    </Card>
  )
}
