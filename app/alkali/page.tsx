import { Card } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Flame, FlaskConical, Zap, Factory, AlertTriangle } from "lucide-react"
import { Molecule3D } from "@/components/molecule-3d"

export default function AlkaliPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b bg-gradient-to-b from-red-500/10 to-background py-16 animate-fade-in">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4 bg-red-500 text-white">Golongan IA</Badge>
            <h1 className="mb-4 text-4xl font-bold tracking-tight lg:text-5xl">Logam Alkali</h1>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Golongan logam paling reaktif dengan 1 elektron valensi. Reduktor terkuat yang membentuk ion M+ dan
              bereaksi hebat dengan air.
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
              <h2 className="text-3xl font-bold">Model Atom 3D - Natrium (Na)</h2>
            </div>
            <Card className="p-6 bg-gradient-to-br from-yellow-500/5 to-orange-500/5">
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Visualisasi interaktif atom natrium. Drag untuk memutar, scroll untuk zoom.
              </p>
              <Molecule3D type="sodium" />
            </Card>
          </section>

          {/* Sifat Fisik dan Kimia */}
          <section className="animate-slide-up">
            <div className="mb-6 flex items-center gap-3">
              <FlaskConical className="h-8 w-8 text-primary animate-bounce-slow" />
              <h2 className="text-3xl font-bold">Sifat Fisik dan Kimia</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-fade-in-up">
                <h3 className="mb-4 text-xl font-semibold">Sifat Fisik</h3>
                <ul className="space-y-2 text-muted-foreground leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Lunak, dapat dipotong dengan pisau</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Titik leleh dan titik didih rendah</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Massa jenis rendah (Li, Na, K dapat mengapung di air)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Konduktor listrik dan panas yang baik</span>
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
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-red-500 flex-shrink-0" />
                    <span>Reduktor terkuat - mudah melepaskan elektron</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-red-500 flex-shrink-0" />
                    <span>Membentuk ion M+ dengan konfigurasi gas mulia</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-red-500 flex-shrink-0" />
                    <span>Sangat reaktif, disimpan dalam minyak tanah</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-red-500 flex-shrink-0" />
                    <span>Energi ionisasi rendah</span>
                  </li>
                </ul>
              </Card>
            </div>

            {/* Flame Test Colors */}
            <Card className="mt-6 p-6 bg-gradient-to-r from-red-500/5 to-yellow-500/5 transition-all duration-300 hover:shadow-2xl animate-fade-in">
              <div className="mb-4 flex items-center gap-2">
                <Flame className="h-6 w-6 text-orange-500 animate-flicker" />
                <h3 className="text-xl font-semibold">Warna Uji Nyala</h3>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="flex items-center gap-3 rounded-lg border bg-background p-3 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-red-600 to-red-400 border-2 border-red-300 animate-pulse-glow" />
                  <div>
                    <div className="font-semibold">Litium (Li)</div>
                    <div className="text-sm text-muted-foreground">Merah</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg border bg-background p-3 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                  <div
                    className="h-10 w-10 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-300 border-2 border-yellow-300 animate-pulse-glow"
                    style={{ animationDelay: "0.2s" }}
                  />
                  <div>
                    <div className="font-semibold">Natrium (Na)</div>
                    <div className="text-sm text-muted-foreground">Kuning</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg border bg-background p-3 transition-all duration-300 hover:scale-105 hover:shadow-lg">
                  <div
                    className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-600 to-purple-400 border-2 border-purple-300 animate-pulse-glow"
                    style={{ animationDelay: "0.4s" }}
                  />
                  <div>
                    <div className="font-semibold">Kalium (K)</div>
                    <div className="text-sm text-muted-foreground">Ungu</div>
                  </div>
                </div>
              </div>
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
                <AccordionTrigger className="text-lg font-semibold">Kekuatan Reduktor</AccordionTrigger>
                <AccordionContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Kekuatan sebagai reduktor meningkat dari Li ke Cs. Namun, dalam larutan, Li adalah reduktor terkuat
                    karena energi hidrasinya sangat tinggi.
                  </p>
                  <div className="rounded-lg bg-muted p-4">
                    <div className="mb-2 font-semibold text-foreground">Urutan Kekuatan Reduktor dalam Larutan:</div>
                    <div className="text-center font-mono text-sm">
                      Li {">"} K {">"} Na {">"} Rb {">"} Cs
                    </div>
                  </div>
                  <p className="text-sm">
                    <strong>Catatan:</strong> Energi hidrasi Li sangat besar karena ukuran ionnya yang kecil, sehingga
                    Li+ sangat stabil dalam larutan.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-lg font-semibold">Jari-jari Atom</AccordionTrigger>
                <AccordionContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Jari-jari atom meningkat dari Li ke Cs karena bertambahnya kulit elektron. Ini mempengaruhi berbagai
                    sifat fisik dan kimia.
                  </p>
                  <div className="flex items-center justify-center gap-2 py-4">
                    <div className="text-center animate-fade-in">
                      <div className="mx-auto mb-2 h-8 w-8 rounded-full bg-primary/20 border-2 border-primary transition-all duration-500 hover:scale-125" />
                      <div className="text-xs font-semibold">Li</div>
                      <div className="text-xs text-muted-foreground">152 pm</div>
                    </div>
                    <div className="text-2xl text-muted-foreground animate-pulse" style={{ animationDelay: "0.2s" }}>
                      →
                    </div>
                    <div className="text-center animate-fade-in" style={{ animationDelay: "0.4s" }}>
                      <div className="mx-auto mb-2 h-10 w-10 rounded-full bg-primary/20 border-2 border-primary transition-all duration-500 hover:scale-125" />
                      <div className="text-xs font-semibold">Na</div>
                      <div className="text-xs text-muted-foreground">186 pm</div>
                    </div>
                    <div className="text-2xl text-muted-foreground animate-pulse" style={{ animationDelay: "0.4s" }}>
                      →
                    </div>
                    <div className="text-center animate-fade-in" style={{ animationDelay: "0.6s" }}>
                      <div className="mx-auto mb-2 h-12 w-12 rounded-full bg-primary/20 border-2 border-primary transition-all duration-500 hover:scale-125" />
                      <div className="text-xs font-semibold">K</div>
                      <div className="text-xs text-muted-foreground">227 pm</div>
                    </div>
                    <div className="text-2xl text-muted-foreground animate-pulse" style={{ animationDelay: "0.6s" }}>
                      →
                    </div>
                    <div className="text-center animate-fade-in" style={{ animationDelay: "0.8s" }}>
                      <div className="mx-auto mb-2 h-16 w-16 rounded-full bg-primary/20 border-2 border-primary transition-all duration-500 hover:scale-125" />
                      <div className="text-xs font-semibold">Cs</div>
                      <div className="text-xs text-muted-foreground">265 pm</div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-lg font-semibold">Titik Leleh dan Titik Didih</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  <p>
                    Titik leleh dan titik didih menurun dari Li ke Cs karena ikatan logam melemah seiring bertambahnya
                    jari-jari atom.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-lg font-semibold">Energi Ionisasi</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  <p>
                    Energi ionisasi menurun dari Li (520 kJ/mol) ke Cs (376 kJ/mol). Elektron valensi semakin mudah
                    dilepas karena jarak dari inti bertambah dan efek perisai meningkat.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>

          {/* Pembuatan Natrium */}
          <section className="animate-slide-up">
            <div className="mb-6 flex items-center gap-3">
              <Factory className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Pembuatan Natrium - Proses Down</h2>
            </div>

            <Card className="p-6">
              <p className="mb-6 text-muted-foreground leading-relaxed">
                Natrium dibuat melalui elektrolisis leburan NaCl pada suhu 600°C dengan menggunakan sel Down. CaCl₂
                ditambahkan untuk menurunkan titik leleh campuran.
              </p>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-lg border bg-blue-500/5 p-4">
                  <h4 className="mb-2 font-semibold text-blue-600 dark:text-blue-400">Katoda (Reduksi)</h4>
                  <div className="font-mono text-sm">Na⁺ + e⁻ → Na</div>
                  <p className="mt-2 text-xs text-muted-foreground">Logam natrium terbentuk di katoda</p>
                </div>

                <div className="rounded-lg border bg-orange-500/5 p-4">
                  <h4 className="mb-2 font-semibold text-orange-600 dark:text-orange-400">Anoda (Oksidasi)</h4>
                  <div className="font-mono text-sm">2Cl⁻ → Cl₂ + 2e⁻</div>
                  <p className="mt-2 text-xs text-muted-foreground">Gas klorin dibebaskan di anoda</p>
                </div>
              </div>

              <Alert className="mt-6">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Proses ini memerlukan energi listrik yang sangat besar dan harus dilakukan pada suhu tinggi karena
                  NaCl harus dalam keadaan cair.
                </AlertDescription>
              </Alert>
            </Card>
          </section>

          {/* Reaksi-Reaksi Penting */}
          <section className="animate-slide-up">
            <div className="mb-6 flex items-center gap-3">
              <FlaskConical className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Reaksi-Reaksi Penting</h2>
            </div>

            <div className="space-y-4">
              <Card className="p-6">
                <h3 className="mb-3 text-lg font-semibold">Reaksi dengan Air</h3>
                <div className="rounded-lg bg-muted p-4 font-mono text-sm">2Na(s) + 2H₂O(l) → 2NaOH(aq) + H₂(g)</div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Reaksi sangat eksotermis dan menghasilkan gas hidrogen yang dapat terbakar. Reaktivitas meningkat dari
                  Li ke Cs.
                </p>
              </Card>

              <Card className="p-6">
                <h3 className="mb-3 text-lg font-semibold">Reaksi dengan Oksigen</h3>
                <div className="space-y-2">
                  <div className="rounded-lg bg-muted p-4">
                    <div className="mb-1 text-xs font-semibold text-muted-foreground">Litium:</div>
                    <div className="font-mono text-sm">4Li + O₂ → 2Li₂O (oksida normal)</div>
                  </div>
                  <div className="rounded-lg bg-muted p-4">
                    <div className="mb-1 text-xs font-semibold text-muted-foreground">Natrium:</div>
                    <div className="font-mono text-sm">2Na + O₂ → Na₂O₂ (peroksida)</div>
                  </div>
                  <div className="rounded-lg bg-muted p-4">
                    <div className="mb-1 text-xs font-semibold text-muted-foreground">Kalium:</div>
                    <div className="font-mono text-sm">K + O₂ → KO₂ (superoksida)</div>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="mb-3 text-lg font-semibold">Reaksi dengan Halogen</h3>
                <div className="rounded-lg bg-muted p-4 font-mono text-sm">2Na + Cl₂ → 2NaCl</div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  Reaksi berlangsung sangat cepat dengan nyala terang, membentuk garam halida ionik.
                </p>
              </Card>
            </div>
          </section>

          {/* Kegunaan Senyawa */}
          <section className="animate-slide-up">
            <h2 className="mb-6 text-3xl font-bold">Kegunaan Senyawa Logam Alkali</h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Card className="p-5">
                <h4 className="mb-2 font-semibold">NaCl (Garam Dapur)</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Bumbu masakan, pengawet makanan, bahan baku industri kimia
                </p>
              </Card>

              <Card className="p-5">
                <h4 className="mb-2 font-semibold">NaOH (Natrium Hidroksida)</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pembuatan sabun, kertas, pembersih saluran air
                </p>
              </Card>

              <Card className="p-5">
                <h4 className="mb-2 font-semibold">Na₂CO₃ (Soda Abu)</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Pembuatan kaca, deterjen, pelembut air</p>
              </Card>

              <Card className="p-5">
                <h4 className="mb-2 font-semibold">NaHCO₃ (Soda Kue)</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Bahan pengembang kue, antasida, pemadam kebakaran
                </p>
              </Card>

              <Card className="p-5">
                <h4 className="mb-2 font-semibold">Litium (Li)</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Baterai lithium-ion untuk smartphone, laptop, kendaraan listrik
                </p>
              </Card>

              <Card className="p-5">
                <h4 className="mb-2 font-semibold">KCl (Kalium Klorida)</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Pupuk, pengganti garam untuk hipertensi</p>
              </Card>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
