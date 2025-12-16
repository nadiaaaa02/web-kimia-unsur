"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, RotateCcw, AlertTriangle } from "lucide-react"

const REACTIONS = [
  {
    name: "Natrium + Air",
    reactants: ["2Na(s)", "2H₂O(l)"],
    products: ["2NaOH(aq)", "H₂(g)"],
    equation: "2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g)",
    description: "Reaksi eksotermis yang menghasilkan gas hidrogen",
    danger: "Sangat reaktif! Dapat menyebabkan ledakan",
    animation: "explosion",
  },
  {
    name: "Klorin + Air",
    reactants: ["Cl₂(g)", "H₂O(l)"],
    products: ["HCl(aq)", "HClO(aq)"],
    equation: "Cl₂(g) + H₂O(l) ⇌ HCl(aq) + HClO(aq)",
    description: "Reaksi disproporsionasi menghasilkan asam",
    danger: "Gas klorin beracun",
    animation: "disproportion",
  },
  {
    name: "Natrium + Klorin",
    reactants: ["2Na(s)", "Cl₂(g)"],
    products: ["2NaCl(s)"],
    equation: "2Na(s) + Cl₂(g) → 2NaCl(s)",
    description: "Reaksi pembentukan garam dengan nyala terang",
    danger: "Reaksi sangat eksotermis",
    animation: "formation",
  },
]

export function ReactionSimulator() {
  const [selectedReaction, setSelectedReaction] = useState(REACTIONS[0])
  const [isReacting, setIsReacting] = useState(false)
  const [showProducts, setShowProducts] = useState(false)

  const startReaction = () => {
    setIsReacting(true)
    setShowProducts(false)

    setTimeout(() => {
      setShowProducts(true)
    }, 2000)

    setTimeout(() => {
      setIsReacting(false)
    }, 3000)
  }

  const reset = () => {
    setIsReacting(false)
    setShowProducts(false)
  }

  return (
    <Card className="p-6 bg-gradient-to-br from-cyan-500/5 to-blue-500/5">
      <div className="mb-6">
        <h3 className="text-2xl font-bold mb-2">Simulasi Reaksi Kimia</h3>
        <p className="text-sm text-muted-foreground">Pilih reaksi dan lihat animasi interaktifnya!</p>
      </div>

      {/* Reaction Selector */}
      <div className="mb-6 flex gap-2 flex-wrap">
        {REACTIONS.map((reaction) => (
          <Button
            key={reaction.name}
            variant={selectedReaction.name === reaction.name ? "default" : "outline"}
            onClick={() => {
              setSelectedReaction(reaction)
              reset()
            }}
            disabled={isReacting}
            size="sm"
          >
            {reaction.name}
          </Button>
        ))}
      </div>

      {/* Reaction Display */}
      <div className="mb-6 min-h-[200px] rounded-lg border-2 bg-gradient-to-br from-gray-900 to-gray-800 p-6 relative overflow-hidden">
        <div className="flex items-center justify-center gap-8 h-full">
          {/* Reactants */}
          <div className="flex flex-col gap-3">
            {selectedReaction.reactants.map((reactant, i) => (
              <div
                key={i}
                className={`px-6 py-4 rounded-lg bg-blue-500 text-white font-mono text-sm transition-all duration-1000 ${
                  isReacting ? "opacity-0 scale-50" : "opacity-100 scale-100"
                }`}
              >
                {reactant}
              </div>
            ))}
          </div>

          {/* Arrow & Animation */}
          <div className="relative">
            <div className="text-4xl text-muted-foreground">→</div>
            {isReacting && (
              <div className="absolute inset-0 flex items-center justify-center">
                {selectedReaction.animation === "explosion" && (
                  <>
                    <div className="absolute w-16 h-16 bg-orange-500 rounded-full animate-ping" />
                    <div className="absolute w-12 h-12 bg-yellow-500 rounded-full animate-pulse" />
                    <div className="absolute w-8 h-8 bg-red-500 rounded-full animate-bounce" />
                  </>
                )}
                {selectedReaction.animation === "disproportion" && (
                  <>
                    <div className="absolute w-20 h-20 bg-green-500/30 rounded-full animate-pulse" />
                    <div className="absolute w-16 h-16 bg-yellow-500/40 rounded-full animate-ping" />
                  </>
                )}
                {selectedReaction.animation === "formation" && (
                  <>
                    <div className="absolute w-24 h-24 bg-white/20 rounded-full animate-pulse" />
                    <div className="absolute w-16 h-16 bg-white/40 rounded-full animate-ping" />
                  </>
                )}
              </div>
            )}
          </div>

          {/* Products */}
          <div className="flex flex-col gap-3">
            {selectedReaction.products.map((product, i) => (
              <div
                key={i}
                className={`px-6 py-4 rounded-lg bg-green-500 text-white font-mono text-sm transition-all duration-1000 ${
                  showProducts ? "opacity-100 scale-100" : "opacity-0 scale-50"
                }`}
              >
                {product}
              </div>
            ))}
          </div>
        </div>

        {/* Reaction equation overlay */}
        {!isReacting && !showProducts && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-900/50 backdrop-blur-sm">
            <p className="text-white text-center px-4">Klik "Mulai Reaksi" untuk melihat animasi</p>
          </div>
        )}
      </div>

      {/* Equation Display */}
      <Card className="mb-4 p-4 bg-muted/50">
        <div className="text-center font-mono text-sm md:text-base">{selectedReaction.equation}</div>
      </Card>

      {/* Description */}
      <div className="mb-4 space-y-2">
        <p className="text-sm text-muted-foreground">{selectedReaction.description}</p>
        <div className="flex items-start gap-2 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/50">
          <AlertTriangle className="h-4 w-4 text-yellow-600 dark:text-yellow-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-yellow-700 dark:text-yellow-500">{selectedReaction.danger}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-3">
        <Button onClick={startReaction} disabled={isReacting} className="flex-1">
          <Play className="mr-2 h-4 w-4" />
          Mulai Reaksi
        </Button>
        <Button onClick={reset} variant="outline" disabled={isReacting}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Reset
        </Button>
      </div>
    </Card>
  )
}
