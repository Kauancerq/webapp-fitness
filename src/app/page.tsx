"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Dumbbell, Trophy, Star, CheckCircle, TrendingUp, Users, Zap } from "lucide-react"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 to-pink-600/10" />
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <div className="text-center max-w-4xl mx-auto">
            <Badge className="mb-6 bg-gradient-to-r from-orange-500 to-pink-600 text-white border-0 px-4 py-2 text-sm">
              <Zap className="w-4 h-4 mr-2 inline" />
              Transforme seu corpo e mente
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Treinos Personalizados
              <span className="block bg-gradient-to-r from-orange-400 to-pink-600 bg-clip-text text-transparent">
                Para Seus Objetivos
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Do iniciante ao atleta de alto rendimento. Seu plano de treino completo, científico e adaptado para você.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/quiz">
                <Button size="lg" className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white text-lg px-8 py-6 rounded-xl shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105">
                  Comece Agora - É Grátis
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-2 border-gray-600 text-white hover:bg-white/10 text-lg px-8 py-6 rounded-xl">
                Ver Como Funciona
              </Button>
            </div>
            <p className="text-sm text-gray-400 mt-4">
              <CheckCircle className="w-4 h-4 inline mr-1 text-green-500" />
              Mais de 10.000 pessoas já transformaram seus corpos
            </p>
          </div>
        </div>
      </section>

      {/* Modos Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Escolha Seu Caminho
          </h2>
          <p className="text-xl text-gray-400">
            Dois modos profissionais para diferentes objetivos
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Modo Fitness */}
          <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-orange-500/30 p-8 hover:border-orange-500 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-orange-500/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-gradient-to-br from-orange-500 to-pink-600 rounded-2xl">
                <Dumbbell className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Modo Fitness</h3>
                <p className="text-gray-400">Para todos os níveis</p>
              </div>
            </div>
            
            <ul className="space-y-3 mb-8">
              {[
                "Treinos personalizados para casa ou academia",
                "Biblioteca completa de vídeos técnicos",
                "Planilhas semanais e mensais",
                "Avaliações físicas em casa",
                "Progressões automáticas",
                "Adaptação para iniciantes e avançados"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link href="/quiz?mode=fitness">
              <Button className="w-full bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white py-6 rounded-xl text-lg">
                Começar Modo Fitness
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </Card>

          {/* Modo Alto Rendimento */}
          <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-cyan-500/30 p-8 hover:border-cyan-500 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/20">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Alto Rendimento</h3>
                <p className="text-gray-400">Para atletas sérios</p>
              </div>
            </div>
            
            <ul className="space-y-3 mb-8">
              {[
                "Periodização completa (anual/mensal/semanal)",
                "Controle de carga e RPE",
                "Monitoramento de fadiga e overtraining",
                "Avaliações de performance atlética",
                "Ciclos: Base, Específico, Competitivo",
                "Gráficos de evolução e relatórios"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-gray-300">
                  <CheckCircle className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <Link href="/quiz?mode=performance">
              <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white py-6 rounded-xl text-lg">
                Começar Alto Rendimento
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </Card>
        </div>
      </section>

      {/* Resultados Section */}
      <section className="container mx-auto px-4 py-16 md:py-24 bg-gradient-to-r from-slate-900/50 to-slate-800/50 rounded-3xl my-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Resultados Reais
          </h2>
          <p className="text-xl text-gray-400">
            Veja o que nossos usuários alcançaram
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              name: "Carlos M.",
              result: "Perdeu 18kg em 4 meses",
              quote: "Nunca imaginei que conseguiria. O quiz me mostrou exatamente o que eu precisava ouvir.",
              image: "💪"
            },
            {
              name: "Ana Silva",
              result: "Ganhou 8kg de massa magra",
              quote: "A periodização do modo alto rendimento me levou a outro nível. Competindo profissionalmente agora!",
              image: "🏆"
            },
            {
              name: "Roberto L.",
              result: "De sedentário a maratonista",
              quote: "O acompanhamento emocional fez toda diferença. Não é só treino, é transformação completa.",
              image: "🎯"
            }
          ].map((testimonial, i) => (
            <Card key={i} className="bg-slate-800 border-slate-700 p-6 hover:border-orange-500/50 transition-all duration-300">
              <div className="text-5xl mb-4">{testimonial.image}</div>
              <div className="flex items-center gap-2 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <h4 className="text-xl font-bold text-white mb-2">{testimonial.name}</h4>
              <p className="text-orange-500 font-semibold mb-3">{testimonial.result}</p>
              <p className="text-gray-400 italic">"{testimonial.quote}"</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {[
            { icon: Users, value: "10.000+", label: "Usuários Ativos" },
            { icon: TrendingUp, value: "94%", label: "Taxa de Sucesso" },
            { icon: Dumbbell, value: "500+", label: "Exercícios" },
            { icon: Trophy, value: "1.200+", label: "Objetivos Alcançados" }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="inline-flex p-4 bg-gradient-to-br from-orange-500/20 to-pink-600/20 rounded-2xl mb-4">
                <stat.icon className="w-8 h-8 text-orange-500" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Final */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <Card className="bg-gradient-to-r from-orange-500 to-pink-600 border-0 p-12 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Pronto Para Transformar Sua Vida?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Comece agora com nosso quiz personalizado. Em 3 minutos você terá seu plano completo.
          </p>
          <Link href="/quiz">
            <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 text-xl px-12 py-8 rounded-xl shadow-2xl hover:scale-105 transition-all duration-300">
              Fazer Quiz Gratuito Agora
              <ArrowRight className="ml-2 w-6 h-6" />
            </Button>
          </Link>
          <p className="text-white/80 mt-6 text-sm">
            Sem cartão de crédito • Resultados imediatos • 100% personalizado
          </p>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8">
        <div className="container mx-auto px-4 text-center text-gray-500">
          <p>© 2024 FitPro. Transformando vidas através do treino inteligente.</p>
        </div>
      </footer>
    </div>
  )
}
