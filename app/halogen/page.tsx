import { Card } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Droplets, Zap, Factory, AlertTriangle, Beaker } from "lucide-react"
import { Molecule3D } from "@/components/molecule-3d"

export default function HalogenPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b bg-gradient-to-b from-green-500/10 to-background py-16 animate-fade-in">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4 bg-green-500 text-white">Golongan VIIA</Badge>
            <h1 className="mb-4 text-4xl font-bold tracking-tight lg:text-5xl">Halogen</h1>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Golongan nonlogam reaktif dengan 7 elektron valensi. Oksidator terkuat yang membentuk molekul diatomik X₂
              dan ion X⁻.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-5xl space-y-12">
          <section className="animate-slide-up">
            <div className="mb-6 flex items-center gap-3">
              <Zap className="h-8 w-8 text-primary animate-pulse" />
              <h2 className="text-3xl font-bold">Model Molekul 3D - Klorin (Cl₂)</h2>
            </div>
            <Card className="p-6 bg-gradient-to-br from-green-500/5 to-teal-500/5">
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Visualisasi interaktif molekul diatomik klorin. Drag untuk memutar, scroll untuk zoom.
              </p>
              <Molecule3D type="chlorine" />
            </Card>
          </section>

          {/* Sifat Fisik dan Kimia */}
          <section className="animate-slide-up">
            <div className="mb-6 flex items-center gap-3">
              <Beaker className="h-8 w-8 text-primary animate-bounce-slow" />
              <h2 className="text-3xl font-bold">Sifat Fisik dan Kimia</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-fade-in-up">
                <h3 className="mb-4 text-xl font-semibold">Sifat Fisik</h3>
                <ul className="space-y-2 text-muted-foreground leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Molekul diatomik (X₂) dengan ikatan kovalen</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Wujud dan warna bervariasi pada suhu kamar</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Titik leleh dan didih meningkat dari F₂ ke I₂</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Kelarutan dalam air menurun dari Cl₂ ke I₂</span>
                  </li>
                </ul>
              </Card>

              <Card
                className="p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: "0.1s" }}
              >
                <h3 className="mb-4 text-xl font-semibold">Sifat Kimia</h3>
                <ul className="space-y-2 text-muted-foreground leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" />
                    <span>Oksidator kuat - mudah menerima elektron</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" />
                    <span>Membentuk ion X⁻ dengan konfigurasi gas mulia</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" />
                    <span>Sangat reaktif, terutama F₂</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-green-500 flex-shrink-0" />
                    <span>Afinitas elektron sangat negatif (tinggi)</span>
                  </li>
                </ul>
              </Card>
            </div>

            {/* Warna dan Wujud Halogen */}
            <Card className="mt-6 p-6 transition-all duration-300 hover:shadow-2xl animate-fade-in">
              <h3 className="mb-6 text-xl font-semibold">Warna dan Wujud pada Suhu Kamar</h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-lg border bg-gradient-to-br from-yellow-100 to-yellow-50 dark:from-yellow-950 dark:to-yellow-900 p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg animate-fade-in-up">
                  <div className="mb-2 text-2xl font-bold">F₂</div>
                  <div className="mb-1 font-semibold">Fluor</div>
                  <div className="text-sm text-muted-foreground">Gas kuning muda pucat</div>
                  <div className="mt-2 text-xs font-mono">BP: -188°C</div>
                </div>

                <div
                  className="rounded-lg border bg-gradient-to-br from-green-200 to-green-100 dark:from-green-900 dark:to-green-800 p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg animate-fade-in-up"
                  style={{ animationDelay: "0.1s" }}
                >
                  <div className="mb-2 text-2xl font-bold">Cl₂</div>
                  <div className="mb-1 font-semibold">Klor</div>
                  <div className="text-sm text-muted-foreground">Gas hijau kekuningan</div>
                  <div className="mt-2 text-xs font-mono">BP: -34°C</div>
                </div>

                <div
                  className="rounded-lg border bg-gradient-to-br from-orange-300 to-orange-200 dark:from-orange-900 dark:to-orange-800 p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg animate-fade-in-up"
                  style={{ animationDelay: "0.2s" }}
                >
                  <div className="mb-2 text-2xl font-bold">Br₂</div>
                  <div className="mb-1 font-semibold">Brom</div>
                  <div className="text-sm text-muted-foreground">Cairan merah coklat</div>
                  <div className="mt-2 text-xs font-mono">BP: 59°C</div>
                </div>

                <div
                  className="rounded-lg border bg-gradient-to-br from-purple-400 to-purple-300 dark:from-purple-900 dark:to-purple-800 p-4 transition-all duration-300 hover:scale-105 hover:shadow-lg animate-fade-in-up"
                  style={{ animationDelay: "0.3s" }}
                >
                  <div className="mb-2 text-2xl font-bold">I₂</div>
                  <div className="mb-1 font-semibold">Iodin</div>
                  <div className="text-sm text-muted-foreground">Padat ungu kehitaman</div>
                  <div className="mt-2 text-xs font-mono">BP: 184°C</div>
                </div>
              </div>
              <Alert className="mt-6">
                <Droplets className="h-4 w-4" />
                <AlertDescription>
                  Warna semakin gelap dan titik didih meningkat dari F₂ ke I₂ karena gaya van der Waals yang semakin
                  kuat seiring bertambahnya ukuran molekul.
                </AlertDescription>
              </Alert>
            </Card>
          </section>

          {/* Tren Sifat */}
          <section className="animate-slide-up">
            <div className="mb-6 flex items-center gap-3">
              <Zap className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Tren Sifat dalam Golongan</h2>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-lg font-semibold">Kekuatan Oksidator</AccordionTrigger>
                <AccordionContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Kekuatan sebagai oksidator menurun dari F₂ ke I₂. Fluor adalah oksidator terkuat di alam karena
                    ukurannya kecil dan keelektronegatifannya sangat tinggi.
                  </p>
                  <div className="rounded-lg bg-muted p-4">
                    <div className="mb-2 font-semibold text-foreground">Urutan Kekuatan Oksidator:</div>
                    <div className="text-center font-mono text-sm">
                      F₂ {">"} Cl₂ {">"} Br₂ {">"} I₂
                    </div>
                  </div>
                  <p className="text-sm">
                    <strong>Catatan:</strong> Meskipun afinitas elektron Cl lebih negatif dari F, dalam molekul X₂,
                    ikatan F-F paling lemah sehingga F₂ paling mudah bereaksi.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-lg font-semibold">Jari-jari Atom dan Ion</AccordionTrigger>
                <AccordionContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Jari-jari atom meningkat dari F ke I karena bertambahnya kulit elektron. Ion X⁻ lebih besar dari
                    atom netralnya karena penambahan elektron.
                  </p>
                  <div className="flex items-center justify-center gap-2 py-4">
                    <div className="text-center">
                      <div className="mx-auto mb-2 h-8 w-8 rounded-full bg-primary/20 border-2 border-primary" />
                      <div className="text-xs font-semibold">F</div>
                      <div className="text-xs text-muted-foreground">71 pm</div>
                    </div>
                    <div className="text-2xl text-muted-foreground">→</div>
                    <div className="text-center">
                      <div className="mx-auto mb-2 h-12 w-12 rounded-full bg-primary/20 border-2 border-primary" />
                      <div className="text-xs font-semibold">Cl</div>
                      <div className="text-xs text-muted-foreground">99 pm</div>
                    </div>
                    <div className="text-2xl text-muted-foreground">→</div>
                    <div className="text-center">
                      <div className="mx-auto mb-2 h-14 w-14 rounded-full bg-primary/20 border-2 border-primary" />
                      <div className="text-xs font-semibold">Br</div>
                      <div className="text-xs text-muted-foreground">114 pm</div>
                    </div>
                    <div className="text-2xl text-muted-foreground">→</div>
                    <div className="text-center">
                      <div className="mx-auto mb-2 h-16 w-16 rounded-full bg-primary/20 border-2 border-primary" />
                      <div className="text-xs font-semibold">I</div>
                      <div className="text-xs text-muted-foreground">133 pm</div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-lg font-semibold">Titik Leleh dan Titik Didih</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  <p>
                    Titik leleh dan titik didih meningkat dari F₂ ke I₂ karena gaya London (dispersi) semakin kuat
                    seiring bertambahnya ukuran molekul dan jumlah elektron.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-lg font-semibold">Afinitas Elektron</AccordionTrigger>
                <AccordionContent className="space-y-3 text-muted-foreground leading-relaxed">
                  <p>
                    Afinitas elektron (kecenderungan menerima elektron) menurun dari Cl ke I. Menariknya, Cl memiliki
                    afinitas elektron lebih negatif dari F.
                  </p>
                  <div className="rounded-lg border bg-yellow-500/5 p-4">
                    <div className="mb-2 font-semibold text-yellow-700 dark:text-yellow-500">Anomali Fluor:</div>
                    <p className="text-sm">
                      Atom F sangat kecil sehingga tolakan antar elektron dalam ion F⁻ cukup besar, membuat afinitas
                      elektronnya lebih rendah dari Cl.
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>

          {/* Pembuatan Klorin */}
          <section className="animate-slide-up">
            <div className="mb-6 flex items-center gap-3">
              <Factory className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Pembuatan Klorin</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="p-6">
                <h3 className="mb-4 text-xl font-semibold">Proses Deacon</h3>
                <div className="rounded-lg bg-muted p-4 font-mono text-sm">4HCl(g) + O₂(g) → 2Cl₂(g) + 2H₂O(g)</div>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                  Oksidasi HCl dengan oksigen pada suhu 400-450°C menggunakan katalis CuCl₂.
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="mb-4 text-xl font-semibold">Elektrolisis Larutan NaCl</h3>
                <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
                  Proses Klor-Alkali menggunakan sel membran untuk menghasilkan Cl₂, NaOH, dan H₂.
                </p>
                <div className="space-y-3">
                  <div className="rounded-lg border bg-blue-500/5 p-3">
                    <div className="text-xs font-semibold text-blue-600 dark:text-blue-400">Katoda:</div>
                    <div className="font-mono text-xs">2H₂O + 2e⁻ → H₂ + 2OH⁻</div>
                  </div>
                  <div className="rounded-lg border bg-orange-500/5 p-3">
                    <div className="text-xs font-semibold text-orange-600 dark:text-orange-400">Anoda:</div>
                    <div className="font-mono text-xs">2Cl⁻ → Cl₂ + 2e⁻</div>
                  </div>
                </div>
              </Card>
            </div>
          </section>

          {/* Reaksi-Reaksi Penting */}
          <section className="animate-slide-up">
            <div className="mb-6 flex items-center gap-3">
              <Sparkles className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Reaksi-Reaksi Penting</h2>
            </div>

            <div className="space-y-4">
              <Card className="p-6">
                <h3 className="mb-3 text-lg font-semibold">Reaksi Pendesakan Halogen</h3>
                <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
                  Halogen yang lebih reaktif dapat mendesak halida dari halogen yang kurang reaktif.
                </p>
                <div className="space-y-3">
                  <div className="rounded-lg bg-muted p-4">
                    <div className="mb-1 text-xs font-semibold text-muted-foreground">Cl₂ mendesak Br⁻:</div>
                    <div className="font-mono text-sm">Cl₂(aq) + 2Br⁻(aq) → 2Cl⁻(aq) + Br₂(aq)</div>
                    <div className="mt-2 text-xs text-muted-foreground">
                      Larutan berubah dari tak berwarna ke coklat
                    </div>
                  </div>
                  <div className="rounded-lg bg-muted p-4">
                    <div className="mb-1 text-xs font-semibold text-muted-foreground">Cl₂ mendesak I⁻:</div>
                    <div className="font-mono text-sm">Cl₂(aq) + 2I⁻(aq) → 2Cl⁻(aq) + I₂(aq)</div>
                    <div className="mt-2 text-xs text-muted-foreground">Larutan berubah menjadi ungu kehitaman</div>
                  </div>
                  <div className="rounded-lg bg-muted p-4">
                    <div className="mb-1 text-xs font-semibold text-muted-foreground">Br₂ mendesak I⁻:</div>
                    <div className="font-mono text-sm">Br₂(aq) + 2I⁻(aq) → 2Br⁻(aq) + I₂(aq)</div>
                  </div>
                </div>
                <Alert className="mt-4">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    Urutan kekuatan oksidator: F₂ {">"} Cl₂ {">"} Br₂ {">"} I₂. Reaksi berlangsung searah dari oksidator
                    kuat ke lemah.
                  </AlertDescription>
                </Alert>
              </Card>

              <Card className="p-6">
                <h3 className="mb-3 text-lg font-semibold">Reaksi dengan Air (Disproporsionasi)</h3>
                <div className="space-y-3">
                  <div className="rounded-lg bg-muted p-4">
                    <div className="mb-1 text-xs font-semibold text-muted-foreground">Klorin dalam air:</div>
                    <div className="font-mono text-sm">Cl₂(g) + H₂O(l) → HCl(aq) + HClO(aq)</div>
                    <p className="mt-2 text-xs text-muted-foreground">
                      Membentuk asam klorida dan asam hipoklorit (pemutih)
                    </p>
                  </div>
                  <div className="rounded-lg bg-muted p-4">
                    <div className="mb-1 text-xs font-semibold text-muted-foreground">Klorin dalam basa:</div>
                    <div className="font-mono text-sm">Cl₂(g) + 2NaOH(aq) → NaCl(aq) + NaClO(aq) + H₂O(l)</div>
                    <p className="mt-2 text-xs text-muted-foreground">Membentuk natrium hipoklorit (pemutih cair)</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="mb-3 text-lg font-semibold">Reaksi dengan Logam</h3>
                <div className="rounded-lg bg-muted p-4 font-mono text-sm">2Na(s) + Cl₂(g) → 2NaCl(s)</div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Halogen bereaksi dengan hampir semua logam membentuk garam halida ionik.
                </p>
              </Card>
            </div>
          </section>

          {/* Kegunaan Senyawa */}
          <section className="animate-slide-up">
            <h2 className="mb-6 text-3xl font-bold">Kegunaan Senyawa Halogen</h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Card className="p-5">
                <h4 className="mb-2 font-semibold">NaF / Fluorida</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pasta gigi, fluoridasi air minum untuk mencegah gigi berlubang
                </p>
              </Card>

              <Card className="p-5">
                <h4 className="mb-2 font-semibold">NaClO (Pemutih)</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Desinfektan, pemutih pakaian, pembersih kolam renang
                </p>
              </Card>

              <Card className="p-5">
                <h4 className="mb-2 font-semibold">PVC (Polivinil Klorida)</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pipa air, kabel listrik, bahan bangunan dari monomer vinil klorida
                </p>
              </Card>

              <Card className="p-5">
                <h4 className="mb-2 font-semibold">AgBr (Perak Bromida)</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Film fotografi (sebelum era digital)</p>
              </Card>

              <Card className="p-5">
                <h4 className="mb-2 font-semibold">Iodin (I₂)</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Antiseptik (betadine), garam beriodium untuk mencegah gondok
                </p>
              </Card>

              <Card className="p-5">
                <h4 className="mb-2 font-semibold">Klorin (Cl₂)</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Desinfektan air, pembuatan plastik dan obat-obatan
                </p>
              </Card>
            </div>

            <Alert className="mt-6">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                <strong>Dampak Lingkungan:</strong> CFC (klorofluorokarbon) merusak lapisan ozon dan telah diganti
                dengan HFC yang lebih ramah lingkungan untuk pendingin AC dan kulkas.
              </AlertDescription>
            </Alert>
          </section>
        </div>
      </div>
    </div>
  )
}
