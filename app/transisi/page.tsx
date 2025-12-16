import { Card } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Hammer, Palette, Magnet, FlaskConical, Factory, Atom } from "lucide-react"

export default function TransisiPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b bg-gradient-to-b from-orange-500/10 to-background py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge className="mb-4 bg-orange-500 text-white">Periode Keempat</Badge>
            <h1 className="mb-4 text-4xl font-bold tracking-tight lg:text-5xl">Logam Transisi</h1>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Unsur blok-d dengan sifat khas: bilangan oksidasi bervariasi, senyawa berwarna, paramagnetik, dan
              pembentukan ion kompleks. Logam keras dengan titik leleh tinggi.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-5xl space-y-12">
          {/* Sifat Umum */}
          <section>
            <div className="mb-6 flex items-center gap-3">
              <Hammer className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Sifat Umum Logam Transisi</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="p-6">
                <h3 className="mb-4 text-xl font-semibold">Sifat Fisik</h3>
                <ul className="space-y-2 text-muted-foreground leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Keras dan kuat (kecuali Hg yang cair)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Titik leleh dan titik didih tinggi</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Massa jenis tinggi</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Konduktor listrik dan panas yang sangat baik</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>Dapat ditempa dan direntangkan</span>
                  </li>
                </ul>
              </Card>

              <Card className="p-6">
                <h3 className="mb-4 text-xl font-semibold">Logam Transisi Periode 4</h3>
                <div className="grid grid-cols-5 gap-2">
                  {[
                    { symbol: "Sc", name: "Skandium", z: 21 },
                    { symbol: "Ti", name: "Titanium", z: 22 },
                    { symbol: "V", name: "Vanadium", z: 23 },
                    { symbol: "Cr", name: "Kromium", z: 24 },
                    { symbol: "Mn", name: "Mangan", z: 25 },
                    { symbol: "Fe", name: "Besi", z: 26 },
                    { symbol: "Co", name: "Kobalt", z: 27 },
                    { symbol: "Ni", name: "Nikel", z: 28 },
                    { symbol: "Cu", name: "Tembaga", z: 29 },
                    { symbol: "Zn", name: "Seng", z: 30 },
                  ].map((element) => (
                    <div
                      key={element.symbol}
                      className="aspect-square rounded-lg border-2 border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-950 p-2 text-center flex flex-col items-center justify-center"
                    >
                      <div className="text-xs text-muted-foreground">{element.z}</div>
                      <div className="font-bold">{element.symbol}</div>
                      <div className="text-[10px] text-muted-foreground">{element.name}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </section>

          {/* Sifat Khas */}
          <section>
            <div className="mb-6 flex items-center gap-3">
              <Atom className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Sifat Khas Logam Transisi</h2>
            </div>

            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-lg font-semibold">
                  <div className="flex items-center gap-2">
                    <FlaskConical className="h-5 w-5" />
                    Bilangan Oksidasi Bervariasi
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Logam transisi dapat memiliki beberapa bilangan oksidasi karena elektron 3d dan 4s memiliki energi
                    yang hampir sama, sehingga keduanya dapat terlibat dalam ikatan kimia.
                  </p>

                  <div className="space-y-3">
                    <div className="rounded-lg border p-4">
                      <div className="mb-2 font-semibold">Besi (Fe):</div>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Fe²⁺ (besi(II))</Badge>
                        <Badge variant="outline">Fe³⁺ (besi(III))</Badge>
                      </div>
                      <div className="mt-2 text-xs">Contoh: FeCl₂ dan FeCl₃</div>
                    </div>

                    <div className="rounded-lg border p-4">
                      <div className="mb-2 font-semibold">Mangan (Mn):</div>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Mn²⁺</Badge>
                        <Badge variant="outline">Mn⁴⁺</Badge>
                        <Badge variant="outline">Mn⁶⁺</Badge>
                        <Badge variant="outline">Mn⁷⁺</Badge>
                      </div>
                      <div className="mt-2 text-xs">Contoh: MnO₂, MnO₄⁻ (permanganat)</div>
                    </div>

                    <div className="rounded-lg border p-4">
                      <div className="mb-2 font-semibold">Kromium (Cr):</div>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Cr³⁺</Badge>
                        <Badge variant="outline">Cr⁶⁺</Badge>
                      </div>
                      <div className="mt-2 text-xs">Contoh: Cr₂O₃, Cr₂O₇²⁻ (dikromat)</div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-lg font-semibold">
                  <div className="flex items-center gap-2">
                    <Palette className="h-5 w-5" />
                    Senyawa Berwarna
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">
                    Senyawa logam transisi berwarna karena transisi elektron d-d. Ketika cahaya mengenai ion logam
                    transisi, elektron dalam orbital d dapat melompat ke tingkat energi yang lebih tinggi, menyerap
                    cahaya dengan panjang gelombang tertentu.
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="rounded-lg border p-4 bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-950 dark:to-blue-900">
                      <div className="font-semibold">Cu²⁺ (aq)</div>
                      <div className="text-sm text-blue-700 dark:text-blue-400">Biru</div>
                      <div className="mt-1 text-xs text-muted-foreground">Larutan tembaga sulfat</div>
                    </div>

                    <div className="rounded-lg border p-4 bg-gradient-to-br from-purple-100 to-purple-50 dark:from-purple-950 dark:to-purple-900">
                      <div className="font-semibold">MnO₄⁻</div>
                      <div className="text-sm text-purple-700 dark:text-purple-400">Ungu</div>
                      <div className="mt-1 text-xs text-muted-foreground">Kalium permanganat</div>
                    </div>

                    <div className="rounded-lg border p-4 bg-gradient-to-br from-orange-100 to-orange-50 dark:from-orange-950 dark:to-orange-900">
                      <div className="font-semibold">Cr₂O₇²⁻</div>
                      <div className="text-sm text-orange-700 dark:text-orange-400">Jingga</div>
                      <div className="mt-1 text-xs text-muted-foreground">Kalium dikromat</div>
                    </div>

                    <div className="rounded-lg border p-4 bg-gradient-to-br from-green-100 to-green-50 dark:from-green-950 dark:to-green-900">
                      <div className="font-semibold">Cr³⁺ (aq)</div>
                      <div className="text-sm text-green-700 dark:text-green-400">Hijau</div>
                      <div className="mt-1 text-xs text-muted-foreground">Kromium(III) klorida</div>
                    </div>

                    <div className="rounded-lg border p-4 bg-gradient-to-br from-pink-100 to-pink-50 dark:from-pink-950 dark:to-pink-900">
                      <div className="font-semibold">Mn²⁺ (aq)</div>
                      <div className="text-sm text-pink-700 dark:text-pink-400">Merah muda pucat</div>
                      <div className="mt-1 text-xs text-muted-foreground">Mangan(II) sulfat</div>
                    </div>

                    <div className="rounded-lg border p-4 bg-gradient-to-br from-green-200 to-green-100 dark:from-green-900 dark:to-green-800">
                      <div className="font-semibold">Ni²⁺ (aq)</div>
                      <div className="text-sm text-green-700 dark:text-green-400">Hijau</div>
                      <div className="mt-1 text-xs text-muted-foreground">Nikel(II) sulfat</div>
                    </div>
                  </div>

                  <Alert>
                    <Palette className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Teori Medan Kristal:</strong> Ligan (ion atau molekul yang berikatan dengan ion logam)
                      menyebabkan pemisahan orbital d menjadi tingkat energi yang berbeda, memungkinkan transisi
                      elektron yang menyerap cahaya tampak.
                    </AlertDescription>
                  </Alert>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3">
                <AccordionTrigger className="text-lg font-semibold">
                  <div className="flex items-center gap-2">
                    <Magnet className="h-5 w-5" />
                    Paramagnetisme
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Sebagian besar logam transisi dan senyawanya bersifat paramagnetik (tertarik ke medan magnet) karena
                    memiliki elektron tidak berpasangan dalam orbital d.
                  </p>

                  <div className="rounded-lg border p-4">
                    <div className="mb-3 font-semibold text-foreground">Contoh:</div>
                    <ul className="space-y-2 text-sm">
                      <li>• Fe³⁺: 5 elektron tidak berpasangan ([Ar] 3d⁵) - sangat paramagnetik</li>
                      <li>• Cu²⁺: 1 elektron tidak berpasangan ([Ar] 3d⁹) - lemah paramagnetik</li>
                      <li>• Zn²⁺: 0 elektron tidak berpasangan ([Ar] 3d¹⁰) - diamagnetik</li>
                    </ul>
                  </div>

                  <p className="text-sm">
                    <strong>Catatan:</strong> Semakin banyak elektron tidak berpasangan, semakin kuat sifat
                    paramagnetiknya.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4">
                <AccordionTrigger className="text-lg font-semibold">
                  <div className="flex items-center gap-2">
                    <FlaskConical className="h-5 w-5" />
                    Pembentukan Ion Kompleks
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Logam transisi dapat membentuk ion kompleks dengan ligan (molekul atau ion yang memiliki pasangan
                    elektron bebas). Ligan memberikan pasangan elektronnya ke orbital d kosong logam.
                  </p>

                  <div className="space-y-3">
                    <div className="rounded-lg border p-4 bg-primary/5">
                      <div className="mb-2 font-semibold text-foreground">Struktur Ion Kompleks:</div>
                      <div className="text-sm">
                        <strong>[Atom Pusat]</strong> dikelilingi oleh <strong>Ligan</strong> dengan{" "}
                        <strong>Bilangan Koordinasi</strong> tertentu
                      </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-lg border p-4">
                        <div className="mb-2 font-mono font-semibold">[Fe(CN)₆]³⁻</div>
                        <div className="text-sm">
                          <div>Atom pusat: Fe³⁺</div>
                          <div>Ligan: CN⁻ (sianida)</div>
                          <div>Bilangan koordinasi: 6</div>
                          <div className="mt-2 text-xs text-muted-foreground">Besi heksasianoferat(III)</div>
                        </div>
                      </div>

                      <div className="rounded-lg border p-4">
                        <div className="mb-2 font-mono font-semibold">[Cu(NH₃)₄]²⁺</div>
                        <div className="text-sm">
                          <div>Atom pusat: Cu²⁺</div>
                          <div>Ligan: NH₃ (amonia)</div>
                          <div>Bilangan koordinasi: 4</div>
                          <div className="mt-2 text-xs text-muted-foreground">Tetraamintembaga(II)</div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-lg bg-muted p-4">
                      <div className="mb-2 text-sm font-semibold text-foreground">Contoh Ligan Umum:</div>
                      <div className="flex flex-wrap gap-2 text-xs">
                        <Badge>H₂O</Badge>
                        <Badge>NH₃</Badge>
                        <Badge>Cl⁻</Badge>
                        <Badge>CN⁻</Badge>
                        <Badge>OH⁻</Badge>
                        <Badge>CO</Badge>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>

          {/* Pembuatan Besi */}
          <section>
            <div className="mb-6 flex items-center gap-3">
              <Factory className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Pembuatan Besi - Proses Tanur Tinggi</h2>
            </div>

            <Card className="p-6">
              <p className="mb-6 text-muted-foreground leading-relaxed">
                Besi diproduksi dari bijih besi (biasanya hematit Fe₂O₃ atau magnetit Fe₃O₄) dalam tanur tinggi dengan
                proses reduksi menggunakan kokas (karbon).
              </p>

              <div className="rounded-lg border p-6 bg-muted/30">
                <h4 className="mb-4 font-semibold">Bahan Baku:</h4>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-lg bg-background p-3 border">
                    <div className="font-semibold">Bijih Besi</div>
                    <div className="text-sm text-muted-foreground">Fe₂O₃ atau Fe₃O₄</div>
                  </div>
                  <div className="rounded-lg bg-background p-3 border">
                    <div className="font-semibold">Kokas (C)</div>
                    <div className="text-sm text-muted-foreground">Bahan bakar & reduktor</div>
                  </div>
                  <div className="rounded-lg bg-background p-3 border">
                    <div className="font-semibold">Batu Kapur (CaCO₃)</div>
                    <div className="text-sm text-muted-foreground">Mengikat pengotor</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <h4 className="font-semibold">Reaksi-Reaksi Utama:</h4>

                <div className="space-y-3">
                  <div className="rounded-lg border p-4">
                    <div className="mb-2 text-sm font-semibold text-muted-foreground">1. Pembentukan CO:</div>
                    <div className="font-mono text-sm">2C + O₂ → 2CO</div>
                  </div>

                  <div className="rounded-lg border p-4">
                    <div className="mb-2 text-sm font-semibold text-muted-foreground">
                      2. Reduksi bijih besi (reaksi utama):
                    </div>
                    <div className="font-mono text-sm">Fe₂O₃ + 3CO → 2Fe + 3CO₂</div>
                  </div>

                  <div className="rounded-lg border p-4">
                    <div className="mb-2 text-sm font-semibold text-muted-foreground">3. Penguraian batu kapur:</div>
                    <div className="font-mono text-sm">CaCO₃ → CaO + CO₂</div>
                  </div>

                  <div className="rounded-lg border p-4">
                    <div className="mb-2 text-sm font-semibold text-muted-foreground">4. Pembentukan terak (slag):</div>
                    <div className="font-mono text-sm">CaO + SiO₂ → CaSiO₃</div>
                    <div className="mt-2 text-xs text-muted-foreground">Terak mengapung di atas besi cair</div>
                  </div>
                </div>
              </div>

              <Alert className="mt-6">
                <Factory className="h-4 w-4" />
                <AlertDescription>
                  Besi yang dihasilkan disebut <strong>besi kasar (pig iron)</strong> yang masih mengandung 3-4% karbon.
                  Untuk membuat baja, kadar karbon harus dikurangi menjadi 0,2-1,5% melalui proses lebih lanjut.
                </AlertDescription>
              </Alert>
            </Card>
          </section>

          {/* Kegunaan */}
          <section>
            <h2 className="mb-6 text-3xl font-bold">Kegunaan Logam Transisi</h2>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Card className="p-5">
                <h4 className="mb-2 font-semibold">Besi (Fe)</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Baja untuk konstruksi, kendaraan, alat-alat mesin. Logam paling banyak digunakan di dunia.
                </p>
              </Card>

              <Card className="p-5">
                <h4 className="mb-2 font-semibold">Tembaga (Cu)</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Kabel listrik, pipa air, paduan perunggu dan kuningan.
                </p>
              </Card>

              <Card className="p-5">
                <h4 className="mb-2 font-semibold">Nikel (Ni)</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Katalis hidrogenasi, paduan baja tahan karat, baterai Ni-Cd.
                </p>
              </Card>

              <Card className="p-5">
                <h4 className="mb-2 font-semibold">Seng (Zn)</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Galvanisasi besi (anti karat), baterai, paduan kuningan.
                </p>
              </Card>

              <Card className="p-5">
                <h4 className="mb-2 font-semibold">Titanium (Ti)</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pesawat terbang, implan medis (biokompatibel), cat putih (TiO₂).
                </p>
              </Card>

              <Card className="p-5">
                <h4 className="mb-2 font-semibold">Kromium (Cr)</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pelapisan krom (mengkilap), baja tahan karat, pigmen warna.
                </p>
              </Card>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
