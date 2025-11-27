"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  Dumbbell, 
  Trophy, 
  TrendingUp, 
  Calendar, 
  BarChart3, 
  Video, 
  FileText, 
  Lock,
  CheckCircle,
  Crown,
  Zap
} from "lucide-react"
import Link from "next/link"

interface QuizData {
  age: string
  gender: string
  height: string
  weight: string
  bodyFat: string
  trainingHistory: string
  injuries: string
  goal: string
  disciplineLevel: number
  mainDifficulty: string
  bodyEmotions: string[]
  motivation: string
  mode: string
}

export default function DashboardPage() {
  const router = useRouter()
  const [quizData, setQuizData] = useState<QuizData | null>(null)
  const [activeTab, setActiveTab] = useState("overview")

  useEffect(() => {
    const data = localStorage.getItem("quizData")
    if (!data) {
      router.push("/quiz")
      return
    }
    setQuizData(JSON.parse(data))
  }, [router])

  if (!quizData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="text-white">Carregando...</div>
      </div>
    )
  }

  const isFitnessMode = quizData.mode === "fitness"
  const isPremium = false // Simulação - usuário free

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <h1 className="text-2xl font-bold text-white">FitPro</h1>
              </Link>
              <Badge className={`${isFitnessMode ? "bg-gradient-to-r from-orange-500 to-pink-600" : "bg-gradient-to-r from-cyan-500 to-blue-600"} text-white border-0`}>
                {isFitnessMode ? "Modo Fitness" : "Alto Rendimento"}
              </Badge>
            </div>
            <Button className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white">
              <Crown className="w-4 h-4 mr-2" />
              Assinar Premium
            </Button>
          </div>
        </div>
      </header>

      {/* Welcome Section */}
      <section className="container mx-auto px-4 py-8">
        <Card className="bg-gradient-to-r from-orange-500 to-pink-600 border-0 p-8">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                Bem-vindo ao seu plano personalizado! 🎉
              </h2>
              <p className="text-white/90 text-lg mb-4">
                Com base nas suas respostas, criamos um programa completo para você alcançar: <strong>{getGoalText(quizData.goal)}</strong>
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-white/20 text-white border-0">
                  {quizData.age} anos
                </Badge>
                <Badge className="bg-white/20 text-white border-0">
                  {quizData.height}cm / {quizData.weight}kg
                </Badge>
                <Badge className="bg-white/20 text-white border-0">
                  {getTrainingLevelText(quizData.trainingHistory)}
                </Badge>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Emotional Insight */}
      {quizData.bodyEmotions.length > 0 && (
        <section className="container mx-auto px-4 pb-8">
          <Card className="bg-slate-800 border-slate-700 p-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-orange-500/20 rounded-lg">
                <Zap className="w-6 h-6 text-orange-500" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2">Entendemos você</h3>
                <p className="text-gray-300 mb-3">
                  Sabemos que você está sentindo: <strong>{quizData.bodyEmotions.map(e => getEmotionText(e)).join(", ")}</strong>
                </p>
                <p className="text-gray-400 text-sm">
                  {getMotivationalMessage(quizData.bodyEmotions, quizData.mainDifficulty)}
                </p>
              </div>
            </div>
          </Card>
        </section>
      )}

      {/* Main Content */}
      <section className="container mx-auto px-4 pb-16">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-slate-800 border border-slate-700">
            <TabsTrigger value="overview">Visão Geral</TabsTrigger>
            <TabsTrigger value="workouts">Treinos</TabsTrigger>
            <TabsTrigger value="exercises">Exercícios</TabsTrigger>
            <TabsTrigger value="assessments">Avaliações</TabsTrigger>
            {!isFitnessMode && <TabsTrigger value="periodization">Periodização</TabsTrigger>}
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-slate-800 border-slate-700 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-orange-500/20 rounded-lg">
                    <Calendar className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Próximo Treino</h3>
                    <p className="text-gray-400 text-sm">Treino A - Peito e Tríceps</p>
                  </div>
                </div>
                <Button className="w-full bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white">
                  Começar Agora
                </Button>
              </Card>

              <Card className="bg-slate-800 border-slate-700 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-cyan-500/20 rounded-lg">
                    <TrendingUp className="w-6 h-6 text-cyan-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Progresso</h3>
                    <p className="text-gray-400 text-sm">Semana 1 de 12</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Treinos completos</span>
                    <span className="text-white font-semibold">0/3</span>
                  </div>
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 w-0"></div>
                  </div>
                </div>
              </Card>

              <Card className="bg-slate-800 border-slate-700 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-green-500/20 rounded-lg">
                    <BarChart3 className="w-6 h-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Estatísticas</h3>
                    <p className="text-gray-400 text-sm">Seus números</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">IMC</span>
                    <span className="text-white font-semibold">{calculateBMI(quizData.height, quizData.weight)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Meta</span>
                    <span className="text-white font-semibold">{getGoalText(quizData.goal)}</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Premium CTA */}
            <Card className="bg-gradient-to-r from-slate-800 to-slate-900 border-2 border-orange-500/30 p-8">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-gradient-to-br from-orange-500 to-pink-600 rounded-2xl">
                  <Crown className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">Desbloqueie Todo o Potencial</h3>
                  <p className="text-gray-300 mb-4">
                    Acesse recursos premium e acelere seus resultados com periodização avançada, 
                    controle de carga, relatórios detalhados e muito mais.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3 mb-6">
                    {[
                      "Periodização completa",
                      "Controle de carga e RPE",
                      "Relatórios automáticos",
                      "Ajustes mensais",
                      "Suporte prioritário",
                      "Conteúdo exclusivo"
                    ].map((feature, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-orange-500" />
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <Button className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white">
                      Assinar Plano Básico - R$ 47/mês
                    </Button>
                    <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white">
                      Assinar Premium - R$ 97/mês
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Workouts Tab */}
          <TabsContent value="workouts" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {generateWorkouts(quizData).map((workout, i) => (
                <Card key={i} className="bg-slate-800 border-slate-700 p-6 hover:border-orange-500/50 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white mb-1">{workout.name}</h3>
                      <p className="text-gray-400 text-sm">{workout.focus}</p>
                    </div>
                    <Badge className="bg-orange-500/20 text-orange-500 border-0">
                      {workout.duration}
                    </Badge>
                  </div>
                  <div className="space-y-2 mb-4">
                    {workout.exercises.map((ex, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 text-gray-600" />
                        <span className="text-gray-300">{ex}</span>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full bg-slate-700 hover:bg-slate-600 text-white">
                    Ver Detalhes
                  </Button>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Exercises Tab */}
          <TabsContent value="exercises" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700 p-6">
              <div className="flex items-center gap-3 mb-6">
                <Video className="w-6 h-6 text-orange-500" />
                <h3 className="text-xl font-bold text-white">Biblioteca de Exercícios</h3>
              </div>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { name: "Supino Reto", muscle: "Peito", level: "Intermediário" },
                  { name: "Agachamento Livre", muscle: "Pernas", level: "Avançado" },
                  { name: "Remada Curvada", muscle: "Costas", level: "Intermediário" },
                  { name: "Desenvolvimento", muscle: "Ombros", level: "Intermediário" },
                  { name: "Rosca Direta", muscle: "Bíceps", level: "Iniciante" },
                  { name: "Tríceps Testa", muscle: "Tríceps", level: "Iniciante" }
                ].map((exercise, i) => (
                  <Card key={i} className="bg-slate-900 border-slate-700 p-4 hover:border-orange-500/50 transition-colors cursor-pointer">
                    <div className="aspect-video bg-slate-800 rounded-lg mb-3 flex items-center justify-center">
                      <Video className="w-8 h-8 text-gray-600" />
                    </div>
                    <h4 className="text-white font-semibold mb-1">{exercise.name}</h4>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">{exercise.muscle}</span>
                      <Badge className="bg-orange-500/20 text-orange-500 border-0 text-xs">
                        {exercise.level}
                      </Badge>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>

            {!isPremium && (
              <Card className="bg-slate-800 border-2 border-orange-500/30 p-6 text-center">
                <Lock className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Desbloqueie +500 Exercícios</h3>
                <p className="text-gray-400 mb-4">
                  Acesse vídeos técnicos completos, progressões, regressões e dicas de execução
                </p>
                <Button className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white">
                  Assinar Agora
                </Button>
              </Card>
            )}
          </TabsContent>

          {/* Assessments Tab */}
          <TabsContent value="assessments" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-xl font-bold text-white mb-6">Avaliações Físicas</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { name: "Teste de Mobilidade", desc: "Avalie sua amplitude de movimento", icon: "🤸" },
                  { name: "Teste de Resistência", desc: "Flexões e abdominais", icon: "💪" },
                  { name: "Teste de Salto", desc: "Potência de membros inferiores", icon: "🦘" },
                  { name: "Teste de Core", desc: "Prancha e estabilidade", icon: "🧘" },
                  { name: "Teste de Velocidade", desc: "Sprint de 20 metros", icon: "⚡" },
                  { name: "Teste Cardio", desc: "Frequência cardíaca e VO2", icon: "❤️" }
                ].map((test, i) => (
                  <Card key={i} className="bg-slate-900 border-slate-700 p-4 hover:border-orange-500/50 transition-colors cursor-pointer">
                    <div className="flex items-start gap-3">
                      <div className="text-3xl">{test.icon}</div>
                      <div className="flex-1">
                        <h4 className="text-white font-semibold mb-1">{test.name}</h4>
                        <p className="text-gray-400 text-sm mb-3">{test.desc}</p>
                        <Button size="sm" className="bg-slate-700 hover:bg-slate-600 text-white">
                          Iniciar Teste
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Periodization Tab (Alto Rendimento) */}
          {!isFitnessMode && (
            <TabsContent value="periodization" className="space-y-6">
              <Card className="bg-slate-800 border-slate-700 p-6">
                <h3 className="text-xl font-bold text-white mb-6">Periodização Anual</h3>
                
                {!isPremium ? (
                  <div className="text-center py-12">
                    <Lock className="w-16 h-16 text-orange-500 mx-auto mb-4" />
                    <h4 className="text-2xl font-bold text-white mb-2">Recurso Premium</h4>
                    <p className="text-gray-400 mb-6 max-w-md mx-auto">
                      Acesse periodização completa com ciclos de Base, Específico, Competitivo e Regenerativo. 
                      Controle de carga, RPE e monitoramento de fadiga.
                    </p>
                    <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white">
                      Assinar Premium - R$ 97/mês
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Conteúdo premium aqui */}
                  </div>
                )}
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </section>
    </div>
  )
}

// Helper Functions
function getGoalText(goal: string): string {
  const goals: Record<string, string> = {
    "weight-loss": "Emagrecimento",
    "muscle-gain": "Hipertrofia",
    "conditioning": "Condicionamento",
    "performance": "Performance Atlética",
    "general": "Saúde Geral"
  }
  return goals[goal] || goal
}

function getTrainingLevelText(level: string): string {
  const levels: Record<string, string> = {
    "beginner": "Iniciante",
    "intermediate": "Intermediário",
    "advanced": "Avançado",
    "athlete": "Atleta"
  }
  return levels[level] || level
}

function getEmotionText(emotion: string): string {
  const emotions: Record<string, string> = {
    "dissatisfaction": "insatisfação",
    "shame": "vergonha",
    "frustration": "frustração",
    "pride": "orgulho",
    "determination": "determinação",
    "anxiety": "ansiedade",
    "hope": "esperança",
    "fear": "medo de falhar"
  }
  return emotions[emotion] || emotion
}

function getMotivationalMessage(emotions: string[], difficulty: string): string {
  if (emotions.includes("dissatisfaction") || emotions.includes("shame")) {
    return "Sabemos que não é fácil, mas você está no lugar certo. Cada treino é um passo para a versão que você quer ser. Vamos juntos!"
  }
  if (emotions.includes("determination") || emotions.includes("pride")) {
    return "Sua determinação é inspiradora! Vamos canalizar essa energia para resultados concretos. Você está pronto!"
  }
  if (emotions.includes("fear") || emotions.includes("anxiety")) {
    return "É normal ter medo, mas lembre-se: você não está sozinho. Vamos construir sua confiança passo a passo."
  }
  return "Você deu o primeiro passo, e isso já é uma vitória! Vamos transformar sua motivação em resultados reais."
}

function calculateBMI(height: string, weight: string): string {
  const h = parseFloat(height) / 100
  const w = parseFloat(weight)
  if (h && w) {
    const bmi = w / (h * h)
    return bmi.toFixed(1)
  }
  return "-"
}

function generateWorkouts(quizData: QuizData) {
  const isAdvanced = quizData.trainingHistory === "advanced" || quizData.trainingHistory === "athlete"
  
  return [
    {
      name: "Treino A - Peito e Tríceps",
      focus: "Membros superiores - Push",
      duration: isAdvanced ? "60-75min" : "45-60min",
      exercises: [
        "Supino reto - 4x8-12",
        "Supino inclinado - 3x10-12",
        "Crucifixo - 3x12-15",
        "Tríceps testa - 3x10-12",
        "Tríceps corda - 3x12-15"
      ]
    },
    {
      name: "Treino B - Costas e Bíceps",
      focus: "Membros superiores - Pull",
      duration: isAdvanced ? "60-75min" : "45-60min",
      exercises: [
        "Barra fixa - 4x máx",
        "Remada curvada - 4x8-12",
        "Pulldown - 3x10-12",
        "Rosca direta - 3x10-12",
        "Rosca martelo - 3x12-15"
      ]
    },
    {
      name: "Treino C - Pernas",
      focus: "Membros inferiores completo",
      duration: isAdvanced ? "75-90min" : "60-75min",
      exercises: [
        "Agachamento livre - 4x8-12",
        "Leg press - 3x12-15",
        "Cadeira extensora - 3x12-15",
        "Cadeira flexora - 3x12-15",
        "Panturrilha - 4x15-20"
      ]
    },
    {
      name: "Treino D - Ombros e Core",
      focus: "Deltoides e abdômen",
      duration: "45-60min",
      exercises: [
        "Desenvolvimento - 4x8-12",
        "Elevação lateral - 3x12-15",
        "Elevação frontal - 3x12-15",
        "Prancha - 3x60s",
        "Abdominal - 3x20"
      ]
    }
  ]
}
