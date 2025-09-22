"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { EmojiPicker } from "@/components/emoji-picker"
import type { Achievement } from "@/app/page"

const categoryOptions = [
  "Спорт и фитнес",
  "Карьера и бизнес",
  "Образование и наука",
  "Здоровье и велнес",
  "Путешествия и приключения",
  "Творчество и искусство",
  "Отношения и семья",
  "Финансы и инвестиции",
  "Личностный рост",
  "Хобби и увлечения",
  "Технологии и IT",
  "Исследования и эксперименты",
  "Саморазвитие",
  "Духовность и медитация",
  "Волонтерство и помощь",
  "Языки и культура",
  "Другое",
]

interface AddAchievementDialogProps {
  children: React.ReactNode
  onAdd: (achievement: Omit<Achievement, "id">) => void
  customCategories?: string[]
  onAddCategory?: (category: string) => void
}

export function AddAchievementDialog({
  children,
  onAdd,
  customCategories = [],
  onAddCategory,
}: AddAchievementDialogProps) {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    icon: "🏆",
    category: "",
    date: new Date().toISOString().split("T")[0],
    xp: 100,
  })
  const [newCategory, setNewCategory] = useState("")
  const [showNewCategoryInput, setShowNewCategoryInput] = useState(false)

  const allCategories = [...categoryOptions, ...customCategories].filter(
    (cat, index, arr) => arr.indexOf(cat) === index,
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title || !formData.category) return

    onAdd({
      ...formData,
      completed: true,
    })

    setFormData({
      title: "",
      description: "",
      icon: "🏆",
      category: "",
      date: new Date().toISOString().split("T")[0],
      xp: 100,
    })
    setOpen(false)
  }

  const handleAddNewCategory = () => {
    if (newCategory.trim() && onAddCategory) {
      onAddCategory(newCategory.trim())
      setFormData((prev) => ({ ...prev, category: newCategory.trim() }))
      setNewCategory("")
      setShowNewCategoryInput(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[500px] bg-card/95 backdrop-blur-sm border-accent/20">
        <DialogHeader>
          <DialogTitle className="text-xl bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
            Новое достижение
          </DialogTitle>
          <DialogDescription>Добавьте свой успех в коллекцию достижений</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Название достижения</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="Например: Освоил новый навык программирования"
              required
              className="border-accent/20 focus:border-accent"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Описание</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Расскажите подробнее о своем достижении..."
              rows={3}
              className="border-accent/20 focus:border-accent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="icon">Иконка</Label>
              <EmojiPicker
                value={formData.icon}
                onChange={(emoji) => setFormData((prev) => ({ ...prev, icon: emoji }))}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Категория</Label>
              {showNewCategoryInput ? (
                <div className="flex gap-2">
                  <Input
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    placeholder="Новая категория"
                    className="border-accent/20 focus:border-accent"
                  />
                  <Button type="button" size="sm" onClick={handleAddNewCategory}>
                    ✓
                  </Button>
                  <Button type="button" size="sm" variant="outline" onClick={() => setShowNewCategoryInput(false)}>
                    ✕
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Select
                    value={formData.category}
                    onValueChange={(value) => {
                      if (value === "add-new") {
                        setShowNewCategoryInput(true)
                      } else {
                        setFormData((prev) => ({ ...prev, category: value }))
                      }
                    }}
                  >
                    <SelectTrigger className="border-accent/20">
                      <SelectValue placeholder="Выберите категорию" />
                    </SelectTrigger>
                    <SelectContent>
                      {allCategories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                      <SelectItem value="add-new" className="text-accent">
                        + Добавить новую категорию
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Дата достижения</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                required
                className="border-accent/20 focus:border-accent"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="xp">Опыт за достижение</Label>
              <Input
                id="xp"
                type="number"
                min="10"
                max="1000"
                step="10"
                value={formData.xp}
                onChange={(e) => setFormData((prev) => ({ ...prev, xp: Number.parseInt(e.target.value) || 100 }))}
                className="border-accent/20 focus:border-accent"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Отмена
            </Button>
            <Button
              type="submit"
              className="bg-gradient-to-r from-accent to-primary hover:from-accent/90 hover:to-primary/90"
            >
              Добавить достижение
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
