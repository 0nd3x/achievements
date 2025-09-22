"use client"

import type React from "react"
import type { Achievement } from "@/components/achievements-client-page"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MoreHorizontal, Edit, Trash2, Calendar, Zap } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { EmojiPicker } from "@/components/emoji-picker"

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
]

interface AchievementCardProps {
  achievement: Achievement
  onDelete: (id: string) => void
  onEdit: (id: string, data: any) => void
}

export function AchievementCard({ achievement, onDelete, onEdit }: AchievementCardProps) {
  const [editOpen, setEditOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [formData, setFormData] = useState({
    title: achievement.title,
    description: achievement.description,
    icon: achievement.icon,
    category: achievement.category,
    date: achievement.date,
    completed: achievement.completed,
    xp: achievement.xp || 100,
  })

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault()
    onEdit(achievement.id, formData)
    setEditOpen(false)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ru-RU", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const daysSince = Math.floor((Date.now() - new Date(achievement.date).getTime()) / (1000 * 60 * 60 * 24))

  return (
    <>
      <Card className="group hover:shadow-lg transition-all duration-200 bg-card border-border hover:border-accent/30">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <div className="text-2xl p-2 rounded-lg bg-accent/10 border border-accent/20 flex-shrink-0">
                {achievement.icon}
              </div>
              <div className="min-w-0 flex-1">
                <CardTitle className="text-base leading-tight text-balance">{achievement.title}</CardTitle>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <Badge
                    variant="secondary"
                    className="text-xs bg-accent/10 border-accent/20 text-foreground max-w-[140px] overflow-hidden text-ellipsis whitespace-nowrap text-left"
                    title={achievement.category}
                  >
                    <span className="block truncate text-left">{achievement.category}</span>
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-xs border-primary/30 text-primary bg-primary/5 flex-shrink-0"
                  >
                    <Zap className="w-3 h-3 mr-1" />+{achievement.xp || 100} XP
                  </Badge>
                </div>
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 flex-shrink-0 hover:bg-accent/20"
                  type="button"
                >
                  <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="bg-card/95 backdrop-blur-sm border-border/50 shadow-lg z-50"
                sideOffset={5}
              >
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditOpen(true);
                  }}
                  className="cursor-pointer"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Редактировать
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(achievement.id);
                  }}
                  className="text-destructive cursor-pointer"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Удалить
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          {achievement.description && (
            <CardDescription className="text-sm leading-relaxed mb-3 text-pretty">
              {achievement.description}
            </CardDescription>
          )}
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="w-3 h-3" />
              {formatDate(achievement.date)}
            </div>
            <div className="text-accent font-medium">{daysSince === 0 ? "Сегодня" : `${daysSince} дн. назад`}</div>
          </div>
        </CardContent>
      </Card>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="sm:max-w-[500px] bg-card/95 backdrop-blur-sm border-accent/20">
          <DialogHeader>
            <DialogTitle className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Редактировать достижение
            </DialogTitle>
            <DialogDescription>Внесите изменения в ваше достижение</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleEdit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="edit-title">Название</Label>
              <Input
                id="edit-title"
                value={formData.title}
                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-description">Описание</Label>
              <Textarea
                id="edit-description"
                value={formData.description}
                onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-icon">Иконка</Label>
                <EmojiPicker
                  value={formData.icon}
                  onChange={(emoji) => setFormData((prev) => ({ ...prev, icon: emoji }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-category">Категория</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, category: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categoryOptions.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-date">Дата достижения</Label>
                <Input
                  id="edit-date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-xp">Опыт за достижение</Label>
                <Input
                  id="edit-xp"
                  type="number"
                  min="10"
                  max="1000"
                  step="10"
                  value={formData.xp}
                  onChange={(e) => setFormData((prev) => ({ ...prev, xp: Number.parseInt(e.target.value) || 100 }))}
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => setEditOpen(false)}>
                Отмена
              </Button>
              <Button
                type="submit"
                className="bg-gradient-to-r from-accent to-primary hover:from-accent/90 hover:to-primary/90"
              >
                Сохранить изменения
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}
