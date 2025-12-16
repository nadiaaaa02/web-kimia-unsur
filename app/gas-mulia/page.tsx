import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Atom, Wind, Lightbulb, FlaskConical } from "lucide-react"
import { SimpleMolecule3D } from "@/components/simple-molecule-3d"

export default function GasMuliaPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b bg-gradient-to-b from-purple-500/10 to-background py-16 animate-fade-in">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4 bg-purple-500 text-white">Golongan VIIIA</Badge>
            <h1 className="mb-4 text-4xl font-bold tracking-tight lg:text-5xl">Gas Mulia</h1>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Golongan unsur paling stabil dengan 8 elektron valensi (kecuali He: 2). Monoatomik, inert, dan memiliki
              aplikasi penting dalam teknologi modern.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-5xl space-y-12">
          <section className="animate-slide-up">
            <div className="mb-6 flex items-center gap-3">
              <Atom className="h-8 w-8 text-primary animate-rotate-slow" />
              <h2 className="text-3xl font-bold">Struktur Atom 3D Interaktif</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="p-6 bg-gradient-to-br from-purple-500/5 to-blue-500/5">
                <h3 className="mb-4 text-lg font-semibold text-center">Molekul Metana (CH₄)</h3>
                <p className="mb-4 text-sm text-muted-foreground text-center">
                  Contoh molekul dengan geometri tetrahedral yang mengikuti aturan oktet
                </p>
                <SimpleMolecule3D type="methane" />
              </Card>
              <Card className="p-6 bg-gradient-to-br from-blue-500/5 to-cyan-500/5">
                <h3 className="mb-4 text-lg font-semibold text-center">Molekul Air (H₂O)</h3>
                <p className="mb-4 text-sm text-muted-foreground text-center">Molekul polar dengan geometri bengkok</p>
                <SimpleMolecule3D type="water" />
              </Card>
            </div>
          </section>

          {/* Sifat Umum */}
          <section className="animate-slide-up">
            <div className="mb-6 flex items-center gap-3">
              <Atom className="h-8 w-8 text-primary animate-float" />
              <h2 className="text-3xl font-bold">Sifat Umum Gas Mulia</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-fade-in-up">
                <h3 className="mb-4 text-xl font-semibold">Karakteristik Fisik</h3>
                <ul className="space-y-2 text-muted-foreground leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Monoatomik - ada sebagai atom tunggal</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Tidak berwarna, tidak berbau, tidak berasa</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Titik didih dan titik leleh sangat rendah</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Kelarutan dalam air sangat kecil</span>
                  </li>
                </ul>
              </Card>

              <Card
                className="p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: "0.1s" }}
              >
                <h3 className="mb-4 text-xl font-semibold">Karakteristik Kimia</h3>
                <ul className="space-y-2 text-muted-foreground leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-purple-500 flex-shrink-0" />
                    <span>
                      Inert (sangat stabil) - konfigurasi elektron kulit terluar penuh (oktet stabil, kecuali He:
                      duplet)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-purple-500 flex-shrink-0" />
                    <span>Energi ionisasi sangat tinggi</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-purple-500 flex-shrink-0" />
                    <span>Afinitas elektron mendekati nol atau positif</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-purple-500 flex-shrink-0" />
                    <span>Tidak membentuk ikatan dalam kondisi normal</span>
                  </li>
                </ul>
              </Card>
            </div>

            {/* Konfigurasi Elektron */}
            <Card className="mt-6 p-6 bg-gradient-to-r from-purple-500/5 to-blue-500/5 transition-all duration-300 hover:shadow-2xl animate-fade-in">
              <h3 className="mb-4 text-xl font-semibold">Konfigurasi Elektron Gas Mulia</h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-lg border bg-background p-4">
                  <div className="mb-1 font-semibold">He (Z = 2)</div>
                  <div className="font-mono text-sm text-muted-foreground">1s²</div>
                  <div className="mt-2 text-xs text-muted-foreground">Duplet - 2 elektron valensi</div>
                </div>
                <div className="rounded-lg border bg-background p-4">
                  <div className="mb-1 font-semibold">Ne (Z = 10)</div>
                  <div className="font-mono text-sm text-muted-foreground">1s² 2s² 2p⁶</div>
                  <div className="mt-2 text-xs text-muted-foreground">Oktet - 8 elektron valensi</div>
                </div>
                <div className="rounded-lg border bg-background p-4">
                  <div className="mb-1 font-semibold">Ar (Z = 18)</div>
                  <div className="font-mono text-sm text-muted-foreground">1s² 2s² 2p⁶ 3s² 3p⁶</div>
                  <div className="mt-2 text-xs text-muted-foreground">Oktet - 8 elektron valensi</div>
                </div>
                <div className="rounded-lg border bg-background p-4">
                  <div className="mb-1 font-semibold">Kr (Z = 36)</div>
                  <div className="font-mono text-sm text-muted-foreground">[Ar] 4s² 3d¹⁰ 4p⁶</div>
                  <div className="mt-2 text-xs text-muted-foreground">Oktet - 8 elektron valensi</div>
                </div>
                <div className="rounded-lg border bg-background p-4">
                  <div className="mb-1 font-semibold">Xe (Z = 54)</div>
                  <div className="font-mono text-sm text-muted-foreground">[Kr] 5s² 4d¹⁰ 5p⁶</div>
                  <div className="mt-2 text-xs text-muted-foreground">Oktet - 8 elektron valensi</div>
                </div>
                <div className="rounded-lg border bg-background p-4">
                  <div className="mb-1 font-semibold">Rn (Z = 86)</div>
                  <div className="font-mono text-sm text-muted-foreground">[Xe] 6s² 4f¹⁴ 5d¹⁰ 6p⁶</div>
                  <div className="mt-2 text-xs text-muted-foreground">Oktet - radioaktif</div>
                </div>
              </div>
            </Card>
          </section>

          {/* Kelimpahan dan Sumber */}
          <section className="animate-slide-up">
            <div className="mb-6 flex items-center gap-3">
              <Wind className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Kelimpahan dan Pembuatan</h2>
            </div>

            <Card className="p-6">
              <h3 className="mb-4 text-xl font-semibold">Sumber Gas Mulia</h3>
              <p className="mb-6 text-muted-foreground leading-relaxed">
                Gas mulia diperoleh dari udara melalui proses destilasi bertingkat udara cair. Argon adalah gas mulia
                paling melimpah di atmosfer (sekitar 1%), sedangkan He juga dapat diperoleh dari sumur gas alam.
              </p>

              <div className="rounded-lg border bg-primary/5 p-6">
                <h4 className="mb-4 font-semibold">Komposisi Gas Mulia di Udara:</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span>Argon (Ar)</span>
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-48 overflow-hidden rounded-full bg-muted">
                        <div className="h-full w-[93%] bg-primary" />
                      </div>
                      <span className="w-16 text-right text-sm font-semibold">0.93%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Neon (Ne)</span>
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-48 overflow-hidden rounded-full bg-muted">
                        <div className="h-full w-[2%] bg-accent" />
                      </div>
                      <span className="w-16 text-right text-sm font-semibold">0.0018%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Helium (He)</span>
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-48 overflow-hidden rounded-full bg-muted">
                        <div className="h-full w-[0.5%] bg-secondary" />
                      </div>
                      <span className="w-16 text-right text-sm font-semibold">0.0005%</span>
                    </div>
                  </div>
                </div>
              </div>

              <Alert className="mt-6">
                <Wind className="h-4 w-4" />
                <AlertDescription>
                  <strong>Proses Destilasi Bertingkat:</strong> Udara didinginkan hingga mencair pada -200°C, kemudian
                  dipisahkan berdasarkan perbedaan titik didih setiap komponen. N₂ menguap lebih dulu (TD: -196°C),
                  diikuti Ar (TD: -186°C), O₂ (TD: -183°C), dan seterusnya.
                </AlertDescription>
              </Alert>
            </Card>
          </section>

          {/* Senyawa Gas Mulia */}
          <section className="animate-slide-up">
            <div className="mb-6 flex items-center gap-3">
              <FlaskConical className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Senyawa Gas Mulia</h2>
            </div>

            <div className="space-y-6">
              <Card className="p-6 border-2 border-primary/20">
                <h3 className="mb-4 text-xl font-semibold">Penemuan Bersejarah</h3>
                <p className="mb-4 text-muted-foreground leading-relaxed">
                  Pada tahun 1962, Neil Bartlett berhasil mensintesis senyawa Xenon pertama, yaitu xenon
                  heksafluoroplatinate (XePtF₆), membuktikan bahwa gas mulia tidak sepenuhnya inert.
                </p>
                <div className="rounded-lg bg-yellow-500/10 border border-yellow-500/20 p-4">
                  <div className="mb-2 font-semibold text-yellow-700 dark:text-yellow-500">
                    Mengapa Xenon Bisa Berikatan?
                  </div>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Energi ionisasi lebih rendah dibanding gas mulia lain</li>
                    <li>• Ukuran atom besar, elektron valensi lebih jauh dari inti</li>
                    <li>• Dapat menggunakan orbital d kosong untuk berikatan</li>
                  </ul>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="mb-4 text-xl font-semibold">Contoh Senyawa Xenon</h3>
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="rounded-lg border p-4">
                    <div className="mb-2 font-mono font-semibold">XeF₂</div>
                    <div className="text-sm text-muted-foreground">Xenon difluorida</div>
                    <div className="mt-2 text-xs text-muted-foreground">Struktur linear</div>
                  </div>
                  <div className="rounded-lg border p-4">
                    <div className="mb-2 font-mono font-semibold">XeF₄</div>
                    <div className="text-sm text-muted-foreground">Xenon tetrafluorida</div>
                    <div className="mt-2 text-xs text-muted-foreground">Struktur bujur sangkar planar</div>
                  </div>
                  <div className="rounded-lg border p-4">
                    <div className="mb-2 font-mono font-semibold">XeO₃</div>
                    <div className="text-sm text-muted-foreground">Xenon trioksida</div>
                    <div className="mt-2 text-xs text-muted-foreground">Struktur piramida trigonal</div>
                  </div>
                </div>

                <Alert className="mt-6 border-red-200 dark:border-red-800">
                  <AlertDescription className="text-sm">
                    <strong>Catatan:</strong> Hanya Xenon (Xe) dan Krypton (Kr) yang dapat membentuk senyawa stabil. He,
                    Ne, dan Ar terlalu stabil untuk bereaksi dalam kondisi normal.
                  </AlertDescription>
                </Alert>
              </Card>
            </div>
          </section>

          {/* Kegunaan */}
          <section className="animate-slide-up">
            <div className="mb-6 flex items-center gap-3">
              <Lightbulb className="h-8 w-8 text-primary animate-flicker" />
              <h2 className="text-3xl font-bold">Kegunaan Gas Mulia</h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-blue-500/5 transition-all duration-300 hover:shadow-xl hover:scale-105 animate-fade-in-up">
                <div className="mb-3 flex items-center gap-2">
                  <div className="rounded-lg bg-blue-500 p-2 text-white">
                    <Atom className="h-5 w-5" />
                  </div>
                  <h4 className="font-semibold">Helium (He)</h4>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Balon udara dan balon penelitian (lebih aman dari H₂)</li>
                  <li>• Pendingin magnet superkonduktor di MRI</li>
                  <li>• Campuran gas untuk penyelaman laut dalam</li>
                  <li>• Gas pelindung dalam pengelasan</li>
                </ul>
              </Card>

              <Card
                className="p-6 bg-gradient-to-br from-red-500/10 to-red-500/5 transition-all duration-300 hover:shadow-xl hover:scale-105 animate-fade-in-up"
                style={{ animationDelay: "0.1s" }}
              >
                <div className="mb-3 flex items-center gap-2">
                  <div className="rounded-lg bg-red-500 p-2 text-white">
                    <Lightbulb className="h-5 w-5" />
                  </div>
                  <h4 className="font-semibold">Neon (Ne)</h4>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Lampu neon - cahaya merah-oranye karakteristik</li>
                  <li>• Papan iklan dan signage berwarna</li>
                  <li>• Indikator tegangan tinggi</li>
                  <li>• Laser neon-helium (He-Ne)</li>
                </ul>
              </Card>

              <Card
                className="p-6 bg-gradient-to-br from-purple-500/10 to-purple-500/5 transition-all duration-300 hover:shadow-xl hover:scale-105 animate-fade-in-up"
                style={{ animationDelay: "0.2s" }}
              >
                <div className="mb-3 flex items-center gap-2">
                  <div className="rounded-lg bg-purple-500 p-2 text-white">
                    <Wind className="h-5 w-5" />
                  </div>
                  <h4 className="font-semibold">Argon (Ar)</h4>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Gas pengisi lampu pijar (mencegah oksidasi filamen)</li>
                  <li>• Atmosfer inert untuk pengelasan logam reaktif</li>
                  <li>• Pembuatan kristal silikon untuk semikonduktor</li>
                  <li>• Jendela kaca ganda (isolasi termal)</li>
                </ul>
              </Card>

              <Card
                className="p-6 bg-gradient-to-br from-orange-500/10 to-orange-500/5 transition-all duration-300 hover:shadow-xl hover:scale-105 animate-fade-in-up"
                style={{ animationDelay: "0.3s" }}
              >
                <div className="mb-3 flex items-center gap-2">
                  <div className="rounded-lg bg-orange-500 p-2 text-white">
                    <Lightbulb className="h-5 w-5" />
                  </div>
                  <h4 className="font-semibold">Kripton (Kr) & Xenon (Xe)</h4>
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Lampu halogen berkekuatan tinggi</li>
                  <li>• Lampu kilat fotografi (xenon)</li>
                  <li>• Lampu proyektor IMAX</li>
                  <li>• Anestesi bedah (xenon)</li>
                </ul>
              </Card>
            </div>

            <Alert className="mt-6">
              <Lightbulb className="h-4 w-4" />
              <AlertDescription>
                <strong>Lampu Tabung Gas Mulia:</strong> Setiap gas mulia menghasilkan warna cahaya yang berbeda saat
                dialiri listrik: He (kuning), Ne (merah-oranye), Ar (ungu), Kr (putih kehijauan), Xe (biru).
              </AlertDescription>
            </Alert>
          </section>
        </div>
      </div>
    </div>
  )
}
