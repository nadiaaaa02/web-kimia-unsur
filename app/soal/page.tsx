"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle2, XCircle, RotateCcw, BookOpen, Award, User } from "lucide-react"
import { Input } from "@/components/ui/input"

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  difficulty: "mudah" | "sedang" | "sulit"
  topic: string
}

export const questions: Question[] = [
  {
    id: 1,
    question: "Unsur yang memiliki energi ionisasi paling rendah dalam golongan alkali adalah...",
    options: ["Litium (Li)", "Natrium (Na)", "Kalium (K)", "Cesium (Cs)"],
    correctAnswer: 3,
    explanation:
      "Cesium memiliki energi ionisasi paling rendah karena elektron valensinya paling jauh dari inti, sehingga paling mudah dilepaskan.",
    difficulty: "mudah",
    topic: "Alkali",
  },
  {
    id: 2,
    question: "Warna nyala yang dihasilkan oleh natrium (Na) dalam uji nyala adalah...",
    options: ["Merah", "Kuning", "Ungu", "Hijau"],
    correctAnswer: 1,
    explanation:
      "Natrium menghasilkan warna nyala kuning yang khas, sering digunakan dalam lampu jalan (lampu natrium).",
    difficulty: "mudah",
    topic: "Alkali",
  },
  {
    id: 3,
    question: "Halogen yang merupakan oksidator terkuat adalah...",
    options: ["Fluor (F₂)", "Klor (Cl₂)", "Brom (Br₂)", "Iodin (I₂)"],
    correctAnswer: 0,
    explanation:
      "Fluor adalah oksidator terkuat karena memiliki keelektronegatifan tertinggi dan ukuran atom paling kecil, sehingga sangat mudah menerima elektron.",
    difficulty: "mudah",
    topic: "Halogen",
  },
  {
    id: 4,
    question: "Gas mulia yang dapat membentuk senyawa dengan fluor adalah...",
    options: ["Helium (He)", "Neon (Ne)", "Argon (Ar)", "Xenon (Xe)"],
    correctAnswer: 3,
    explanation:
      "Xenon dapat membentuk senyawa seperti XeF₂, XeF₄, dan XeO₃ karena memiliki energi ionisasi yang relatif rendah dibanding gas mulia lain dan dapat menggunakan orbital d untuk berikatan.",
    difficulty: "sedang",
    topic: "Gas Mulia",
  },
  {
    id: 5,
    question: "Proses pembuatan natrium dilakukan melalui elektrolisis leburan NaCl yang disebut...",
    options: ["Proses Haber", "Proses Down", "Proses Deacon", "Proses Tanur Tinggi"],
    correctAnswer: 1,
    explanation:
      "Proses Down adalah metode elektrolisis leburan NaCl untuk menghasilkan logam natrium di katoda dan gas klorin di anoda.",
    difficulty: "sedang",
    topic: "Alkali",
  },
  {
    id: 6,
    question: "Dalam reaksi pendesakan halogen, Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂, dapat terjadi karena...",
    options: [
      "Cl₂ adalah reduktor lebih kuat dari Br₂",
      "Cl₂ adalah oksidator lebih kuat dari Br₂",
      "Br⁻ adalah oksidator lebih kuat dari Cl⁻",
      "Br⁻ lebih mudah teroksidasi dari Cl⁻",
    ],
    correctAnswer: 1,
    explanation:
      "Cl₂ adalah oksidator lebih kuat dari Br₂, sehingga dapat mengoksidasi Br⁻ menjadi Br₂ sambil direduksi menjadi Cl⁻.",
    difficulty: "sedang",
    topic: "Halogen",
  },
  {
    id: 7,
    question: "Sifat khas logam transisi yang menyebabkan senyawanya berwarna adalah...",
    options: [
      "Adanya elektron tidak berpasangan",
      "Transisi elektron d-d",
      "Bilangan oksidasi yang tinggi",
      "Pembentukan ion kompleks",
    ],
    correctAnswer: 1,
    explanation:
      "Warna pada senyawa logam transisi disebabkan oleh transisi elektron d-d, di mana elektron dalam orbital d melompat ke tingkat energi lebih tinggi dengan menyerap cahaya tampak.",
    difficulty: "sulit",
    topic: "Transisi",
  },
  {
    id: 8,
    question: "Dalam ion kompleks [Fe(CN)₆]³⁻, bilangan koordinasi Fe adalah...",
    options: ["3", "4", "5", "6"],
    correctAnswer: 3,
    explanation:
      "Bilangan koordinasi adalah jumlah ligan yang terikat langsung pada ion pusat. Dalam [Fe(CN)₆]³⁻, ada 6 ligan CN⁻ yang terikat pada Fe³⁺, sehingga bilangan koordinasinya adalah 6.",
    difficulty: "sedang",
    topic: "Transisi",
  },
  {
    id: 9,
    question: "Urutan yang tepat untuk kekuatan reduktor logam alkali dalam larutan adalah...",
    options: ["Li > Na > K > Rb > Cs", "Cs > Rb > K > Na > Li", "Li > K > Na > Rb > Cs", "K > Li > Na > Cs > Rb"],
    correctAnswer: 2,
    explanation:
      "Dalam larutan, Li adalah reduktor terkuat karena memiliki energi hidrasi yang sangat tinggi. Urutan yang benar adalah Li > K > Na > Rb > Cs.",
    difficulty: "sulit",
    topic: "Alkali",
  },
  {
    id: 10,
    question: "Reaksi yang terjadi di anoda dalam proses elektrolisis larutan NaCl (proses klor-alkali) adalah...",
    options: ["2H₂O + 2e⁻ → H₂ + 2OH⁻", "Na⁺ + e⁻ → Na", "2Cl⁻ → Cl₂ + 2e⁻", "2H⁺ + 2e⁻ → H₂"],
    correctAnswer: 2,
    explanation:
      "Di anoda (oksidasi), ion Cl⁻ kehilangan elektron membentuk gas Cl₂: 2Cl⁻ → Cl₂ + 2e⁻. Sedangkan di katoda (reduksi), air tereduksi menjadi H₂ dan OH⁻.",
    difficulty: "sedang",
    topic: "Halogen",
  },
  {
    id: 11,
    question: "Logam yang bersifat paramagnetik memiliki...",
    options: [
      "Semua elektron berpasangan",
      "Elektron tidak berpasangan",
      "Konfigurasi elektron gas mulia",
      "Orbital d yang penuh",
    ],
    correctAnswer: 1,
    explanation:
      "Paramagnetisme terjadi karena adanya elektron tidak berpasangan yang memberikan momen magnetik, sehingga tertarik ke medan magnet.",
    difficulty: "mudah",
    topic: "Transisi",
  },
  {
    id: 12,
    question:
      "Gas mulia yang digunakan dalam balon udara karena sifatnya yang ringan dan tidak mudah terbakar adalah...",
    options: ["Helium", "Neon", "Argon", "Xenon"],
    correctAnswer: 0,
    explanation:
      "Helium digunakan dalam balon udara karena merupakan gas paling ringan kedua setelah hidrogen, namun jauh lebih aman karena tidak mudah terbakar (inert).",
    difficulty: "mudah",
    topic: "Gas Mulia",
  },
  {
    id: 13,
    question: "Dalam proses tanur tinggi pembuatan besi, fungsi batu kapur (CaCO₃) adalah...",
    options: ["Sebagai bahan bakar", "Sebagai reduktor", "Mengikat pengotor membentuk terak", "Menghasilkan gas CO₂"],
    correctAnswer: 2,
    explanation:
      "Batu kapur terurai menjadi CaO yang bereaksi dengan pengotor seperti SiO₂ membentuk terak (CaSiO₃) yang mengapung di atas besi cair dan dapat dipisahkan.",
    difficulty: "sedang",
    topic: "Transisi",
  },
  {
    id: 14,
    question: "Pernyataan yang SALAH tentang halogen adalah...",
    options: [
      "Halogen membentuk molekul diatomik",
      "Titik didih halogen meningkat dari F₂ ke I₂",
      "Afinitas elektron halogen meningkat dari F ke I",
      "Halogen adalah oksidator kuat",
    ],
    correctAnswer: 2,
    explanation:
      "Afinitas elektron MENURUN dari Cl ke I (bukan meningkat dari F ke I). Menariknya, Cl memiliki afinitas elektron lebih negatif dari F karena atom F terlalu kecil sehingga tolakan elektron dalam ion F⁻ cukup besar.",
    difficulty: "sulit",
    topic: "Halogen",
  },
  {
    id: 15,
    question: "Anomali konfigurasi elektron terjadi pada kromium (Cr, Z=24) yaitu...",
    options: ["[Ar] 4s² 3d⁴", "[Ar] 4s¹ 3d⁵", "[Ar] 4s² 3d⁵", "[Ar] 4s¹ 3d⁴"],
    correctAnswer: 1,
    explanation:
      "Kromium memiliki konfigurasi [Ar] 4s¹ 3d⁵ (bukan 4s² 3d⁴) karena orbital d yang setengah penuh (d⁵) lebih stabil secara energi.",
    difficulty: "sulit",
    topic: "Pengantar",
  },
]

