import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookOpen, Atom, TrendingUp } from "lucide-react"

export default function PengantarPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b bg-gradient-to-b from-primary/10 to-background py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-4 text-4xl font-bold tracking-tight lg:text-5xl">Pengantar Kimia Unsur</h1>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Review konsep dasar dari kelas X dan XI: konfigurasi elektron, sifat periodik, dan klasifikasi unsur
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-5xl space-y-12">
          {/* Konfigurasi Elektron */}
          <section>
            <div className="mb-6 flex items-center gap-3">
              <Atom className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Konfigurasi Elektron</h2>
            </div>

            <Tabs defaultValue="aufbau" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="aufbau">Aturan Aufbau</TabsTrigger>
                <TabsTrigger value="hund">Kaidah Hund</TabsTrigger>
                <TabsTrigger value="pauli">Prinsip Pauli</TabsTrigger>
              </TabsList>

              <TabsContent value="aufbau" className="mt-6">
                <Card className="p-6">
                  <h3 className="mb-4 text-xl font-semibold">Aturan Aufbau</h3>
                  <p className="mb-4 text-muted-foreground leading-relaxed">
                    Pengisian elektron dimulai dari orbital dengan energi terendah ke energi tertinggi.
                  </p>
                  <div className="rounded-lg bg-muted p-4 font-mono text-sm">
                    1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p → 5s → 4d → 5p → 6s → 4f → 5d → 6p → 7s → 5f → 6d → 7p
                  </div>

                  <div className="mt-6 space-y-3">
                    <h4 className="font-semibold">Contoh:</h4>
                    <div className="rounded-lg border p-4">
                      <div className="mb-1 font-semibold">Fe (Z = 26):</div>
                      <div className="font-mono text-sm text-muted-foreground">1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶</div>
                      <div className="mt-1 font-mono text-sm">atau [Ar] 4s² 3d⁶</div>
                    </div>

                    <div className="rounded-lg border bg-yellow-500/5 p-4">
                      <div className="mb-1 font-semibold text-yellow-700 dark:text-yellow-500">
                        Anomali: Cr (Z = 24)
                      </div>
                      <div className="font-mono text-sm text-muted-foreground">Bukan: [Ar] 4s² 3d⁴</div>
                      <div className="font-mono text-sm">Tetapi: [Ar] 4s¹ 3d⁵</div>
                      <p className="mt-2 text-xs text-muted-foreground">
                        Orbital d yang setengah penuh (d⁵) lebih stabil
                      </p>
                    </div>

                    <div className="rounded-lg border bg-yellow-500/5 p-4">
                      <div className="mb-1 font-semibold text-yellow-700 dark:text-yellow-500">
                        Anomali: Cu (Z = 29)
                      </div>
                      <div className="font-mono text-sm text-muted-foreground">Bukan: [Ar] 4s² 3d⁹</div>
                      <div className="font-mono text-sm">Tetapi: [Ar] 4s¹ 3d¹⁰</div>
                      <p className="mt-2 text-xs text-muted-foreground">Orbital d yang penuh (d¹⁰) lebih stabil</p>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="hund" className="mt-6">
                <Card className="p-6">
                  <h3 className="mb-4 text-xl font-semibold">Kaidah Hund</h3>
                  <p className="mb-4 text-muted-foreground leading-relaxed">
                    Elektron akan mengisi orbital secara sendiri-sendiri dengan spin paralel sebelum berpasangan.
                  </p>

                  <div className="rounded-lg border p-6">
                    <h4 className="mb-4 font-semibold">Contoh: Nitrogen (N, Z = 7)</h4>
                    <div className="mb-2 font-mono text-sm">1s² 2s² 2p³</div>

                    <div className="mt-6 space-y-4">
                      <div>
                        <div className="mb-2 text-sm font-semibold text-green-600 dark:text-green-400">
                          Benar (Mengikuti Hund):
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm">2p:</span>
                          <div className="flex gap-2">
                            <div className="flex h-12 w-12 items-center justify-center rounded border-2 border-primary">
                              ↑
                            </div>
                            <div className="flex h-12 w-12 items-center justify-center rounded border-2 border-primary">
                              ↑
                            </div>
                            <div className="flex h-12 w-12 items-center justify-center rounded border-2 border-primary">
                              ↑
                            </div>
                          </div>
                        </div>
                      </div>

                      <div>
                        <div className="mb-2 text-sm font-semibold text-red-600 dark:text-red-400">Salah:</div>
                        <div className="flex items-center gap-4">
                          <span className="text-sm">2p:</span>
                          <div className="flex gap-2">
                            <div className="flex h-12 w-12 flex-col items-center justify-center rounded border-2 border-destructive opacity-50">
                              <span>↑</span>
                              <span>↓</span>
                            </div>
                            <div className="flex h-12 w-12 items-center justify-center rounded border-2 border-destructive opacity-50">
                              ↑
                            </div>
                            <div className="flex h-12 w-12 items-center justify-center rounded border-2 border-destructive opacity-50">
                              {" "}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </TabsContent>

              <TabsContent value="pauli" className="mt-6">
                <Card className="p-6">
                  <h3 className="mb-4 text-xl font-semibold">Prinsip Larangan Pauli</h3>
                  <p className="mb-4 text-muted-foreground leading-relaxed">
                    Tidak ada dua elektron dalam satu atom yang memiliki keempat bilangan kuantum yang sama. Dalam satu
                    orbital maksimal ada 2 elektron dengan spin berlawanan.
                  </p>

                  <div className="rounded-lg border p-4">
                    <h4 className="mb-3 font-semibold">Bilangan Kuantum:</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>
                        <strong className="text-foreground">n</strong> (utama): menentukan kulit/tingkat energi
                      </li>
                      <li>
                        <strong className="text-foreground">l</strong> (azimut): menentukan subkulit (s, p, d, f)
                      </li>
                      <li>
                        <strong className="text-foreground">m</strong> (magnetik): orientasi orbital dalam ruang
                      </li>
                      <li>
                        <strong className="text-foreground">s</strong> (spin): arah putaran elektron (+½ atau -½)
                      </li>
                    </ul>
                  </div>

                  <div className="mt-4 rounded-lg bg-primary/5 p-4">
                    <div className="mb-2 font-semibold">Contoh orbital 2p yang terisi penuh:</div>
                    <div className="flex items-center gap-4">
                      <div className="flex gap-2">
                        <div className="flex h-12 w-12 flex-col items-center justify-center rounded border-2 border-primary">
                          <span>↑</span>
                          <span>↓</span>
                        </div>
                        <div className="flex h-12 w-12 flex-col items-center justify-center rounded border-2 border-primary">
                          <span>↑</span>
                          <span>↓</span>
                        </div>
                        <div className="flex h-12 w-12 flex-col items-center justify-center rounded border-2 border-primary">
                          <span>↑</span>
                          <span>↓</span>
                        </div>
                      </div>
                      <span className="text-sm text-muted-foreground">6 elektron dengan spin berlawanan</span>
                    </div>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </section>

          {/* Sifat-Sifat Periodik */}
          <section>
            <div className="mb-6 flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Sifat-Sifat Periodik</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="p-6">
                <h3 className="mb-4 text-xl font-semibold">Jari-jari Atom</h3>
                <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Dalam satu periode: berkurang dari kiri ke kanan</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Dalam satu golongan: bertambah dari atas ke bawah</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6">
                <h3 className="mb-4 text-xl font-semibold">Energi Ionisasi (EI)</h3>
                <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Energi untuk melepas elektron terluar</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Periode: meningkat dari kiri ke kanan</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Golongan: menurun dari atas ke bawah</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-red-500 flex-shrink-0" />
                    <span>
                      <strong>EI rendah = Reduktor kuat</strong> (mudah melepas elektron)
                    </span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6">
                <h3 className="mb-4 text-xl font-semibold">Afinitas Elektron (AE)</h3>
                <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Energi yang dilepas saat menerima elektron</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Makin negatif = makin mudah menerima elektron</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" />
                    <span>
                      <strong>AE tinggi (negatif) = Oksidator kuat</strong> (mudah menerima elektron)
                    </span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6">
                <h3 className="mb-4 text-xl font-semibold">Keelektronegatifan (KE)</h3>
                <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Kemampuan menarik elektron dalam ikatan kimia</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Periode: meningkat dari kiri ke kanan</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Golongan: menurun dari atas ke bawah</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Fluor (F) memiliki KE tertinggi: 4.0</span>
                  </li>
                </ul>
              </Card>
            </div>
          </section>

          {/* Klasifikasi Kimia */}
          <section>
            <div className="mb-6 flex items-center gap-3">
              <BookOpen className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Klasifikasi Unsur</h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="p-6 border-2 border-blue-200 dark:border-blue-800">
                <h3 className="mb-3 text-xl font-semibold text-blue-600 dark:text-blue-400">Logam</h3>
                <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                  <li>• Konduktor listrik dan panas yang baik</li>
                  <li>• Mengkilap (luster logam)</li>
                  <li>• Dapat ditempa dan direntangkan</li>
                  <li>• Cenderung melepas elektron (reduktor)</li>
                  <li>• Contoh: Na, Fe, Cu, Al</li>
                </ul>
              </Card>

              <Card className="p-6 border-2 border-red-200 dark:border-red-800">
                <h3 className="mb-3 text-xl font-semibold text-red-600 dark:text-red-400">Nonlogam</h3>
                <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                  <li>• Isolator atau semikonduktor</li>
                  <li>• Tidak mengkilap</li>
                  <li>• Rapuh jika padat</li>
                  <li>• Cenderung menerima elektron (oksidator)</li>
                  <li>• Contoh: C, N, O, S, Cl</li>
                </ul>
              </Card>

              <Card className="p-6 border-2 border-purple-200 dark:border-purple-800">
                <h3 className="mb-3 text-xl font-semibold text-purple-600 dark:text-purple-400">Metaloid</h3>
                <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                  <li>• Sifat antara logam dan nonlogam</li>
                  <li>• Semikonduktor</li>
                  <li>• Penting untuk elektronik</li>
                  <li>• Contoh: Si, Ge, As, Sb, Te</li>
                </ul>
              </Card>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
