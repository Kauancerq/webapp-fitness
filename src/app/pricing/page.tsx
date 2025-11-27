"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Crown, 
  CheckCircle, 
  Zap, 
  ArrowLeft,
  Star,
  TrendingUp,
  Shield,
  Clock
} from "lucide-react"
import Link from "next/link"

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly")

  const plans = {
    basic: {
      name: "Plano Básico",
      monthlyPrice: 47,
      yearlyPrice: 470,
      description: "Perfeito para começar sua jornada fitness",
      features: [
        "Treinos personalizados completos",
        "Biblioteca de vídeos técnicos",
        "Planilhas semanais e mensais",
        "Avaliações físicas em casa",
        "Progressões automáticas",
        "Suporte por email"
      ],
      color: "from-orange-500 to-pink-600",
      popular: false
    },
    premium: {
      name: "Plano Premium",
      monthlyPrice: 97,
      yearlyPrice: 970,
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
      color: "from-cyan-500 to-blue-600",
      popular: true
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <Link href="/dashboard">
            <Button variant="ghost" className="text-gray-400 hover:text-white">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao Dashboard
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-16 text-center">
        <Badge className="mb-6 bg-gradient-to-r from-orange-500 to-pink-600 text-white border-0 px-4 py-2">
          <Zap className="w-4 h-4 mr-2 inline" />
          Oferta Especial
        </Badge>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          Escolha Seu Plano
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
          Invista em você. Transforme seu corpo e mente com nossos planos profissionais.
        </p>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <button
            onClick={() => setBillingCycle("monthly")}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              billingCycle === "monthly"
                ? "bg-orange-500 text-white"
                : "bg-slate-800 text-gray-400 hover:text-white"
            }`}
          >
            Mensal
          </button>
          <button
            onClick={() => setBillingCycle("yearly")}
            className={`px-6 py-3 rounded-lg font-semibold transition-all relative ${
              billingCycle === "yearly"
                ? "bg-orange-500 text-white"
                : "bg-slate-800 text-gray-400 hover:text-white"
            }`}
          >
            Anual
            <Badge className="absolute -top-2 -right-2 bg-green-500 text-white border-0 text-xs">
              -20%
            </Badge>
          </button>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {Object.entries(plans).map(([key, plan]) => {
            const price = billingCycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice
            const savings = billingCycle === "yearly" ? plan.monthlyPrice * 12 - plan.yearlyPrice : 0
            
            return (
              <Card 
                key={key}
                className={`bg-slate-800 border-2 ${
                  plan.popular ? "border-cyan-500/50 scale-105" : "border-orange-500/30"
                } p-8 relative hover:scale-105 transition-all duration-300`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-0">
                    <Crown className="w-3 h-3 mr-1" />
                    Mais Popular
                  </Badge>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                  
                  <div className="flex items-baseline justify-center gap-2 mb-2">
                    <span className="text-5xl font-bold text-white">R$ {price}</span>
                    <span className="text-gray-400">/{billingCycle === "monthly" ? "mês" : "ano"}</span>
                  </div>
                  
                  {billingCycle === "yearly" && savings > 0 && (
                    <p className="text-green-500 text-sm font-semibold">
                      Economize R$ {savings} por ano
                    </p>
                  )}
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.popular ? "text-cyan-500" : "text-orange-500"
                      }`} />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button 
                  className={`w-full bg-gradient-to-r ${plan.color} hover:opacity-90 text-white py-6 text-lg`}
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Assinar Agora
                </Button>
                
                <p className="text-center text-gray-500 text-xs mt-4">
                  Cancele quando quiser • Sem taxas ocultas
                </p>
              </Card>
            )
          })}
        </div>
      </section>

      {/* Benefits */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Por Que Assinar?
        </h2>
        
        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {[
            {
              icon: TrendingUp,
              title: "Resultados Comprovados",
              description: "94% dos usuários veem resultados em 30 dias"
            },
            {
              icon: Shield,
              title: "Garantia de 7 Dias",
              description: "Não gostou? Devolvemos seu dinheiro"
            },
            {
              icon: Clock,
              title: "Acesso Imediato",
              description: "Comece agora mesmo, sem espera"
            },
            {
              icon: Star,
              title: "Suporte Dedicado",
              description: "Equipe pronta para te ajudar"
            }
          ].map((benefit, i) => (
            <Card key={i} className="bg-slate-800 border-slate-700 p-6 text-center">
              <div className="inline-flex p-4 bg-gradient-to-br from-orange-500/20 to-pink-600/20 rounded-2xl mb-4">
                <benefit.icon className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-white font-semibold mb-2">{benefit.title}</h3>
              <p className="text-gray-400 text-sm">{benefit.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-12">
          Perguntas Frequentes
        </h2>
        
        <div className="max-w-3xl mx-auto space-y-4">
          {[
            {
              q: "Posso cancelar a qualquer momento?",
              a: "Sim! Você pode cancelar sua assinatura a qualquer momento, sem multas ou taxas."
            },
            {
              q: "Como funciona a garantia de 7 dias?",
              a: "Se você não estiver satisfeito nos primeiros 7 dias, devolvemos 100% do seu dinheiro."
            },
            {
              q: "Preciso de equipamentos?",
              a: "Não necessariamente. Temos treinos para casa (sem equipamentos) e para academia."
            },
            {
              q: "Posso mudar de plano depois?",
              a: "Sim! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento."
            }
          ].map((faq, i) => (
            <Card key={i} className="bg-slate-800 border-slate-700 p-6">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-gray-400">{faq.a}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-gradient-to-r from-orange-500 to-pink-600 border-0 p-12 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Pronto Para Começar?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Junte-se a mais de 10.000 pessoas que já transformaram suas vidas
          </p>
          <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 text-xl px-12 py-8 rounded-xl shadow-2xl hover:scale-105 transition-all duration-300">
            Começar Agora
            <Zap className="ml-2 w-6 h-6" />
          </Button>
        </Card>
      </section>
    </div>
  )
}
