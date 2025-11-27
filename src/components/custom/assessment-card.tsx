"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface AssessmentCardProps {
  assessment: {
    name: string
    description: string
    icon: string
  }
  lastResult?: {
    score: number
    date: string
    trend?: "up" | "down" | "stable"
  }
  onStart?: () => void
}

export function AssessmentCard({ assessment, lastResult, onStart }: AssessmentCardProps) {
  const getTrendIcon = (trend?: "up" | "down" | "stable") => {
    if (trend === "up") return <TrendingUp className="w-4 h-4 text-green-500" />
    if (trend === "down") return <TrendingDown className="w-4 h-4 text-red-500" />
    return <Minus className="w-4 h-4 text-gray-500" />
  }
  
  return (
    <Card className="bg-slate-900 border-slate-700 p-6 hover:border-orange-500/50 transition-all duration-300">
      <div className="flex items-start gap-4 mb-4">
        <div className="text-4xl">{assessment.icon}</div>
        <div className="flex-1">
          <h4 className="text-white font-semibold mb-1">{assessment.name}</h4>
          <p className="text-gray-400 text-sm">{assessment.description}</p>
        </div>
      </div>
      
      {lastResult && (
        <div className="mb-4 p-3 bg-slate-800 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Último resultado</span>
            <div className="flex items-center gap-2">
              {getTrendIcon(lastResult.trend)}
              <span className="text-white font-semibold">{lastResult.score}</span>
            </div>
          </div>
          <Progress value={lastResult.score} className="h-2" />
          <p className="text-gray-500 text-xs mt-2">{lastResult.date}</p>
        </div>
      )}
      
      <Button 
        onClick={onStart}
        className="w-full bg-slate-700 hover:bg-slate-600 text-white"
      >
        {lastResult ? "Refazer Teste" : "Iniciar Teste"}
      </Button>
    </Card>
  )
}
