"use client"

import { useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Star, Zap, Crown } from "lucide-react"
import type { Achievement } from "@/app/page"

interface LevelSystemProps {
  achievements: Achievement[]
}

export function LevelSystem({ achievements }: LevelSystemProps) {
  const { level, xp, xpToNext, totalXp, rank, xpNeededForNext } = useMemo(() => {
    const totalXp = achievements.reduce((sum, achievement) => sum + (achievement.xp || 100), 0)
    const getXpForLevel = (level: number) => Math.floor(500 + (level - 1) * 100)

    let currentLevel = 1
    let xpUsed = 0

    while (xpUsed + getXpForLevel(currentLevel) <= totalXp) {
      xpUsed += getXpForLevel(currentLevel)
      currentLevel++
    }

    const xpInCurrentLevel = totalXp - xpUsed
    const xpNeededForNext = getXpForLevel(currentLevel)
    const xpToNext = xpNeededForNext - xpInCurrentLevel

    let rank = "Новичок"
    if (currentLevel >= 50) rank = "Легенда"
    else if (currentLevel >= 30) rank = "Мастер"
    else if (currentLevel >= 20) rank = "Эксперт"
    else if (currentLevel >= 10) rank = "Продвинутый"
    else if (currentLevel >= 5) rank = "Опытный"

    return {
      level: currentLevel,
      xp: xpInCurrentLevel,
      xpToNext,
      totalXp,
      rank,
      xpNeededForNext,
    }
  }, [achievements])

  const getRankIcon = () => {
    if (level >= 50) return <Crown className="w-5 h-5 text-warning" />
    if (level >= 20) return <Star className="w-5 h-5 text-accent" />
    return <Zap className="w-5 h-5 text-primary" />
  }

  return (
    <Card className="bg-gradient-to-br from-accent/5 to-primary/5 border-border">
      <CardContent className="p-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
              {getRankIcon()}
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-bold leading-none">Уровень {level}</h3>
              <p className="text-xs text-muted-foreground mt-1">{rank}</p>
            </div>
          </div>
          <div className="text-right min-w-0">
            <p className="text-lg font-bold text-accent leading-none">{totalXp}</p>
            <p className="text-xs text-muted-foreground mt-1">Общий опыт</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span>Прогресс до уровня {level + 1}</span>
            <span>
              {xp}/{xpNeededForNext} XP
            </span>
          </div>
          <Progress value={(xp / xpNeededForNext) * 100} className="h-2 bg-muted" />
          <p className="text-xs text-muted-foreground text-center">Осталось {xpToNext} XP до следующего уровня</p>
        </div>
      </CardContent>
    </Card>
  )
}
