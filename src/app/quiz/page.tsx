"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react"

interface QuizData {
  // Dados Físicos
  age: string
  gender: string
  height: string
  weight: string
  bodyFat: string
  trainingHistory: string
  injuries: string
  goal: string
  
  // Dados Psicológicos
  disciplineLevel: number
  mainDifficulty: string
  bodyEmotions: string[]
  motivation: string
  
  // Modo
  mode: string
}

export default function QuizPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const modeParam = searchParams.get("mode") || "fitness"
  
  const [step, setStep] = useState(1)
  const [quizData, setQuizData] = useState<QuizData>({
    age: "",
    gender: "",
    height: "",
    weight: "",
    bodyFat: "",
    trainingHistory: "",
    injuries: "",
    goal: "",
    disciplineLevel: 5,
    mainDifficulty: "",
    bodyEmotions: [],
    motivation: "",
    mode: modeParam
  })

  const totalSteps = 8
  const progress = (step / totalSteps) * 100

  const updateData = (field: keyof QuizData, value: any) => {
    setQuizData(prev => ({ ...prev, [field]: value }))
  }

  const toggleEmotion = (emotion: string) => {
    setQuizData(prev => ({
      ...prev,
      bodyEmotions: prev.bodyEmotions.includes(emotion)
        ? prev.bodyEmotions.filter(e => e !== emotion)
        : [...prev.bodyEmotions, emotion]
    }))
  }

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1)
    } else {
      // Salvar dados e redirecionar para dashboard
      localStorage.setItem("quizData", JSON.stringify(quizData))
      router.push("/dashboard")
    }
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  const canProceed = () => {
    switch(step) {
      case 1: return quizData.age && quizData.gender
      case 2: return quizData.height && quizData.weight
      case 3: return quizData.trainingHistory
      case 4: return quizData.goal
      case 5: return true // Slider sempre tem valor
      case 6: return quizData.mainDifficulty
      case 7: return quizData.bodyEmotions.length > 0
      case 8: return quizData.motivation
      default: return false
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              onClick={handleBack}
              disabled={step === 1}
              className="text-gray-400 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
            <span className="text-gray-400">
              Passo {step} de {totalSteps}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Quiz Steps */}
        <Card className="bg-slate-800 border-slate-700 p-8 md:p-12">
          {/* Step 1: Dados Básicos */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Vamos começar!</h2>
                <p className="text-gray-400">Conte-nos um pouco sobre você</p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="text-white mb-2 block">Qual sua idade?</Label>
                  <Input
                    type="number"
                    placeholder="Ex: 28"
                    value={quizData.age}
                    onChange={(e) => updateData("age", e.target.value)}
                    className="bg-slate-900 border-slate-700 text-white"
                  />
                </div>

                <div>
                  <Label className="text-white mb-3 block">Sexo biológico</Label>
                  <RadioGroup value={quizData.gender} onValueChange={(v) => updateData("gender", v)}>
                    <div className="flex items-center space-x-2 p-4 bg-slate-900 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer">
                      <RadioGroupItem value="male" id="male" />
                      <Label htmlFor="male" className="text-white cursor-pointer flex-1">Masculino</Label>
                    </div>
                    <div className="flex items-center space-x-2 p-4 bg-slate-900 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer">
                      <RadioGroupItem value="female" id="female" />
                      <Label htmlFor="female" className="text-white cursor-pointer flex-1">Feminino</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Medidas */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Suas medidas</h2>
                <p className="text-gray-400">Precisamos entender seu ponto de partida</p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label className="text-white mb-2 block">Altura (cm)</Label>
                  <Input
                    type="number"
                    placeholder="Ex: 175"
                    value={quizData.height}
                    onChange={(e) => updateData("height", e.target.value)}
                    className="bg-slate-900 border-slate-700 text-white"
                  />
                </div>

                <div>
                  <Label className="text-white mb-2 block">Peso atual (kg)</Label>
                  <Input
                    type="number"
                    placeholder="Ex: 78"
                    value={quizData.weight}
                    onChange={(e) => updateData("weight", e.target.value)}
                    className="bg-slate-900 border-slate-700 text-white"
                  />
                </div>

                <div>
                  <Label className="text-white mb-2 block">Percentual de gordura estimado (opcional)</Label>
                  <Input
                    type="number"
                    placeholder="Ex: 20 (deixe em branco se não souber)"
                    value={quizData.bodyFat}
                    onChange={(e) => updateData("bodyFat", e.target.value)}
                    className="bg-slate-900 border-slate-700 text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Histórico de Treino */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Seu histórico</h2>
                <p className="text-gray-400">Qual sua experiência com treinos?</p>
              </div>

              <RadioGroup value={quizData.trainingHistory} onValueChange={(v) => updateData("trainingHistory", v)}>
                {[
                  { value: "beginner", label: "Iniciante", desc: "Nunca treinei ou parei há muito tempo" },
                  { value: "intermediate", label: "Intermediário", desc: "Treino há alguns meses, conheço o básico" },
                  { value: "advanced", label: "Avançado", desc: "Treino há anos, tenho boa técnica" },
                  { value: "athlete", label: "Atleta", desc: "Compito ou treino em alto nível" }
                ].map((option) => (
                  <div key={option.value} className="flex items-start space-x-3 p-4 bg-slate-900 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer">
                    <RadioGroupItem value={option.value} id={option.value} className="mt-1" />
                    <Label htmlFor={option.value} className="cursor-pointer flex-1">
                      <div className="text-white font-semibold">{option.label}</div>
                      <div className="text-gray-400 text-sm">{option.desc}</div>
                    </Label>
                  </div>
                ))}
              </RadioGroup>

              <div>
                <Label className="text-white mb-2 block">Tem alguma lesão ou limitação física?</Label>
                <Textarea
                  placeholder="Ex: Dor no joelho direito, problema na lombar..."
                  value={quizData.injuries}
                  onChange={(e) => updateData("injuries", e.target.value)}
                  className="bg-slate-900 border-slate-700 text-white min-h-24"
                />
              </div>
            </div>
          )}

          {/* Step 4: Objetivo */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Seu objetivo principal</h2>
                <p className="text-gray-400">O que você mais quer alcançar?</p>
              </div>

              <RadioGroup value={quizData.goal} onValueChange={(v) => updateData("goal", v)}>
                {[
                  { value: "weight-loss", label: "Emagrecimento", desc: "Perder gordura e definir o corpo", icon: "🔥" },
                  { value: "muscle-gain", label: "Hipertrofia", desc: "Ganhar massa muscular", icon: "💪" },
                  { value: "conditioning", label: "Condicionamento", desc: "Melhorar resistência e saúde", icon: "❤️" },
                  { value: "performance", label: "Performance Atlética", desc: "Melhorar em esporte específico", icon: "🏆" },
                  { value: "general", label: "Saúde Geral", desc: "Manter-me ativo e saudável", icon: "🌟" }
                ].map((option) => (
                  <div key={option.value} className="flex items-start space-x-3 p-4 bg-slate-900 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer">
                    <div className="text-3xl">{option.icon}</div>
                    <div className="flex-1">
                      <RadioGroupItem value={option.value} id={option.value} className="sr-only" />
                      <Label htmlFor={option.value} className="cursor-pointer">
                        <div className="text-white font-semibold text-lg">{option.label}</div>
                        <div className="text-gray-400 text-sm">{option.desc}</div>
                      </Label>
                    </div>
                  </div>
                ))}
              </RadioGroup>
            </div>
          )}

          {/* Step 5: Nível de Disciplina */}
          {step === 5 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Sua disciplina</h2>
                <p className="text-gray-400">Como você avalia sua consistência?</p>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-4">
                    <span className="text-gray-400">Baixa disciplina</span>
                    <span className="text-white font-bold text-xl">{quizData.disciplineLevel}/10</span>
                    <span className="text-gray-400">Alta disciplina</span>
                  </div>
                  <Slider
                    value={[quizData.disciplineLevel]}
                    onValueChange={(v) => updateData("disciplineLevel", v[0])}
                    min={1}
                    max={10}
                    step={1}
                    className="w-full"
                  />
                </div>

                <Card className="bg-gradient-to-r from-orange-500/10 to-pink-600/10 border-orange-500/30 p-6">
                  <p className="text-white">
                    {quizData.disciplineLevel <= 3 && "Tudo bem! Vamos criar um plano que te ajude a construir consistência aos poucos."}
                    {quizData.disciplineLevel > 3 && quizData.disciplineLevel <= 7 && "Ótimo! Você já tem uma base. Vamos potencializar isso."}
                    {quizData.disciplineLevel > 7 && "Excelente! Sua disciplina é um grande diferencial. Vamos maximizar seus resultados."}
                  </p>
                </Card>
              </div>
            </div>
          )}

          {/* Step 6: Dificuldades */}
          {step === 6 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Sua maior dificuldade</h2>
                <p className="text-gray-400">O que mais te impede de treinar?</p>
              </div>

              <RadioGroup value={quizData.mainDifficulty} onValueChange={(v) => updateData("mainDifficulty", v)}>
                {[
                  { value: "motivation", label: "Falta de motivação", desc: "Não consigo me animar para treinar" },
                  { value: "routine", label: "Rotina corrida", desc: "Não tenho tempo ou organização" },
                  { value: "insecurity", label: "Insegurança", desc: "Não sei se estou fazendo certo" },
                  { value: "laziness", label: "Preguiça", desc: "Sei o que fazer, mas não faço" },
                  { value: "pain", label: "Dor/Desconforto", desc: "Sinto dores ou desconforto ao treinar" },
                  { value: "results", label: "Falta de resultados", desc: "Treino mas não vejo mudanças" }
                ].map((option) => (
                  <div key={option.value} className="flex items-start space-x-3 p-4 bg-slate-900 rounded-lg hover:bg-slate-700 transition-colors cursor-pointer">
                    <RadioGroupItem value={option.value} id={option.value} className="mt-1" />
                    <Label htmlFor={option.value} className="cursor-pointer flex-1">
                      <div className="text-white font-semibold">{option.label}</div>
                      <div className="text-gray-400 text-sm">{option.desc}</div>
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          )}

          {/* Step 7: Emoções */}
          {step === 7 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Como você se sente?</h2>
                <p className="text-gray-400">Selecione todas as emoções que você sente em relação ao seu corpo (pode escolher várias)</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { value: "dissatisfaction", label: "Insatisfação", icon: "😔" },
                  { value: "shame", label: "Vergonha", icon: "😳" },
                  { value: "frustration", label: "Frustração", icon: "😤" },
                  { value: "pride", label: "Orgulho", icon: "😊" },
                  { value: "determination", label: "Determinação", icon: "💪" },
                  { value: "anxiety", label: "Ansiedade", icon: "😰" },
                  { value: "hope", label: "Esperança", icon: "🌟" },
                  { value: "fear", label: "Medo de falhar", icon: "😨" }
                ].map((emotion) => (
                  <button
                    key={emotion.value}
                    onClick={() => toggleEmotion(emotion.value)}
                    className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                      quizData.bodyEmotions.includes(emotion.value)
                        ? "bg-orange-500/20 border-orange-500"
                        : "bg-slate-900 border-slate-700 hover:border-slate-600"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{emotion.icon}</span>
                      <span className="text-white font-medium">{emotion.label}</span>
                      {quizData.bodyEmotions.includes(emotion.value) && (
                        <CheckCircle className="w-5 h-5 text-orange-500 ml-auto" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 8: Motivação Final */}
          {step === 8 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Uma última pergunta...</h2>
                <p className="text-gray-400">O que realmente te motivaria a começar HOJE?</p>
              </div>

              <Textarea
                placeholder="Ex: Quero me sentir bem comigo mesmo, ter mais energia, melhorar minha saúde..."
                value={quizData.motivation}
                onChange={(e) => updateData("motivation", e.target.value)}
                className="bg-slate-900 border-slate-700 text-white min-h-32"
              />

              <Card className="bg-gradient-to-r from-orange-500/10 to-pink-600/10 border-orange-500/30 p-6">
                <p className="text-white font-semibold mb-2">🎯 Você está a um passo da transformação!</p>
                <p className="text-gray-300 text-sm">
                  Com base nas suas respostas, vamos criar um plano 100% personalizado para você. 
                  Prepare-se para ver resultados reais!
                </p>
              </Card>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-8 flex gap-4">
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className="flex-1 bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white py-6 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {step === totalSteps ? "Ver Meu Plano" : "Continuar"}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
