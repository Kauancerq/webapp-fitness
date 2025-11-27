"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Video, Play } from "lucide-react"

interface ExerciseCardProps {
  exercise: {
    name: string
    muscle: string
    level: string
    videoUrl?: string
  }
  onClick?: () => void
}

export function ExerciseCard({ exercise, onClick }: ExerciseCardProps) {
  const levelColors = {
    "Iniciante": "bg-green-500/20 text-green-500",
    "Intermediário": "bg-orange-500/20 text-orange-500",
    "Avançado": "bg-red-500/20 text-red-500"
  }
  
  return (
    <Card 
      className="bg-slate-900 border-slate-700 p-4 hover:border-orange-500/50 transition-all duration-300 cursor-pointer group"
      onClick={onClick}
    >
      <div className="aspect-video bg-slate-800 rounded-lg mb-3 flex items-center justify-center relative overflow-hidden">
        <Video className="w-8 h-8 text-gray-600 group-hover:scale-110 transition-transform" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Play className="w-12 h-12 text-white" />
        </div>
      </div>
      
      <h4 className="text-white font-semibold mb-2">{exercise.name}</h4>
      
      <div className="flex items-center justify-between">
        <span className="text-gray-400 text-sm">{exercise.muscle}</span>
        <Badge className={`${levelColors[exercise.level as keyof typeof levelColors]} border-0 text-xs`}>
          {exercise.level}
        </Badge>
      </div>
    </Card>
  )
}
