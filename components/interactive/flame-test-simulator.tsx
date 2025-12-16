"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Flame, CheckCircle2, XCircle, RotateCcw } from "lucide-react"

const FLAME_COLORS = [
  { element: "Litium (Li)", color: "#DC2626", colorName: "Merah", gradient: "from-red-600 to-red-400" },
  { element: "Natrium (Na)", color: "#EAB308", colorName: "Kuning", gradient: "from-yellow-500 to-yellow-300" },
  { element: "Kalium (K)", color: "#9333EA", colorName: "Ungu", gradient: "from-purple-600 to-purple-400" },
  { element: "Kalsium (Ca)", color: "#F97316", colorName: "Jingga", gradient: "from-orange-600 to-orange-400" },
  { element: "Barium (Ba)", color: "#22C55E", colorName: "Hijau", gradient: "from-green-600 to-green-400" },
  { element: "Tembaga (Cu)", color: "#06B6D4", colorName: "Biru Kehijauan", gradient: "from-cyan-600 to-cyan-400" },
]

export function FlameTestSimulator() {
  const [selectedElement, setSelectedElement] = useState<(typeof FLAME_COLORS)[0] | null>(null)
  const [isBurning, setIsBurning] = useState(false)
  const [guessedElement, setGuessedElement] = useState<string | null>(null)
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; message: string } | null>(null)
  const [score, setScore] = useState(0)
  const [currentQuestion, setCurrentQuestion] = useState(0)

  const startTest = () => {
    const randomElement = FLAME_COLORS[Math.floor(Math.random() * FLAME_COLORS.length)]
    setSelectedElement(randomElement)
    setIsBurning(true)
    setGuessedElement(null)
    setFeedback(null)

    setTimeout(() => setIsBurning(false), 3000)
  }

  const makeGuess = (element: string) => {
    if (!selectedElement) return

    setGuessedElement(element)

    if (element === selectedElement.element) {
      setFeedback({
        type: "success",
        message: `Benar! ${selectedElement.element} menghasilkan nyala api berwarna ${selectedElement.colorName}!`,
      })
      setScore(score + 10)
    } else {
      setFeedback({
        type: "error",
        message: `Belum tepat. Jawaban yang benar adalah ${selectedElement.element} (warna ${selectedElement.colorName})`,
      })
    }

    setCurrentQuestion(currentQuestion + 1)
  }

  const reset = () => {
    setSelectedElement(null)
    setIsBurning(false)
    setGuessedElement(null)
    setFeedback(null)
    setCurrentQuestion(0)
    setScore(0)
  }

  return (
    <Card className="p-6 bg-gradient-to-br from-orange-500/5 to-red-500/5">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-2xl font-bold mb-2">Simulasi Uji Nyala Api</h3>
          <p className="text-sm text-muted-foreground">Klik "Mulai Uji Nyala" dan tebak unsur berdasarkan warna api!</p>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Skor</div>
          <div className="text-3xl font-bold text-primary">{score}</div>
        </div>
      </div>

      {/* Flame Display */}
      <div className="mb-6 relative h-64 rounded-lg border-2 border-dashed border-muted-foreground/30 flex items-end justify-center overflow-hidden bg-gradient-to-b from-gray-900 to-gray-800">
        {isBurning && selectedElement && (
          <>
            {/* Flame */}
            <div className="absolute bottom-0 animate-flame">
              <div
                className={`w-32 h-48 bg-gradient-to-t ${selectedElement.gradient} rounded-t-full blur-sm opacity-80 animate-flicker`}
                style={{
                  filter: "blur(8px)",
                  boxShadow: `0 0 60px 20px ${selectedElement.color}`,
                }}
              />
            </div>
            <div className="absolute bottom-0 animate-flame" style={{ animationDelay: "0.1s" }}>
              <div
                className={`w-24 h-40 bg-gradient-to-t ${selectedElement.gradient} rounded-t-full blur-md opacity-90 animate-flicker`}
                style={{ animationDelay: "0.2s" }}
              />
            </div>

            {/* Glow effect */}
            <div
              className="absolute inset-0 animate-pulse"
              style={{
                background: `radial-gradient(circle at bottom, ${selectedElement.color}40 0%, transparent 70%)`,
              }}
            />
          </>
        )}

        {!isBurning && !selectedElement && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-muted-foreground text-center">Klik tombol di bawah untuk memulai uji nyala</p>
          </div>
        )}

        {!isBurning && selectedElement && !feedback && (
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-muted-foreground text-center">Nyala api telah padam. Pilih unsur yang Anda lihat!</p>
          </div>
        )}
      </div>

      {/* Element Selection */}
      {selectedElement && !isBurning && !feedback && (
        <div className="mb-6 grid grid-cols-2 md:grid-cols-3 gap-3">
          {FLAME_COLORS.map((item) => (
            <Button
              key={item.element}
              variant={guessedElement === item.element ? "default" : "outline"}
              onClick={() => makeGuess(item.element)}
              disabled={guessedElement !== null}
              className="h-auto py-3 flex flex-col items-center gap-2"
            >
              <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${item.gradient} border-2 border-white/30`} />
              <span className="text-sm">{item.element.split("(")[0].trim()}</span>
            </Button>
          ))}
        </div>
      )}

      {/* Feedback */}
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
          <p
            className={
              feedback.type === "success" ? "text-green-700 dark:text-green-400" : "text-red-700 dark:text-red-400"
            }
          >
            {feedback.message}
          </p>
        </div>
      )}

      {/* Controls */}
      <div className="flex gap-3">
        {!selectedElement && (
          <Button onClick={startTest} className="flex-1">
            <Flame className="mr-2 h-4 w-4" />
            Mulai Uji Nyala
          </Button>
        )}
        {feedback && (
          <Button onClick={startTest} className="flex-1" variant="secondary">
            <Flame className="mr-2 h-4 w-4" />
            Soal Berikutnya
          </Button>
        )}
        {selectedElement && (
          <Button onClick={reset} variant="outline">
            <RotateCcw className="mr-2 h-4 w-4" />
            Reset Permainan
          </Button>
        )}
      </div>

      {currentQuestion > 0 && (
        <div className="mt-4 text-center text-sm text-muted-foreground">
          Soal {currentQuestion} | Skor: {score} / {currentQuestion * 10}
        </div>
      )}
    </Card>
  )
}
