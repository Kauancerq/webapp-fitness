"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle, Play, Lock } from "lucide-react"

interface WorkoutCardProps {
  workout: {
    name: string
    focus: string
    duration: string
    exercises: string[]
  }
  isPremium?: boolean
  isLocked?: boolean
  onStart?: () => void
}

export function WorkoutCard({ workout, isPremium = false, isLocked = false, onStart }: WorkoutCardProps) {
  return (
    <Card className="bg-slate-800 border-slate-700 p-6 hover:border-orange-500/50 transition-all duration-300 relative">
      {isLocked && (
        <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm rounded-lg flex items-center justify-center z-10">
          <div className="text-center">
            <Lock className="w-12 h-12 text-orange-500 mx-auto mb-3" />
            <p className="text-white font-semibold mb-2">Conteúdo Premium</p>
            <Button size="sm" className="bg-gradient-to-r from-orange-500 to-pink-600 text-white">
              Desbloquear
            </Button>
          </div>
        </div>
      )}
      
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-white mb-1">{workout.name}</h3>
          <p className="text-gray-400 text-sm">{workout.focus}</p>
        </div>
        <Badge className="bg-orange-500/20 text-orange-500 border-0">
          {workout.duration}
        </Badge>
      </div>
      
      <div className="space-y-2 mb-6">
        {workout.exercises.map((exercise, i) => (
          <div key={i} className="flex items-center gap-2 text-sm">
            <CheckCircle className="w-4 h-4 text-gray-600" />
            <span className="text-gray-300">{exercise}</span>
          </div>
        ))}
      </div>
      
      <Button 
        onClick={onStart}
        className="w-full bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white"
        disabled={isLocked}
      >
        <Play className="w-4 h-4 mr-2" />
        Começar Treino
      </Button>
    </Card>
  )
}
