"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Crown, CheckCircle, Zap } from "lucide-react"

interface PricingCardProps {
  plan: "basic" | "premium"
  onSelect: () => void
}

export function PricingCard({ plan, onSelect }: PricingCardProps) {
  const isBasic = plan === "basic"
  
  const planData = {
    basic: {
      name: "Plano Básico",
      price: 47,
      description: "Perfeito para começar sua jornada fitness",
      features: [
        "Treinos personalizados completos",
        "Biblioteca de vídeos técnicos",
        "Planilhas semanais e mensais",
        "Avaliações físicas em casa",
        "Progressões automáticas",
        "Suporte por email"
      ],
      color: "from-orange-500 to-pink-600"
    },
    premium: {
      name: "Plano Premium",
      price: 97,
      description: "Para atletas sérios que buscam máxima performance",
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
      ],
      color: "from-cyan-500 to-blue-600"
    }
  }
  
  const data = planData[plan]
  
  return (
    <Card className={`bg-slate-800 border-2 ${isBasic ? "border-orange-500/30" : "border-cyan-500/30"} p-8 hover:scale-105 transition-all duration-300 relative`}>
      {!isBasic && (
        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-0">
          <Crown className="w-3 h-3 mr-1" />
          Mais Popular
        </Badge>
      )}
      
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-white mb-2">{data.name}</h3>
        <p className="text-gray-400 text-sm mb-4">{data.description}</p>
        <div className="flex items-baseline justify-center gap-2">
          <span className="text-5xl font-bold text-white">R$ {data.price}</span>
          <span className="text-gray-400">/mês</span>
        </div>
      </div>
      
      <ul className="space-y-3 mb-8">
        {data.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3">
            <CheckCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isBasic ? "text-orange-500" : "text-cyan-500"}`} />
            <span className="text-gray-300 text-sm">{feature}</span>
          </li>
        ))}
      </ul>
      
      <Button 
        onClick={onSelect}
        className={`w-full bg-gradient-to-r ${data.color} hover:opacity-90 text-white py-6 text-lg`}
      >
        <Zap className="w-5 h-5 mr-2" />
        Assinar Agora
      </Button>
      
      <p className="text-center text-gray-500 text-xs mt-4">
        Cancele quando quiser • Sem taxas ocultas
      </p>
    </Card>
  )
}
