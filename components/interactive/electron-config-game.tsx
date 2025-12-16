"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, XCircle, RotateCcw, Sparkles } from "lucide-react"

interface Orbital {
  name: string
  maxElectrons: number
  electrons: number
}

const ELEMENTS = [
  { name: "Karbon", symbol: "C", atomicNumber: 6, config: "1s² 2s² 2p²" },
  { name: "Nitrogen", symbol: "N", atomicNumber: 7, config: "1s² 2s² 2p³" },
  { name: "Oksigen", symbol: "O", atomicNumber: 8, config: "1s² 2s² 2p⁴" },
  { name: "Natrium", symbol: "Na", atomicNumber: 11, config: "1s² 2s² 2p⁶ 3s¹" },
  { name: "Klorin", symbol: "Cl", atomicNumber: 17, config: "1s² 2s² 2p⁶ 3s² 3p⁵" },
]

export function ElectronConfigGame() {
  const [selectedElement, setSelectedElement] = useState(ELEMENTS[0])
  const [orbitals, setOrbitals] = useState<Orbital[]>([
    { name: "1s", maxElectrons: 2, electrons: 0 },
    { name: "2s", maxElectrons: 2, electrons: 0 },
    { name: "2p", maxElectrons: 6, electrons: 0 },
    { name: "3s", maxElectrons: 2, electrons: 0 },
    { name: "3p", maxElectrons: 6, electrons: 0 },
  ])
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null)
  const [score, setScore] = useState(0)

  const totalElectrons = orbitals.reduce((sum, orbital) => sum + orbital.electrons, 0)

  const addElectron = (index: number) => {
    const newOrbitals = [...orbitals]
    if (
      newOrbitals[index].electrons < newOrbitals[index].maxElectrons &&
      totalElectrons < selectedElement.atomicNumber
    ) {
      newOrbitals[index].electrons += 1
      setOrbitals(newOrbitals)
      setFeedback(null)
    }
  }

  const removeElectron = (index: number) => {
    const newOrbitals = [...orbitals]
    if (newOrbitals[index].electrons > 0) {
      newOrbitals[index].electrons -= 1
      setOrbitals(newOrbitals)
      setFeedback(null)
    }
  }

  const checkAnswer = () => {
    const userConfig = orbitals
      .filter((o) => o.electrons > 0)
      .map((o) => `${o.name}${o.electrons > 1 ? "²³⁴⁵⁶"[o.electrons - 2] || `^${o.electrons}` : "¹"}`)
      .join(" ")

    const correctConfig = selectedElement.config.replace(/\s/g, " ")

    if (userConfig === correctConfig.replace(/\s/g, " ")) {
      setFeedback({ type: "success", message: "Benar! Konfigurasi elektron Anda tepat!" })
      setScore(score + 10)
    } else {
      setFeedback({
        type: "error",
        message: `Belum tepat. Jawaban yang benar: ${selectedElement.config}`,
      })
    }
  }

  const reset = () => {
    setOrbitals(orbitals.map((o) => ({ ...o, electrons: 0 })))
    setFeedback(null)
  }

  const nextElement = () => {
    const currentIndex = ELEMENTS.indexOf(selectedElement)
    const nextIndex = (currentIndex + 1) % ELEMENTS.length
    setSelectedElement(ELEMENTS[nextIndex])
    reset()
  }

  return (
    <Card className="p-6 bg-gradient-to-br from-blue-500/5 to-purple-500/5">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold mb-2">
            Susun Konfigurasi Elektron: {selectedElement.name} ({selectedElement.symbol})
          </h3>
          <p className="text-sm text-muted-foreground">
            Nomor Atom: {selectedElement.atomicNumber} | Total Elektron: {totalElectrons}/{selectedElement.atomicNumber}
          </p>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Skor</div>
          <div className="text-3xl font-bold text-primary">{score}</div>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        {orbitals.map((orbital, index) => (
          <div
            key={orbital.name}
            className="flex items-center gap-4 p-4 rounded-lg border bg-background/50 transition-all hover:shadow-md"
          >
            <div className="w-16 text-center font-mono font-bold text-lg">{orbital.name}</div>

            <div className="flex-1 flex gap-2">
              {[...Array(orbital.maxElectrons)].map((_, i) => (
                <div
                  key={i}
                  className={`h-12 w-12 rounded-lg border-2 flex items-center justify-center text-2xl transition-all cursor-pointer ${
                    i < orbital.electrons
                      ? "bg-primary border-primary text-primary-foreground animate-bounce-in"
                      : "border-dashed border-muted-foreground/30 hover:border-primary/50"
                  }`}
                  onClick={() => (i < orbital.electrons ? removeElectron(index) : addElectron(index))}
                >
                  {i < orbital.electrons && "↑"}
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => addElectron(index)}
                disabled={orbital.electrons >= orbital.maxElectrons || totalElectrons >= selectedElement.atomicNumber}
              >
                + Elektron
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => removeElectron(index)}
                disabled={orbital.electrons === 0}
              >
                - Elektron
              </Button>
            </div>
          </div>
        ))}
      </div>

      {feedback && (
        <div
          className={`mb-4 p-4 rounded-lg flex items-start gap-3 animate-slide-down ${
            feedback.type === "success"
              ? "bg-green-500/10 border border-green-500/50"
              : "bg-red-500/10 border border-red-500/50"
          }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
          ) : (
            <XCircle className="h-5 w-5 text-red-500 flex-shrink-0 mt-0.5" />
          )}
          <div className="flex-1">
            <p
              className={
                feedback.type === "success" ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400"
              }
            >
              {feedback.message}
            </p>
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <Button onClick={checkAnswer} className="flex-1" disabled={totalElectrons !== selectedElement.atomicNumber}>
          <CheckCircle2 className="mr-2 h-4 w-4" />
          Periksa Jawaban
        </Button>
        <Button onClick={reset} variant="outline">
          <RotateCcw className="mr-2 h-4 w-4" />
          Reset
        </Button>
        <Button onClick={nextElement} variant="secondary">
          <Sparkles className="mr-2 h-4 w-4" />
          Elemen Berikutnya
        </Button>
      </div>
    </Card>
  )
}