export default function SoalPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null))
  const [showResults, setShowResults] = useState(false)
  const [filter, setFilter] = useState<"semua" | "mudah" | "sedang" | "sulit">("semua")
  const [studentName, setStudentName] = useState("")
  const [showNameInput, setShowNameInput] = useState(true)

  const filteredQuestions = filter === "semua" ? questions : questions.filter((q) => q.difficulty === filter)

  const saveResultToLocalStorage = (score: number, percentage: number) => {
    const result = {
      id: Date.now(),
      name: studentName,
      score,
      total: filteredQuestions.length,
      percentage,
      date: new Date().toISOString(),
      answers: selectedAnswers,
    }

    const existingResults = JSON.parse(localStorage.getItem("studentResults") || "[]")
    existingResults.push(result)
    localStorage.setItem("studentResults", JSON.stringify(existingResults))
  }

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < filteredQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = () => {
    const score = calculateScore()
    saveResultToLocalStorage(score.correct, Number.parseInt(score.percentage))
    setShowResults(true)
  }

  const handleReset = () => {
    setCurrentQuestion(0)
    setSelectedAnswers(Array(questions.length).fill(null))
    setShowResults(false)
    setShowNameInput(true)
  }

  const calculateScore = () => {
    let correct = 0
    filteredQuestions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correctAnswer) {
        correct++
      }
    })
    return {
      correct,
      total: filteredQuestions.length,
      percentage: ((correct / filteredQuestions.length) * 100).toFixed(0),
    }
  }

  if (showNameInput) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 max-w-md w-full">
          <div className="text-center mb-6">
            <User className="h-12 w-12 mx-auto mb-4 text-primary" />
            <h2 className="text-2xl font-bold mb-2">Selamat Datang!</h2>
            <p className="text-muted-foreground">Masukkan nama Anda sebelum memulai soal</p>
          </div>
          <Input
            placeholder="Nama lengkap"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            className="mb-4"
            onKeyDown={(e) => e.key === "Enter" && studentName.trim() && setShowNameInput(false)}
          />
          <Button onClick={() => setShowNameInput(false)} disabled={!studentName.trim()} className="w-full" size="lg">
            Mulai Mengerjakan
          </Button>
        </Card>
      </div>
    )
  }

  const question = filteredQuestions[currentQuestion]
  const score = calculateScore()

  if (showResults) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <Card className="p-8 text-center">
              <Award className="mx-auto mb-6 h-20 w-20 text-primary" />
              <h1 className="mb-4 text-3xl font-bold">Hasil Kuis</h1>
              <p className="text-lg text-muted-foreground mb-4">{studentName}</p>
              <div className="mb-6">
                <div className="mb-2 text-6xl font-bold text-primary">{score.percentage}%</div>
                <div className="text-lg text-muted-foreground">
                  {score.correct} dari {score.total} jawaban benar
                </div>
              </div>

              <div className="mb-8">
                {Number.parseInt(score.percentage) >= 80 && (
                  <Alert className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <AlertDescription className="text-green-700 dark:text-green-400">
                      Luar biasa! Pemahaman Anda tentang kimia unsur sangat baik!
                    </AlertDescription>
                  </Alert>
                )}
                {Number.parseInt(score.percentage) >= 60 && Number.parseInt(score.percentage) < 80 && (
                  <Alert className="border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950">
                    <CheckCircle2 className="h-4 w-4 text-blue-600" />
                    <AlertDescription className="text-blue-700 dark:text-blue-400">
                      Bagus! Anda memiliki pemahaman yang solid. Terus belajar!
                    </AlertDescription>
                  </Alert>
                )}
                {Number.parseInt(score.percentage) < 60 && (
                  <Alert>
                    <BookOpen className="h-4 w-4" />
                    <AlertDescription>Jangan berkecil hati! Review kembali materi dan coba lagi.</AlertDescription>
                  </Alert>
                )}
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Pembahasan Jawaban</h3>
                {filteredQuestions.map((q, index) => {
                  const userAnswer = selectedAnswers[index]
                  const isCorrect = userAnswer === q.correctAnswer
                  return (
                    <Card
                      key={q.id}
                      className={`p-4 text-left ${
                        isCorrect
                          ? "border-green-200 bg-green-50/50 dark:border-green-800 dark:bg-green-950/50"
                          : "border-red-200 bg-red-50/50 dark:border-red-800 dark:bg-red-950/50"
                      }`}
                    >
                      <div className="mb-2 flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="mb-2 font-semibold">
                            {index + 1}. {q.question}
                          </div>
                          <div className="mb-2 text-sm">
                            <span className="font-semibold">Jawaban Anda: </span>
                            <span className={!isCorrect ? "text-red-600 dark:text-red-400" : ""}>
                              {userAnswer !== null ? q.options[userAnswer] : "Tidak dijawab"}
                            </span>
                          </div>
                          {!isCorrect && (
                            <div className="mb-2 text-sm">
                              <span className="font-semibold">Jawaban Benar: </span>
                              <span className="text-green-600 dark:text-green-400">{q.options[q.correctAnswer]}</span>
                            </div>
                          )}
                          <div className="text-sm text-muted-foreground">
                            <strong>Penjelasan:</strong> {q.explanation}
                          </div>
                        </div>
                        {isCorrect ? (
                          <CheckCircle2 className="h-6 w-6 flex-shrink-0 text-green-600" />
                        ) : (
                          <XCircle className="h-6 w-6 flex-shrink-0 text-red-600" />
                        )}
                      </div>
                    </Card>
                  )
                })}
              </div>

              <Button onClick={handleReset} size="lg" className="mt-8">
                <RotateCcw className="mr-2 h-5 w-5" />
                Coba Lagi
              </Button>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b bg-gradient-to-b from-primary/10 to-background py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-4 text-4xl font-bold tracking-tight lg:text-5xl">Bank Soal Kimia Unsur</h1>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Uji pemahaman Anda tentang kimia unsur dengan soal pilihan ganda yang mencakup semua materi
            </p>
            <Badge variant="secondary" className="mt-4">
              <User className="mr-1 h-4 w-4" />
              {studentName}
            </Badge>
          </div>
        </div>
      </section>

      {/* Quiz Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-3xl">
          {/* Filter */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="font-semibold">Filter Kesulitan:</span>
            <div className="flex gap-2">
              <Button variant={filter === "semua" ? "default" : "outline"} size="sm" onClick={() => setFilter("semua")}>
                Semua
              </Button>
              <Button variant={filter === "mudah" ? "default" : "outline"} size="sm" onClick={() => setFilter("mudah")}>
                Mudah
              </Button>
              <Button
                variant={filter === "sedang" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter("sedang")}
              >
                Sedang
              </Button>
              <Button variant={filter === "sulit" ? "default" : "outline"} size="sm" onClick={() => setFilter("sulit")}>
                Sulit
              </Button>
            </div>
          </div>

          <Card className="p-6">
            {/* Question Header */}
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Badge variant="outline">
                  Soal {currentQuestion + 1} / {filteredQuestions.length}
                </Badge>
                <Badge
                  className={
                    question.difficulty === "mudah"
                      ? "bg-green-500"
                      : question.difficulty === "sedang"
                        ? "bg-yellow-500"
                        : "bg-red-500"
                  }
                >
                  {question.difficulty}
                </Badge>
                <Badge variant="secondary">{question.topic}</Badge>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-primary transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / filteredQuestions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question */}
            <div className="mb-8">
              <h3 className="mb-6 text-xl font-semibold leading-relaxed">{question.question}</h3>

              <RadioGroup
                value={selectedAnswers[currentQuestion]?.toString() ?? ""}
                onValueChange={(value) => handleAnswerSelect(Number.parseInt(value))}
              >
                <div className="space-y-3">
                  {question.options.map((option, index) => (
                    <div
                      key={index}
                      className={`flex items-center space-x-3 rounded-lg border-2 p-4 transition-colors ${
                        selectedAnswers[currentQuestion] === index
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                      <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer text-base leading-relaxed">
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between">
              <Button onClick={handlePrevious} disabled={currentQuestion === 0} variant="outline">
                Sebelumnya
              </Button>

              <div className="flex gap-2">
                {currentQuestion === filteredQuestions.length - 1 ? (
                  <Button
                    onClick={handleSubmit}
                    disabled={selectedAnswers.some((a) => a === null)}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <CheckCircle2 className="mr-2 h-5 w-5" />
                    Selesai
                  </Button>
                ) : (
                  <Button onClick={handleNext} disabled={selectedAnswers[currentQuestion] === null}>
                    Selanjutnya
                  </Button>
                )}
              </div>
            </div>

            {/* Answer Status */}
            <div className="mt-6 border-t pt-6">
              <div className="text-sm text-muted-foreground">
                Terjawab: {selectedAnswers.filter((a) => a !== null).length} / {filteredQuestions.length}
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {filteredQuestions.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentQuestion(index)}
                    className={`flex h-10 w-10 items-center justify-center rounded-md border-2 text-sm font-semibold transition-colors ${
                      currentQuestion === index
                        ? "border-primary bg-primary text-primary-foreground"
                        : selectedAnswers[index] !== null
                          ? "border-primary bg-primary/10 text-primary hover:bg-primary/20"
                          : "border-muted bg-background hover:border-primary/50"
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
