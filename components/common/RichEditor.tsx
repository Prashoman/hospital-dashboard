"use client"

import React, { useRef } from "react"
import {
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Quote,
  Heading1,
  Heading2,
} from "lucide-react"

import { Button } from "@/components/ui/button"

type RichEditorProps = {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  disabled?: boolean
}

export default function RichEditor({
  value,
  onChange,
  placeholder = "Write something...",
  disabled,
}: RichEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const insertMarkdown = (before: string, after: string = "") => {
    if (!textareaRef.current) return

    const start = textareaRef.current.selectionStart
    const end = textareaRef.current.selectionEnd
    const selectedText = value.substring(start, end)
    const newText =
      value.substring(0, start) +
      before +
      selectedText +
      after +
      value.substring(end)

    onChange(newText)

    setTimeout(() => {
      if (textareaRef.current) {
        const newPos = start + before.length
        textareaRef.current.focus()
        textareaRef.current.setSelectionRange(newPos, newPos + selectedText.length)
      }
    }, 0)
  }

  const formatMarkdown = (format: string) => {
    switch (format) {
      case "bold":
        insertMarkdown("**", "**")
        break
      case "italic":
        insertMarkdown("*", "*")
        break
      case "underline":
        insertMarkdown("<u>", "</u>")
        break
      case "h1":
        insertMarkdown("# ", "")
        break
      case "h2":
        insertMarkdown("## ", "")
        break
      case "quote":
        insertMarkdown("> ", "")
        break
      case "bullet":
        insertMarkdown("• ", "")
        break
      case "number":
        insertMarkdown("1. ", "")
        break
      default:
        break
    }
  }

  return (
    <div className="space-y-2 rounded-lg border bg-background p-3">
      <div className="flex flex-wrap gap-1 border-b pb-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => formatMarkdown("bold")}
          disabled={disabled}
          className="h-8 w-8"
          title="Bold"
        >
          <Bold className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => formatMarkdown("italic")}
          disabled={disabled}
          className="h-8 w-8"
          title="Italic"
        >
          <Italic className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => formatMarkdown("underline")}
          disabled={disabled}
          className="h-8 w-8"
          title="Underline"
        >
          <Underline className="h-4 w-4" />
        </Button>

        <div className="mx-1 border-l border-border" />

        <Button
          variant="ghost"
          size="icon"
          onClick={() => formatMarkdown("h1")}
          disabled={disabled}
          className="h-8 w-8"
          title="Heading 1"
        >
          <Heading1 className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => formatMarkdown("h2")}
          disabled={disabled}
          className="h-8 w-8"
          title="Heading 2"
        >
          <Heading2 className="h-4 w-4" />
        </Button>

        <div className="mx-1 border-l border-border" />

        <Button
          variant="ghost"
          size="icon"
          onClick={() => formatMarkdown("bullet")}
          disabled={disabled}
          className="h-8 w-8"
          title="Bullet List"
        >
          <List className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => formatMarkdown("number")}
          disabled={disabled}
          className="h-8 w-8"
          title="Numbered List"
        >
          <ListOrdered className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => formatMarkdown("quote")}
          disabled={disabled}
          className="h-8 w-8"
          title="Quote"
        >
          <Quote className="h-4 w-4" />
        </Button>
      </div>

      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className="min-h-40 w-full resize-none rounded border-0 bg-muted/30 p-2 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:bg-muted/50 disabled:cursor-not-allowed disabled:opacity-50"
      />

      <p className="text-xs text-muted-foreground">
        Supports markdown formatting: **bold**, *italic*, # headings, quotes, • bullets, etc.
      </p>
    </div>
  )
}
