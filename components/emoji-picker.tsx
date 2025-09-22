"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ChevronDown } from "lucide-react"

const allEmojis = [
  "🏆",
  "🥇",
  "🥈",
  "🥉",
  "👑",
  "💎",
  "⭐",
  "🌟",
  "✨",
  "🎯",
  "🏃‍♂️",
  "🏃‍♀️",
  "💪",
  "🏋️‍♂️",
  "🚴‍♂️",
  "🏊‍♂️",
  "⚽",
  "🏀",
  "🎾",
  "🏐",
  "🎓",
  "📚",
  "📖",
  "✏️",
  "🔬",
  "🧪",
  "🔭",
  "🧬",
  "⚗️",
  "🧮",
  "💻",
  "🖥️",
  "📱",
  "⌨️",
  "🖱️",
  "💾",
  "🔌",
  "🎮",
  "🕹️",
  "📡",
  "💼",
  "📈",
  "💰",
  "💵",
  "🏢",
  "📊",
  "📋",
  "📝",
  "❤️",
  "🧘‍♂️",
  "🧘‍♀️",
  "🌱",
  "🍎",
  "💊",
  "🏥",
  "🩺",
  "💉",
  "🦷",
  "🎨",
  "🖌️",
  "🎭",
  "🎵",
  "🎸",
  "🎹",
  "📷",
  "🎬",
  "🎪",
  "✈️",
  "🗺️",
  "🏔️",
  "🏖️",
  "🚗",
  "🚂",
  "🚢",
  "🏕️",
  "🗽",
  "🏰",
  "👥",
  "💑",
  "👨‍👩‍👧‍👦",
  "🏠",
  "🎉",
  "🎊",
  "💝",
  "🤝",
  "👫",
  "👪",
  "🌳",
  "🌸",
  "🌺",
  "🦋",
  "🐝",
  "🌞",
  "🌙",
  "🌈",
  "🍀",
]

interface EmojiPickerProps {
  value: string
  onChange: (emoji: string) => void
}

export function EmojiPicker({ value, onChange }: EmojiPickerProps) {
  const [open, setOpen] = useState(false)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          onClick={() => setOpen((prev: boolean) => !prev)}
          variant="outline"
          className="w-full justify-start text-left font-normal bg-transparent relative z-10 pointer-events-auto"
          aria-haspopup="dialog"
          aria-expanded={open}
        >
          <span className="text-xl mr-2">{value}</span>
          Выбрать эмодзи
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0 z-50" align="start" sideOffset={5}>
        <ScrollArea className="h-64" onWheel={(e) => e.stopPropagation()} style={{ scrollBehavior: "smooth" }}>
          <div className="p-4">
            <div className="grid grid-cols-8 gap-1 p-1">
              {allEmojis.map((emoji, index) => (
                <Button
                  key={`${emoji}-${index}`}
                  variant="ghost"
                  size="sm"
                  className="h-10 w-10 p-0 hover:bg-accent/50 flex items-center justify-center"
                  onClick={() => {
                    onChange(emoji)
                    setOpen(false)
                  }}
                >
                  <span className="text-2xl leading-none">{emoji}</span>
                </Button>
              ))}
            </div>
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  )
}
