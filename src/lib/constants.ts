import { UserProfile, Workout, Exercise } from "./types"

export const SUBSCRIPTION_PLANS = {
  basic: {
    id: "basic",
    name: "Plano Básico",
    price: 47,
    billingCycle: "monthly" as const,
    features: [
      "Treinos personalizados completos",
      "Biblioteca de vídeos técnicos",
      "Planilhas semanais e mensais",
      "Avaliações físicas em casa",
      "Progressões automáticas",
      "Suporte por email"
    ]
  },
  premium: {
    id: "premium",
    name: "Plano Premium",
    price: 97,
    billingCycle: "monthly" as const,
    features: [
      "Tudo do Plano Básico",
      "Periodização completa (anual/mensal/semanal)",
      "Controle de carga e RPE",
      "Monitoramento de fadiga",
      "Avaliações de performance atlética",
      "Relatórios automáticos detalhados",
      "Ajuste mensal personalizado",
      "Conteúdo exclusivo",
      "Suporte prioritário"
    ]
  }
}

export const GOALS = {
  "weight-loss": {
    name: "Emagrecimento",
    description: "Perder gordura e definir o corpo",
    icon: "🔥",
    recommendedFrequency: 4,
    cardioEmphasis: true
  },
  "muscle-gain": {
    name: "Hipertrofia",
    description: "Ganhar massa muscular",
    icon: "💪",
    recommendedFrequency: 5,
    cardioEmphasis: false
  },
  "conditioning": {
    name: "Condicionamento",
    description: "Melhorar resistência e saúde",
    icon: "❤️",
    recommendedFrequency: 4,
    cardioEmphasis: true
  },
  "performance": {
    name: "Performance Atlética",
    description: "Melhorar em esporte específico",
    icon: "🏆",
    recommendedFrequency: 6,
    cardioEmphasis: false
  },
  "general": {
    name: "Saúde Geral",
    description: "Manter-se ativo e saudável",
    icon: "🌟",
    recommendedFrequency: 3,
    cardioEmphasis: false
  }
}

export const TRAINING_LEVELS = {
  beginner: {
    name: "Iniciante",
    description: "Nunca treinei ou parei há muito tempo",
    setsRange: [2, 3],
    repsRange: [12, 15],
    restTime: 90
  },
  intermediate: {
    name: "Intermediário",
    description: "Treino há alguns meses",
    setsRange: [3, 4],
    repsRange: [8, 12],
    restTime: 60
  },
  advanced: {
    name: "Avançado",
    description: "Treino há anos",
    setsRange: [4, 5],
    repsRange: [6, 10],
    restTime: 60
  },
  athlete: {
    name: "Atleta",
    description: "Compito em alto nível",
    setsRange: [4, 6],
    repsRange: [4, 8],
    restTime: 120
  }
}

export const MUSCLE_GROUPS = [
  { id: "chest", name: "Peito", icon: "💪" },
  { id: "back", name: "Costas", icon: "🦾" },
  { id: "shoulders", name: "Ombros", icon: "🏋️" },
  { id: "arms", name: "Braços", icon: "💪" },
  { id: "legs", name: "Pernas", icon: "🦵" },
  { id: "core", name: "Core", icon: "🧘" },
  { id: "cardio", name: "Cardio", icon: "❤️" }
]

