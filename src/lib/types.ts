export interface UserProfile {
  // Dados Físicos
  age: number
  gender: "male" | "female"
  height: number // cm
  weight: number // kg
  bodyFat?: number // %
  trainingHistory: "beginner" | "intermediate" | "advanced" | "athlete"
  injuries: string
  goal: "weight-loss" | "muscle-gain" | "conditioning" | "performance" | "general"
  
  // Dados Psicológicos
  disciplineLevel: number // 1-10
  mainDifficulty: "motivation" | "routine" | "insecurity" | "laziness" | "pain" | "results"
  bodyEmotions: string[]
  motivation: string
  
  // Configuração
  mode: "fitness" | "performance"
  isPremium: boolean
  createdAt: Date
}

export interface Workout {
  id: string
  name: string
  focus: string
  duration: string
  exercises: Exercise[]
  difficulty: "beginner" | "intermediate" | "advanced"
  mode: "fitness" | "performance"
}

export interface Exercise {
  id: string
  name: string
  muscleGroup: string
  sets: number
  reps: string
  rest: string // segundos
  videoUrl?: string
  technique: string
  commonMistakes: string[]
  progressions: string[]
  regressions: string[]
}

export interface Assessment {
  id: string
  name: string
  type: "mobility" | "strength" | "cardio" | "power" | "endurance"
  description: string
  instructions: string[]
  results?: AssessmentResult[]
}

export interface AssessmentResult {
  date: Date
  score: number
  notes: string
}

export interface Periodization {
  id: string
  userId: string
  startDate: Date
  endDate: Date
  cycles: PeriodizationCycle[]
  currentCycle: string
}

export interface PeriodizationCycle {
  id: string
  name: "base" | "specific" | "competitive" | "regenerative"
  startDate: Date
  endDate: Date
  focus: string
  weeklyLoad: number
  rpe: number
}

export interface WorkoutLog {
  id: string
  userId: string
  workoutId: string
  date: Date
  exercises: ExerciseLog[]
  rpe: number
  duration: number // minutos
  notes: string
}

export interface ExerciseLog {
  exerciseId: string
  sets: SetLog[]
}

export interface SetLog {
  weight: number
  reps: number
  rpe: number
}

export interface SubscriptionPlan {
  id: string
  name: "basic" | "premium"
  price: number
  features: string[]
  billingCycle: "monthly" | "yearly"
}
