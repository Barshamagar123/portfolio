import { useState } from 'react'
import { inputStyles } from '../../styles/components'
import { colors, fonts, radius, motion } from '../../styles/theme'

interface Props {
  value: string[]
  onChange: (tags: string[]) => void
  suggestions?: string[]
  placeholder?: string
}

export default function TagsInput({
  value,
  onChange,
  suggestions = [],
  placeholder = 'Add tag...',
}: Props) {
  const [input, setInput] = useState('')

  function addTag(tag: string) {
    const trimmed = tag.trim()
    if (!trimmed) return
    if (value.some((t) => t.toLowerCase() === trimmed.toLowerCase())) return
    onChange([...value, trimmed])
    setInput('')
  }

  function removeTag(tag: string) {
    onChange(value.filter((t) => t !== tag))
  }

  const availableSuggestions = suggestions.filter(
    (s) => !value.some((v) => v.toLowerCase() === s.toLowerCase())
  )

  return (
    <div>
      {/* Current tags */}
      {value.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-2">
          {value.map((tag) => (
            <span
              key={tag}
              className={`inline-flex items-center gap-1 px-2.5 py-1 text-[12px] bg-[#F5F4EF] border border-[#D8D7CF] ${radius.sm}`}
            >
              {tag}
              <button
                type="button"
                onClick={() => removeTag(tag)}
                className="text-[#777870] hover:text-[#C84444]"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Input */}
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault()
            addTag(input)
          }
        }}
        placeholder={placeholder}
        className={inputStyles.base}
      />

      {/* Suggestions */}
      {availableSuggestions.length > 0 && (
        <div className="mt-2">
          <p className={`text-[11px] ${colors.textSubtle} mb-1.5`}>
            Suggestions (click to add)
          </p>
          <div className="flex flex-wrap gap-1.5">
            {availableSuggestions.slice(0, 10).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => addTag(s)}
                className={`text-[11px] px-2 py-1 bg-white border border-[#D8D7CF] ${radius.sm} hover:border-[#171816] hover:bg-[#F5F4EF] ${motion.fast}`}
              >
                + {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}