export const ASSESSMENT_TYPES = [
  {
    id: "mobility",
    name: "Teste de Mobilidade",
    description: "Avalie sua amplitude de movimento",
    icon: "🤸",
    instructions: [
      "Agachamento profundo - mantenha por 30s",
      "Toque nos dedos dos pés - sem dobrar joelhos",
      "Rotação de ombros - amplitude completa",
      "Ponte - mantenha por 30s"
    ]
  },
  {
    id: "strength",
    name: "Teste de Resistência",
    description: "Flexões e abdominais",
    icon: "💪",
    instructions: [
      "Flexões - máximo em 1 minuto",
      "Abdominais - máximo em 1 minuto",
      "Agachamento - máximo em 1 minuto",
      "Prancha - tempo máximo"
    ]
  },
  {
    id: "power",
    name: "Teste de Salto",
    description: "Potência de membros inferiores",
    icon: "🦘",
    instructions: [
      "Salto vertical - altura máxima",
      "Salto horizontal - distância máxima",
      "Saltos consecutivos - 10 repetições"
    ]
  },
  {
    id: "core",
    name: "Teste de Core",
    description: "Prancha e estabilidade",
    icon: "🧘",
    instructions: [
      "Prancha frontal - tempo máximo",
      "Prancha lateral direita - tempo máximo",
      "Prancha lateral esquerda - tempo máximo",
      "Bird dog - 10 repetições cada lado"
    ]
  },
  {
    id: "cardio",
    name: "Teste Cardio",
    description: "Frequência cardíaca e resistência",
    icon: "❤️",
    instructions: [
      "Frequência cardíaca em repouso",
      "Corrida/caminhada 12 minutos - distância",
      "Frequência cardíaca pós-exercício",
      "Tempo de recuperação (volta ao normal)"
    ]
  }
]

export function calculateBMI(height: number, weight: number): number {
  const heightInMeters = height / 100
  return weight / (heightInMeters * heightInMeters)
}

export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return "Abaixo do peso"
  if (bmi < 25) return "Peso normal"
  if (bmi < 30) return "Sobrepeso"
  return "Obesidade"
}

export function getMotivationalMessage(emotions: string[], difficulty: string): string {
  const hasNegativeEmotions = emotions.some(e => 
    ["dissatisfaction", "shame", "frustration", "anxiety", "fear"].includes(e)
  )
  
  const hasPositiveEmotions = emotions.some(e => 
    ["pride", "determination", "hope"].includes(e)
  )

  if (hasNegativeEmotions && !hasPositiveEmotions) {
    return "Sabemos que não é fácil, mas você está no lugar certo. Cada treino é um passo para a versão que você quer ser. Vamos juntos!"
  }
  
  if (hasPositiveEmotions) {
    return "Sua determinação é inspiradora! Vamos canalizar essa energia para resultados concretos. Você está pronto!"
  }
  
  if (difficulty === "motivation") {
    return "A motivação vem com a ação. Comece pequeno, celebre cada vitória. Você vai se surpreender!"
  }
  
  if (difficulty === "routine") {
    return "Vamos criar uma rotina que se encaixe na sua vida. Consistência é mais importante que perfeição!"
  }
  
  return "Você deu o primeiro passo, e isso já é uma vitória! Vamos transformar sua motivação em resultados reais."
}

export function generateWorkoutPlan(profile: UserProfile): Workout[] {
  const level = TRAINING_LEVELS[profile.trainingHistory]
  const goal = GOALS[profile.goal]
  
  // Lógica simplificada - em produção seria mais complexa
  const workouts: Workout[] = []
  
  // Treino A - Peito e Tríceps
  workouts.push({
    id: "workout-a",
    name: "Treino A - Peito e Tríceps",
    focus: "Membros superiores - Push",
    duration: profile.trainingHistory === "beginner" ? "45-60min" : "60-75min",
    difficulty: profile.trainingHistory,
    mode: profile.mode,
    exercises: []
  })
  
  // Treino B - Costas e Bíceps
  workouts.push({
    id: "workout-b",
    name: "Treino B - Costas e Bíceps",
    focus: "Membros superiores - Pull",
    duration: profile.trainingHistory === "beginner" ? "45-60min" : "60-75min",
    difficulty: profile.trainingHistory,
    mode: profile.mode,
    exercises: []
  })
  
  // Treino C - Pernas
  workouts.push({
    id: "workout-c",
    name: "Treino C - Pernas",
    focus: "Membros inferiores completo",
    duration: profile.trainingHistory === "beginner" ? "60-75min" : "75-90min",
    difficulty: profile.trainingHistory,
    mode: profile.mode,
    exercises: []
  })
  
  return workouts
}
