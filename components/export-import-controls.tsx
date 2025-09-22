"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Download, Upload } from "lucide-react"
import type { Achievement } from "@/app/page"

interface ExportImportControlsProps {
  achievements: Achievement[]
  onImport: (achievements: Achievement[]) => void
}

export function ExportImportControls({ achievements, onImport }: ExportImportControlsProps) {
  const [importing, setImporting] = useState(false)

  const exportToCSV = () => {
    const headers = ["ID", "Title", "Description", "Icon", "Category", "Date", "Completed", "XP"]
    const csvContent = [
      headers.join(","),
      ...achievements.map((achievement) =>
        [
          achievement.id,
          `"${achievement.title.replace(/"/g, '""')}"`,
          `"${achievement.description.replace(/"/g, '""')}"`,
          achievement.icon,
          `"${achievement.category.replace(/"/g, '""')}"`,
          achievement.date,
          achievement.completed,
          achievement.xp || 100,
        ].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `achievements-${new Date().toISOString().split("T")[0]}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const importFromCSV = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setImporting(true)
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const csv = e.target?.result as string
        const lines = csv.split("\n")
        const headers = lines[0].split(",")

        const importedAchievements: Achievement[] = lines
          .slice(1)
          .filter((line) => line.trim())
          .map((line, index) => {
            const values = line.split(",")
            return {
              id: values[0] || `imported-${Date.now()}-${index}`,
              title: values[1]?.replace(/^"|"$/g, "").replace(/""/g, '"') || "Импортированное достижение",
              description: values[2]?.replace(/^"|"$/g, "").replace(/""/g, '"') || "",
              icon: values[3] || "🎯",
              category: values[4]?.replace(/^"|"$/g, "").replace(/""/g, '"') || "Другое",
              date: values[5] || new Date().toISOString().split("T")[0],
              completed: values[6] === "true",
              xp: Number.parseInt(values[7]) || 100,
            }
          })

        onImport(importedAchievements)
      } catch (error) {
        console.error("Ошибка импорта CSV:", error)
        alert("Ошибка при импорте файла. Проверьте формат CSV.")
      } finally {
        setImporting(false)
        event.target.value = ""
      }
    }
    reader.readAsText(file)
  }

  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={exportToCSV}
        className="gap-2 bg-card hover:bg-accent/10 border-accent/20"
      >
        <Download className="w-4 h-4" />
        Экспорт CSV
      </Button>

      <div className="relative">
        <Input
          type="file"
          accept=".csv"
          onChange={importFromCSV}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={importing}
        />
        <Button
          variant="outline"
          size="sm"
          disabled={importing}
          className="gap-2 bg-card hover:bg-accent/10 border-accent/20"
        >
          <Upload className="w-4 h-4" />
          {importing ? "Импорт..." : "Импорт CSV"}
        </Button>
      </div>
    </div>
  )
}
