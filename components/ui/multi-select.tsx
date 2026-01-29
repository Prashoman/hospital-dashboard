import * as React from "react"
import { X, ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface MultiSelectProps {
  value: string[]
  onChange: (value: string[]) => void
  options: { value: string; label: string }[]
  placeholder?: string
  disabled?: boolean
  className?: string
}

const MultiSelect = React.forwardRef<HTMLDivElement, MultiSelectProps>(
  (
    {
      value,
      onChange,
      options,
      placeholder = "Select items...",
      disabled,
      className,
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false)

    const selectedOptions = options.filter((opt) => value.includes(opt.value))

    const handleSelect = (optionValue: string) => {
      const newValue = value.includes(optionValue)
        ? value.filter((v) => v !== optionValue)
        : [...value, optionValue]
      onChange(newValue)
    }

    const handleRemove = (optionValue: string, e: React.MouseEvent) => {
      e.stopPropagation()
      onChange(value.filter((v) => v !== optionValue))
    }

    return (
      <div
        ref={ref}
        className={cn("relative", className)}
      >
        <div className="flex h-10 min-h-10 w-full flex-wrap items-center gap-1 rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 focus-visible:ring-offset-2">
          {value.length > 0 ? (
            selectedOptions.map((opt) => (
              <div
                key={opt.value}
                className="flex items-center gap-1 rounded bg-secondary px-2 py-1 text-sm"
              >
                <span>{opt.label}</span>
                <button
                  onClick={(e) => handleRemove(opt.value, e)}
                  className="hover:text-destructive"
                  type="button"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))
          ) : (
            <span className="text-muted-foreground">{placeholder}</span>
          )}
          <button
            onClick={() => !disabled && setOpen(!open)}
            disabled={disabled}
            className="ml-auto h-5 w-5 shrink-0"
            type="button"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>

        {open && !disabled && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
            />
            <div className="absolute top-full left-0 right-0 z-50 mt-2 max-h-60 overflow-y-auto rounded-md border bg-background shadow-md">
              {options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    handleSelect(option.value)
                  }}
                  className={cn(
                    "w-full px-3 py-2 text-left text-sm hover:bg-accent",
                    value.includes(option.value)
                      ? "bg-accent font-medium"
                      : ""
                  )}
                  type="button"
                >
                  <div className="flex items-center gap-2">
                    <div
                      className={cn(
                        "h-4 w-4 rounded border",
                        value.includes(option.value)
                          ? "bg-primary border-primary"
                          : ""
                      )}
                    />
                    {option.label}
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    )
  }
)
MultiSelect.displayName = "MultiSelect"

export { MultiSelect }
