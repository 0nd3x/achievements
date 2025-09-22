"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Plus, Trophy, Gamepad2, Settings } from "lucide-react"
import { AddAchievementDialog } from "@/components/add-achievement-dialog"
import { AchievementCard } from "@/components/achievement-card"
import { FilterControls } from "@/components/filter-controls"
import { ThemeToggle } from "@/components/theme-toggle"
import { ExportImportControls } from "@/components/export-import-controls"
import { LevelSystem } from "@/components/level-system"
import { useLocalStorage } from "@/hooks/use-local-storage"

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  category: string
  date: string
  completed: boolean
  xp: number
}

const defaultAchievements: Achievement[] = [
  {
    id: "1",
    title: "Первый марафон",
    description: "Пробежал свой первый марафон за 4 часа 15 минут",
    icon: "🏃‍♂️",
    category: "Спорт",
    date: "2024-03-15",
    completed: true,
    xp: 100,
  },
  {
    id: "2",
    title: "Изучил новый язык",
    description: "Достиг уровня B2 в английском языке",
    icon: "🗣️",
    category: "Образование",
    date: "2024-01-20",
    completed: true,
    xp: 100,
  },
  {
    id: "3",
    title: "Повышение на работе",
    description: "Получил повышение до Senior Developer",
    icon: "💼",
    category: "Карьера",
    date: "2024-02-10",
    completed: true,
    xp: 100,
  },
]

export default function AchievementsPage() {
  const [achievements, setAchievements] = useLocalStorage<Achievement[]>("achievements", defaultAchievements)
  const [customCategories, setCustomCategories] = useLocalStorage<string[]>("customCategories", [])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [sortBy, setSortBy] = useState<"date" | "title">("date")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [showSettings, setShowSettings] = useState(false)

  const categories = useMemo(() => {
    // unite categories from achievements and user-created list
    const cats = Array.from(new Set([...achievements.map((a) => a.category), ...customCategories]))
    return cats.sort()
  }, [achievements, customCategories])

  const filteredAndSortedAchievements = useMemo(() => {
    const filtered = achievements.filter((achievement) => {
      const matchesSearch =
        achievement.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        achievement.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === "all" || achievement.category === selectedCategory
      return matchesSearch && matchesCategory
    })

    return filtered.sort((a, b) => {
      let comparison = 0
      if (sortBy === "date") {
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime()
      } else {
        comparison = a.title.localeCompare(b.title)
      }
      return sortOrder === "asc" ? comparison : -comparison
    })
  }, [achievements, searchQuery, selectedCategory, sortBy, sortOrder])

  const addAchievement = (achievement: Omit<Achievement, "id">) => {
    const newAchievement: Achievement = {
      ...achievement,
      id: Date.now().toString(),
    }
    setAchievements((prev) => [...prev, newAchievement])
    addCustomCategory(achievement.category)
  }

  const deleteAchievement = (id: string) => {
    setAchievements((prev) => prev.filter((a) => a.id !== id))
  }

  const editAchievement = (id: string, updatedAchievement: Omit<Achievement, "id">) => {
    setAchievements((prev) => prev.map((a) => (a.id === id ? { ...updatedAchievement, id } : a)))
  }

  const handleImport = (importedAchievements: Achievement[]) => {
    setAchievements((prev) => [...prev, ...importedAchievements])
    importedAchievements.forEach((achievement) => addCustomCategory(achievement.category))
  }

  const recentAchievements = useMemo(() => {
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
    return achievements.filter((a) => new Date(a.date) >= thirtyDaysAgo).length
  }, [achievements])

  const addCustomCategory = (category: string) => {
    if (!customCategories.includes(category)) {
      setCustomCategories((prev) => [...prev, category])
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-balance bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                  Achievements
                </h1>
                <p className="text-sm text-muted-foreground">Собирай достижения жизни как в игре</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowSettings(!showSettings)}
                className="w-9 h-9 rounded-lg"
              >
                <Settings className="w-4 h-4" />
              </Button>
              <ThemeToggle />
              <AddAchievementDialog
                onAdd={addAchievement}
                customCategories={customCategories}
                onAddCategory={addCustomCategory}
              >
                <Button className="gap-2 bg-gradient-to-r from-accent to-primary hover:from-accent/90 hover:to-primary/90">
                  <Plus className="w-4 h-4" />
                  Новое достижение
                </Button>
              </AddAchievementDialog>
            </div>
          </div>

          {showSettings && (
            <div className="mt-4 p-4 bg-card rounded-lg border border-border">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Управление данными</h3>
                <ExportImportControls achievements={achievements} onImport={handleImport} />
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <LevelSystem achievements={achievements} />

          {/* Compact metrics: achievements count ABOVE 30 days count, both same height as level block, together 50% width */}
          <div className="grid grid-rows-2 gap-3">
            <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <CardContent className="p-2">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Trophy className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-base font-bold leading-none">{achievements.length}</p>
                    <p className="text-[10px] text-muted-foreground mt-1">Всего достижений</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-warning/5 to-warning/10 border-warning/20">
              <CardContent className="p-2">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center flex-shrink-0">
                    <Gamepad2 className="w-5 h-5 text-warning" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-base font-bold leading-none">{recentAchievements}</p>
                    <p className="text-[10px] text-muted-foreground mt-1">За 30 дней</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Filters */}
        <FilterControls
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          categories={categories}
          sortBy={sortBy}
          onSortByChange={setSortBy}
          sortOrder={sortOrder}
          onSortOrderChange={setSortOrder}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedAchievements.map((achievement) => (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
              onDelete={deleteAchievement}
              onEdit={editAchievement}
            />
          ))}
        </div>

        {filteredAndSortedAchievements.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Достижения не найдены</h3>
            <p className="text-muted-foreground mb-4">Попробуйте изменить фильтры или добавьте новое достижение</p>
            <AddAchievementDialog
              onAdd={addAchievement}
              customCategories={customCategories}
              onAddCategory={addCustomCategory}
            >
              <Button variant="outline" className="gap-2 bg-transparent">
                <Plus className="w-4 h-4" />
                Добавить первое достижение
              </Button>
            </AddAchievementDialog>
          </div>
        )}
      </main>
    </div>
  )
}
