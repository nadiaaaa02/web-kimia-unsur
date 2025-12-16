"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Users,
  Award,
  FileText,
  Lock,
  Eye,
  AlertCircle,
  Trash2,
} from "lucide-react"
import { questions } from "@/app/soal/page"

interface StudentResult {
  id: number
  name: string
  score: number
  total: number
  percentage: number
  date: string
  answers: number[]
}

export default function DasborGuruPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [selectedStudent, setSelectedStudent] = useState<number | null>(null)
  const [studentResults, setStudentResults] = useState<StudentResult[]>([])

  useEffect(() => {
    if (isAuthenticated) {
      loadStudentResults()
    }
  }, [isAuthenticated])

  const loadStudentResults = () => {
    const results = JSON.parse(localStorage.getItem("studentResults") || "[]")
    setStudentResults(results)
  }

  const clearAllResults = () => {
    if (confirm("Apakah Anda yakin ingin menghapus semua data hasil ujian?")) {
      localStorage.removeItem("studentResults")
      setStudentResults([])
    }
  }

  const handleLogin = () => {
    if (password === "guru123") {
      setIsAuthenticated(true)
      setError("")
    } else {
      setError("Password salah! Silakan coba lagi.")
    }
  }

  // Analisis kesalahan umum
  const analyzeCommonErrors = () => {
    const errorCount: { [key: number]: number } = {}
    studentResults.forEach((student) => {
      student.answers.forEach((answer, index) => {
        if (answer !== questions[index].correctAnswer) {
          errorCount[index] = (errorCount[index] || 0) + 1
        }
      })
    })
    return Object.entries(errorCount)
      .map(([questionIndex, count]) => ({
        question: questions[Number.parseInt(questionIndex)],
        errorCount: count,
        errorRate: studentResults.length > 0 ? ((count / studentResults.length) * 100).toFixed(0) : "0",
      }))
      .sort((a, b) => b.errorCount - a.errorCount)
      .slice(0, 5)
  }

  const commonErrors = analyzeCommonErrors()

  // Statistik keseluruhan
  const overallStats = {
    totalStudents: studentResults.length,
    averageScore:
      studentResults.length > 0
        ? (studentResults.reduce((sum, s) => sum + s.percentage, 0) / studentResults.length).toFixed(1)
        : "0",
    highestScore: studentResults.length > 0 ? Math.max(...studentResults.map((s) => s.percentage)) : 0,
    lowestScore: studentResults.length > 0 ? Math.min(...studentResults.map((s) => s.percentage)) : 0,
    passRate:
      studentResults.length > 0
        ? ((studentResults.filter((s) => s.percentage >= 70).length / studentResults.length) * 100).toFixed(0)
        : "0",
  }

  // Analisis per topik
  const topicAnalysis = () => {
    const topics = ["Alkali", "Halogen", "Gas Mulia", "Transisi", "Pengantar"]
    return topics.map((topic) => {
      const topicQuestions = questions.filter((q) => q.topic === topic)
      let totalCorrect = 0
      let totalAttempts = 0

      studentResults.forEach((student) => {
        topicQuestions.forEach((q) => {
          const questionIndex = questions.findIndex((ques) => ques.id === q.id)
          if (student.answers[questionIndex] === q.correctAnswer) {
            totalCorrect++
          }
          totalAttempts++
        })
      })

      return {
        topic,
        accuracy: totalAttempts > 0 ? ((totalCorrect / totalAttempts) * 100).toFixed(0) : "0",
        totalQuestions: topicQuestions.length,
      }
    })
  }

  const topicStats = topicAnalysis()

  // Analisis per kesulitan
  const difficultyAnalysis = () => {
    const difficulties = ["mudah", "sedang", "sulit"] as const
    return difficulties.map((difficulty) => {
      const diffQuestions = questions.filter((q) => q.difficulty === difficulty)
      let totalCorrect = 0
      let totalAttempts = 0

      studentResults.forEach((student) => {
        diffQuestions.forEach((q) => {
          const questionIndex = questions.findIndex((ques) => ques.id === q.id)
          if (student.answers[questionIndex] === q.correctAnswer) {
            totalCorrect++
          }
          totalAttempts++
        })
      })

      return {
        difficulty,
        accuracy: totalAttempts > 0 ? ((totalCorrect / totalAttempts) * 100).toFixed(0) : "0",
        totalQuestions: diffQuestions.length,
      }
    })
  }

  const difficultyStats = difficultyAnalysis()

  // Rekomendasi pembelajaran
  const getRecommendations = () => {
    const recommendations = []

    // Rekomendasi berdasarkan topik dengan akurasi rendah
    topicStats.forEach((stat) => {
      if (Number.parseInt(stat.accuracy) < 60) {
        recommendations.push({
          type: "Topik Lemah",
          message: `Fokus pada materi ${stat.topic} - tingkat penguasaan masih di bawah 60%`,
          action: "Berikan penjelasan tambahan dan contoh soal lebih banyak",
        })
      }
    })

    // Rekomendasi berdasarkan kesalahan umum
    if (commonErrors.length > 0 && Number.parseInt(commonErrors[0].errorRate) > 50) {
      recommendations.push({
        type: "Soal Sulit",
        message: `Lebih dari 50% siswa kesulitan dengan: "${commonErrors[0].question.question}"`,
        action: "Bahas ulang konsep ini dengan pendekatan berbeda",
      })
    }

    // Rekomendasi berdasarkan tingkat kelulusan
    if (Number.parseInt(overallStats.passRate) < 70) {
      recommendations.push({
        type: "Tingkat Kelulusan Rendah",
        message: "Kurang dari 70% siswa mencapai nilai minimal",
        action: "Pertimbangkan untuk review materi secara menyeluruh",
      })
    }

    return recommendations
  }

  const recommendations = getRecommendations()

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/20 via-background to-secondary/20">
        <Card className="w-full max-w-md p-8">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Lock className="h-8 w-8 text-primary" />
            </div>
            <h1 className="mb-2 text-2xl font-bold">Dasbor Guru</h1>
            <p className="text-sm text-muted-foreground">Masukkan password untuk mengakses dashboard penilaian</p>
          </div>

          <div className="space-y-4">
            <div>
              <Input
                type="password"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className="text-center"
              />
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button onClick={handleLogin} className="w-full" size="lg">
              <Eye className="mr-2 h-5 w-5" />
              Masuk
            </Button>

            <div className="mt-4 rounded-lg bg-muted/50 p-3 text-center text-xs text-muted-foreground">
              <p>Demo Password: guru123</p>
            </div>
          </div>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b bg-gradient-to-b from-primary/10 to-background py-12">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-6xl">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="mb-4 text-4xl font-bold tracking-tight lg:text-5xl">Dasbor Guru</h1>
                <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                  Analisis hasil latihan siswa, identifikasi kesalahan umum, dan panduan tindak lanjut pembelajaran
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={clearAllResults} className="text-red-600 bg-transparent">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Hapus Data
                </Button>
                <Button variant="outline" onClick={() => setIsAuthenticated(false)}>
                  Keluar
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-6xl">
          {studentResults.length === 0 && (
            <Alert className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Belum ada data hasil ujian siswa. Data akan muncul setelah siswa menyelesaikan soal di halaman Bank
                Soal.
              </AlertDescription>
            </Alert>
          )}

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Ringkasan</TabsTrigger>
              <TabsTrigger value="students">Data Siswa</TabsTrigger>
              <TabsTrigger value="analysis">Analisis</TabsTrigger>
              <TabsTrigger value="answer-key">Kunci Jawaban</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Stats Cards */}
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Siswa</p>
                      <p className="text-3xl font-bold">{overallStats.totalStudents}</p>
                    </div>
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Rata-rata Nilai</p>
                      <p className="text-3xl font-bold">{overallStats.averageScore}%</p>
                    </div>
                    <BarChart3 className="h-8 w-8 text-blue-500" />
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Tingkat Kelulusan</p>
                      <p className="text-3xl font-bold">{overallStats.passRate}%</p>
                    </div>
                    <Award className="h-8 w-8 text-green-500" />
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Nilai Tertinggi</p>
                      <p className="text-3xl font-bold">{overallStats.highestScore}%</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-orange-500" />
                  </div>
                </Card>
              </div>

              {/* Topic Performance */}
              <Card className="p-6">
                <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                  <BarChart3 className="h-5 w-5" />
                  Performa Per Topik
                </h3>
                <div className="space-y-4">
                  {topicStats.map((stat) => (
                    <div key={stat.topic}>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-medium">{stat.topic}</span>
                        <Badge variant="secondary">{stat.accuracy}% akurasi</Badge>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                        <div
                          className={`h-full transition-all ${
                            Number.parseInt(stat.accuracy) >= 80
                              ? "bg-green-500"
                              : Number.parseInt(stat.accuracy) >= 60
                                ? "bg-yellow-500"
                                : "bg-red-500"
                          }`}
                          style={{ width: `${stat.accuracy}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Common Errors */}
              {commonErrors.length > 0 && (
                <Card className="p-6">
                  <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                    <AlertCircle className="h-5 w-5 text-red-500" />5 Soal dengan Kesalahan Terbanyak
                  </h3>
                  <div className="space-y-4">
                    {commonErrors.map((error) => (
                      <div key={error.question.id} className="rounded-lg border p-4">
                        <div className="mb-2 flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="mb-1 flex items-center gap-2">
                              <Badge variant="destructive">{error.errorRate}% siswa salah</Badge>
                              <Badge variant="outline">{error.question.topic}</Badge>
                              <Badge
                                className={
                                  error.question.difficulty === "mudah"
                                    ? "bg-green-500"
                                    : error.question.difficulty === "sedang"
                                      ? "bg-yellow-500"
                                      : "bg-red-500"
                                }
                              >
                                {error.question.difficulty}
                              </Badge>
                            </div>
                            <p className="font-medium">{error.question.question}</p>
                            <p className="mt-2 text-sm text-muted-foreground">
                              <strong>Jawaban benar:</strong> {error.question.options[error.question.correctAnswer]}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {recommendations.length > 0 && (
                <Card className="p-6 border-orange-200 bg-orange-50/50 dark:border-orange-800 dark:bg-orange-950/50">
                  <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                    <BookOpen className="h-5 w-5 text-orange-600" />
                    Rekomendasi Tindak Lanjut
                  </h3>
                  <div className="space-y-3">
                    {recommendations.map((rec, index) => (
                      <div key={index} className="rounded-lg border border-orange-200 bg-white dark:bg-background p-4">
                        <Badge className="mb-2 bg-orange-500">{rec.type}</Badge>
                        <p className="font-medium mb-1">{rec.message}</p>
                        <p className="text-sm text-muted-foreground">💡 {rec.action}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </TabsContent>

            {/* Students Tab */}
            <TabsContent value="students" className="space-y-6">
              <Card className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="flex items-center gap-2 text-xl font-semibold">
                    <Users className="h-5 w-5" />
                    Daftar Siswa ({studentResults.length})
                  </h3>
                </div>

                {studentResults.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Belum ada data siswa yang mengerjakan soal</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {studentResults.map((student) => (
                      <div
                        key={student.id}
                        className="flex items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors cursor-pointer"
                        onClick={() => setSelectedStudent(selectedStudent === student.id ? null : student.id)}
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <p className="font-semibold">{student.name}</p>
                            <Badge
                              variant={
                                student.percentage >= 80
                                  ? "default"
                                  : student.percentage >= 60
                                    ? "secondary"
                                    : "destructive"
                              }
                            >
                              {student.percentage}%
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {student.score} / {student.total} benar •{" "}
                            {new Date(student.date).toLocaleDateString("id-ID")}
                          </p>
                        </div>
                        <Button variant="ghost" size="sm">
                          {selectedStudent === student.id ? "Tutup" : "Detail"}
                        </Button>
                      </div>
                    ))}

                    {/* Detail Jawaban Siswa */}
                    {selectedStudent !== null && (
                      <Card className="p-6 border-primary">
                        <h4 className="font-semibold mb-4 text-lg">
                          Detail Jawaban - {studentResults.find((s) => s.id === selectedStudent)?.name}
                        </h4>
                        <div className="space-y-3">
                          {questions.map((q, index) => {
                            const student = studentResults.find((s) => s.id === selectedStudent)
                            const userAnswer = student?.answers[index]
                            const isCorrect = userAnswer === q.correctAnswer

                            return (
                              <div
                                key={q.id}
                                className={`p-3 rounded-lg border ${
                                  isCorrect ? "border-green-200 bg-green-50/30" : "border-red-200 bg-red-50/30"
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  {isCorrect ? (
                                    <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-1" />
                                  ) : (
                                    <XCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-1" />
                                  )}
                                  <div className="flex-1">
                                    <p className="font-medium text-sm mb-1">
                                      {index + 1}. {q.question}
                                    </p>
                                    <p className="text-sm">
                                      <span className="font-medium">Jawaban siswa: </span>
                                      <span className={!isCorrect ? "text-red-600" : "text-green-600"}>
                                        {userAnswer !== undefined ? q.options[userAnswer] : "Tidak dijawab"}
                                      </span>
                                    </p>
                                    {!isCorrect && (
                                      <p className="text-sm text-muted-foreground">
                                        <span className="font-medium">Jawaban benar: </span>
                                        {q.options[q.correctAnswer]}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </Card>
                    )}
                  </div>
                )}
              </Card>
            </TabsContent>

            {/* Analysis Tab */}
            <TabsContent value="analysis" className="space-y-6">
              {/* Difficulty Analysis */}
              <Card className="p-6">
                <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                  <TrendingUp className="h-5 w-5" />
                  Analisis Per Tingkat Kesulitan
                </h3>
                <div className="space-y-4">
                  {difficultyStats.map((stat) => (
                    <div key={stat.difficulty}>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-medium capitalize">{stat.difficulty}</span>
                        <Badge variant="secondary">{stat.accuracy}% akurasi</Badge>
                      </div>
                      <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                        <div
                          className={`h-full transition-all ${
                            Number.parseInt(stat.accuracy) >= 80
                              ? "bg-green-500"
                              : Number.parseInt(stat.accuracy) >= 60
                                ? "bg-yellow-500"
                                : "bg-red-500"
                          }`}
                          style={{ width: `${stat.accuracy}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Topic Performance Detailed */}
              <Card className="p-6">
                <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                  <BarChart3 className="h-5 w-5" />
                  Performa Detail Per Topik
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  {topicStats.map((stat) => (
                    <Card key={stat.topic} className="p-4">
                      <h4 className="font-semibold mb-3">{stat.topic}</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Akurasi</span>
                          <span className="font-semibold">{stat.accuracy}%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span>Jumlah Soal</span>
                          <span className="font-semibold">{stat.totalQuestions}</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className={`h-full transition-all ${
                              Number.parseInt(stat.accuracy) >= 80
                                ? "bg-green-500"
                                : Number.parseInt(stat.accuracy) >= 60
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                            }`}
                            style={{ width: `${stat.accuracy}%` }}
                          />
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </Card>
            </TabsContent>

            {/* Answer Key Tab */}
            <TabsContent value="answer-key" className="space-y-6">
              <Card className="p-6">
                <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold">
                  <FileText className="h-5 w-5" />
                  Kunci Jawaban Lengkap
                </h3>
                <div className="space-y-4">
                  {questions.map((q, index) => (
                    <Card key={q.id} className="p-4 border-l-4 border-l-primary">
                      <div className="mb-2 flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="mb-2 flex items-center gap-2">
                            <Badge variant="outline">Soal {index + 1}</Badge>
                            <Badge variant="secondary">{q.topic}</Badge>
                            <Badge
                              className={
                                q.difficulty === "mudah"
                                  ? "bg-green-500"
                                  : q.difficulty === "sedang"
                                    ? "bg-yellow-500"
                                    : "bg-red-500"
                              }
                            >
                              {q.difficulty}
                            </Badge>
                          </div>
                          <p className="font-semibold mb-3">{q.question}</p>

                          <div className="space-y-2 mb-3">
                            {q.options.map((option, optIndex) => (
                              <div
                                key={optIndex}
                                className={`p-2 rounded text-sm ${
                                  optIndex === q.correctAnswer
                                    ? "bg-green-100 dark:bg-green-950 border border-green-300 font-semibold"
                                    : "bg-muted/30"
                                }`}
                              >
                                {String.fromCharCode(65 + optIndex)}. {option}
                                {optIndex === q.correctAnswer && (
                                  <CheckCircle2 className="inline-block ml-2 h-4 w-4 text-green-600" />
                                )}
                              </div>
                            ))}
                          </div>

                          <div className="bg-blue-50 dark:bg-blue-950/30 p-3 rounded-lg">
                            <p className="text-sm">
                              <strong>Pembahasan:</strong> {q.explanation}
                            </p>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
