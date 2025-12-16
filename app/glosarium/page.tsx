"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, BookOpen, ExternalLink } from "lucide-react"

interface GlossaryTerm {
  term: string
  definition: string
  category: "umum" | "alkali" | "halogen" | "gas-mulia" | "transisi"
  relatedTerms?: string[]
}

const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Afinitas Elektron",
    definition:
      "Energi yang dilepaskan ketika suatu atom dalam keadaan gas menerima satu elektron untuk membentuk ion negatif. Afinitas elektron yang lebih negatif menunjukkan kecenderungan yang lebih besar untuk menerima elektron.",
    category: "umum",
    relatedTerms: ["Energi Ionisasi", "Oksidator"],
  },
  {
    term: "Aturan Aufbau",
    definition:
      "Prinsip pengisian elektron dalam orbital atom, di mana elektron mengisi orbital dari energi terendah ke energi tertinggi: 1s, 2s, 2p, 3s, 3p, 4s, 3d, dst.",
    category: "umum",
    relatedTerms: ["Konfigurasi Elektron", "Kaidah Hund"],
  },
  {
    term: "Bilangan Koordinasi",
    definition:
      "Jumlah ligan yang terikat langsung pada ion pusat dalam suatu ion kompleks. Contoh: dalam [Fe(CN)₆]³⁻, bilangan koordinasinya adalah 6.",
    category: "transisi",
    relatedTerms: ["Ion Kompleks", "Ligan"],
  },
  {
    term: "Destilasi Bertingkat",
    definition:
      "Proses pemisahan komponen-komponen campuran berdasarkan perbedaan titik didihnya. Digunakan untuk memperoleh gas mulia dari udara cair.",
    category: "gas-mulia",
    relatedTerms: ["Gas Mulia"],
  },
  {
    term: "Disproporsionasi",
    definition:
      "Reaksi redoks di mana satu unsur mengalami oksidasi dan reduksi secara bersamaan. Contoh: Cl₂ + H₂O → HCl + HClO (Cl dari 0 menjadi -1 dan +1).",
    category: "halogen",
    relatedTerms: ["Oksidasi", "Reduksi"],
  },
  {
    term: "Duplet",
    definition: "Konfigurasi elektron stabil dengan 2 elektron pada kulit terluar, seperti pada helium (He).",
    category: "gas-mulia",
    relatedTerms: ["Oktet", "Gas Mulia"],
  },
  {
    term: "Energi Hidrasi",
    definition:
      "Energi yang dilepaskan ketika ion-ion dikelilingi oleh molekul air dalam larutan. Energi hidrasi Li+ sangat besar karena ukuran ionnya yang kecil.",
    category: "alkali",
    relatedTerms: ["Litium", "Reduktor"],
  },
  {
    term: "Energi Ionisasi (EI)",
    definition:
      "Energi minimum yang diperlukan untuk melepaskan satu elektron dari atom netral dalam fase gas. Energi ionisasi rendah menunjukkan unsur adalah reduktor kuat.",
    category: "umum",
    relatedTerms: ["Reduktor", "Alkali"],
  },
  {
    term: "Gas Mulia",
    definition:
      "Golongan unsur dengan konfigurasi elektron kulit terluar penuh (oktet, kecuali He: duplet), sehingga sangat stabil dan inert (tidak reaktif). Termasuk He, Ne, Ar, Kr, Xe, Rn.",
    category: "gas-mulia",
    relatedTerms: ["Inert", "Oktet"],
  },
  {
    term: "Halogen",
    definition:
      "Golongan VIIA dengan 7 elektron valensi, membentuk molekul diatomik (X₂), dan merupakan oksidator kuat. Termasuk F, Cl, Br, I, At.",
    category: "halogen",
    relatedTerms: ["Oksidator", "Molekul Diatomik"],
  },
  {
    term: "Inert",
    definition:
      "Sifat tidak reaktif atau sangat stabil secara kimia. Gas mulia bersifat inert karena memiliki konfigurasi elektron yang stabil.",
    category: "gas-mulia",
    relatedTerms: ["Gas Mulia", "Oktet"],
  },
  {
    term: "Ion Kompleks",
    definition:
      "Spesies kimia yang terdiri dari ion pusat (biasanya logam transisi) yang dikelilingi oleh ligan. Contoh: [Cu(NH₃)₄]²⁺, [Fe(CN)₆]³⁻.",
    category: "transisi",
    relatedTerms: ["Ligan", "Bilangan Koordinasi"],
  },
  {
    term: "Kaidah Hund",
    definition:
      "Elektron akan mengisi orbital secara sendiri-sendiri dengan spin paralel sebelum berpasangan dalam orbital yang sama. Memberikan kestabilan maksimum.",
    category: "umum",
    relatedTerms: ["Konfigurasi Elektron", "Aturan Aufbau"],
  },
  {
    term: "Keelektronegatifan (KE)",
    definition:
      "Kemampuan atom untuk menarik elektron dalam suatu ikatan kimia. Fluor memiliki keelektronegatifan tertinggi (4.0). Semakin tinggi KE, semakin kuat sifat oksidatornya.",
    category: "umum",
    relatedTerms: ["Oksidator", "Halogen"],
  },
  {
    term: "Ligan",
    definition:
      "Molekul atau ion yang memiliki pasangan elektron bebas dan dapat berikatan dengan ion logam pusat membentuk ion kompleks. Contoh: H₂O, NH₃, Cl⁻, CN⁻.",
    category: "transisi",
    relatedTerms: ["Ion Kompleks", "Bilangan Koordinasi"],
  },
  {
    term: "Logam Alkali",
    definition:
      "Golongan IA dengan 1 elektron valensi, sangat reaktif, reduktor terkuat, dan membentuk ion M+. Termasuk Li, Na, K, Rb, Cs, Fr.",
    category: "alkali",
    relatedTerms: ["Reduktor", "Energi Ionisasi"],
  },
  {
    term: "Logam Transisi",
    definition:
      "Unsur blok-d yang memiliki sifat khas: bilangan oksidasi bervariasi, senyawa berwarna, paramagnetik, dan dapat membentuk ion kompleks. Contoh: Fe, Cu, Cr, Ni.",
    category: "transisi",
    relatedTerms: ["Paramagnetisme", "Ion Kompleks"],
  },
  {
    term: "Molekul Diatomik",
    definition:
      "Molekul yang terdiri dari dua atom yang sama. Halogen (F₂, Cl₂, Br₂, I₂) dan beberapa unsur lain (H₂, N₂, O₂) membentuk molekul diatomik.",
    category: "halogen",
    relatedTerms: ["Halogen"],
  },
  {
    term: "Oktet",
    definition:
      "Konfigurasi elektron stabil dengan 8 elektron pada kulit terluar, seperti pada gas mulia (kecuali He). Atom cenderung mencapai oktet melalui ikatan kimia.",
    category: "umum",
    relatedTerms: ["Gas Mulia", "Duplet"],
  },
  {
    term: "Oksidator",
    definition:
      "Zat yang menerima elektron dalam reaksi redoks (mengalami reduksi) dan menyebabkan zat lain teroksidasi. Halogen adalah oksidator kuat, terutama F₂.",
    category: "umum",
    relatedTerms: ["Halogen", "Reduksi"],
  },
  {
    term: "Paramagnetisme",
    definition:
      "Sifat suatu zat yang tertarik ke medan magnet karena memiliki elektron tidak berpasangan. Sebagian besar logam transisi bersifat paramagnetik.",
    category: "transisi",
    relatedTerms: ["Logam Transisi", "Elektron Tidak Berpasangan"],
  },
  {
    term: "Pemisahan Orbital d",
    definition:
      "Fenomena di mana orbital d yang semula memiliki energi sama terpisah menjadi tingkat energi berbeda karena pengaruh ligan, menyebabkan senyawa logam transisi berwarna.",
    category: "transisi",
    relatedTerms: ["Teori Medan Kristal", "Logam Transisi"],
  },
  {
    term: "Proses Deacon",
    definition:
      "Metode pembuatan klorin (Cl₂) dengan mengoksidasi HCl menggunakan oksigen pada suhu 400-450°C dengan katalis CuCl₂: 4HCl + O₂ → 2Cl₂ + 2H₂O.",
    category: "halogen",
    relatedTerms: ["Klorin", "Halogen"],
  },
  {
    term: "Proses Down",
    definition:
      "Metode pembuatan natrium melalui elektrolisis leburan NaCl pada suhu 600°C. Logam Na terbentuk di katoda dan gas Cl₂ di anoda.",
    category: "alkali",
    relatedTerms: ["Natrium", "Elektrolisis"],
  },
  {
    term: "Proses Klor-Alkali",
    definition:
      "Elektrolisis larutan NaCl menggunakan sel membran untuk menghasilkan Cl₂ (anoda), H₂ (katoda), dan NaOH. Penting untuk industri kimia.",
    category: "halogen",
    relatedTerms: ["Klorin", "Elektrolisis"],
  },
  {
    term: "Proses Tanur Tinggi",
    definition:
      "Metode pembuatan besi dari bijih besi (Fe₂O₃) dengan mereduksinya menggunakan karbon monoksida (CO) dari kokas pada suhu tinggi.",
    category: "transisi",
    relatedTerms: ["Besi", "Reduksi"],
  },
  {
    term: "Prinsip Larangan Pauli",
    definition:
      "Tidak ada dua elektron dalam satu atom yang memiliki keempat bilangan kuantum yang sama. Dalam satu orbital maksimal terdapat 2 elektron dengan spin berlawanan.",
    category: "umum",
    relatedTerms: ["Konfigurasi Elektron", "Bilangan Kuantum"],
  },
  {
    term: "Reaksi Pendesakan",
    definition:
      "Reaksi di mana halogen yang lebih reaktif mendesak halida dari halogen yang kurang reaktif. Contoh: Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂.",
    category: "halogen",
    relatedTerms: ["Halogen", "Oksidator"],
  },
  {
    term: "Reduktor",
    definition:
      "Zat yang memberikan elektron dalam reaksi redoks (mengalami oksidasi) dan menyebabkan zat lain tereduksi. Logam alkali adalah reduktor terkuat.",
    category: "umum",
    relatedTerms: ["Alkali", "Oksidasi"],
  },
  {
    term: "Teori Medan Kristal",
    definition:
      "Teori yang menjelaskan pemisahan orbital d dalam ion kompleks logam transisi akibat pengaruh ligan, menyebabkan senyawa berwarna karena transisi elektron d-d.",
    category: "transisi",
    relatedTerms: ["Pemisahan Orbital d", "Ion Kompleks"],
  },
  {
    term: "Transisi Elektron d-d",
    definition:
      "Perpindahan elektron dari orbital d tingkat energi rendah ke orbital d tingkat energi tinggi dalam ion logam transisi, menyerap cahaya tampak dan menyebabkan warna.",
    category: "transisi",
    relatedTerms: ["Logam Transisi", "Senyawa Berwarna"],
  },
  {
    term: "Uji Nyala",
    definition:
      "Metode identifikasi unsur berdasarkan warna cahaya yang dipancarkan saat dipanaskan. Logam alkali menghasilkan warna khas: Li (merah), Na (kuning), K (ungu).",
    category: "alkali",
    relatedTerms: ["Logam Alkali"],
  },
]

const categoryColors = {
  umum: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400",
  alkali: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400",
  halogen: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
  "gas-mulia": "bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-400",
  transisi: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400",
}

const categoryLabels = {
  umum: "Umum",
  alkali: "Logam Alkali",
  halogen: "Halogen",
  "gas-mulia": "Gas Mulia",
  transisi: "Logam Transisi",
}

export default function GlosariumPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("semua")

  const filteredTerms = glossaryTerms
    .filter((term) => {
      const matchesSearch =
        term.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
        term.definition.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "semua" || term.category === selectedCategory
      return matchesSearch && matchesCategory
    })
    .sort((a, b) => a.term.localeCompare(b.term))

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b bg-gradient-to-b from-primary/10 to-background py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <BookOpen className="mx-auto mb-4 h-12 w-12 text-primary" />
            <h1 className="mb-4 text-4xl font-bold tracking-tight lg:text-5xl">Glosarium</h1>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Kamus istilah kimia unsur untuk membantu pemahaman materi. Cari definisi dan konsep penting di sini.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-5xl">
          {/* Search and Filter */}
          <div className="mb-8 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Cari istilah atau definisi..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 text-base"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold">Kategori:</span>
              <button
                onClick={() => setSelectedCategory("semua")}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  selectedCategory === "semua"
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                Semua ({glossaryTerms.length})
              </button>
              {Object.entries(categoryLabels).map(([key, label]) => {
                const count = glossaryTerms.filter((t) => t.category === key).length
                return (
                  <button
                    key={key}
                    onClick={() => setSelectedCategory(key)}
                    className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                      selectedCategory === key
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                  >
                    {label} ({count})
                  </button>
                )
              })}
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-4 text-sm text-muted-foreground">
            Menampilkan {filteredTerms.length} dari {glossaryTerms.length} istilah
          </div>

          {/* Glossary Terms */}
          <div className="space-y-4">
            {filteredTerms.length === 0 ? (
              <Card className="p-12 text-center">
                <p className="text-muted-foreground">Tidak ada istilah yang ditemukan. Coba kata kunci lain.</p>
              </Card>
            ) : (
              filteredTerms.map((term, index) => (
                <Card key={index} className="p-6 transition-shadow hover:shadow-md">
                  <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
                    <h3 className="text-xl font-bold">{term.term}</h3>
                    <Badge className={categoryColors[term.category]}>{categoryLabels[term.category]}</Badge>
                  </div>
                  <p className="mb-4 text-muted-foreground leading-relaxed">{term.definition}</p>
                  {term.relatedTerms && term.relatedTerms.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-muted-foreground">Terkait:</span>
                      {term.relatedTerms.map((related, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {related}
                        </Badge>
                      ))}
                    </div>
                  )}
                </Card>
              ))
            )}
          </div>

          {/* Resources Section */}
          <section className="mt-16">
            <h2 className="mb-6 text-2xl font-bold">Sumber Belajar Tambahan</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="p-6 hover:shadow-md transition-shadow">
                <h3 className="mb-2 flex items-center gap-2 font-semibold">
                  <ExternalLink className="h-4 w-4" />
                  Tabel Periodik Interaktif
                </h3>
                <p className="mb-3 text-sm text-muted-foreground leading-relaxed">
                  Kembali ke halaman utama untuk menjelajahi tabel periodik interaktif dengan informasi detail setiap
                  unsur.
                </p>
                <a
                  href="/"
                  className="text-sm font-medium text-primary hover:underline"
                  onClick={(e) => {
                    e.preventDefault()
                    window.location.href = "/"
                  }}
                >
                  Kunjungi Halaman Utama →
                </a>
              </Card>

              <Card className="p-6 hover:shadow-md transition-shadow">
                <h3 className="mb-2 flex items-center gap-2 font-semibold">
                  <BookOpen className="h-4 w-4" />
                  Modul Pembelajaran
                </h3>
                <p className="mb-3 text-sm text-muted-foreground leading-relaxed">
                  Pelajari setiap golongan unsur secara mendalam dengan materi lengkap, animasi, dan contoh reaksi.
                </p>
                <div className="flex flex-wrap gap-2">
                  <a href="/pengantar" className="text-sm text-primary hover:underline">
                    Pengantar
                  </a>
                  <span className="text-muted-foreground">•</span>
                  <a href="/alkali" className="text-sm text-primary hover:underline">
                    Alkali
                  </a>
                  <span className="text-muted-foreground">•</span>
                  <a href="/halogen" className="text-sm text-primary hover:underline">
                    Halogen
                  </a>
                  <span className="text-muted-foreground">•</span>
                  <a href="/gas-mulia" className="text-sm text-primary hover:underline">
                    Gas Mulia
                  </a>
                  <span className="text-muted-foreground">•</span>
                  <a href="/transisi" className="text-sm text-primary hover:underline">
                    Transisi
                  </a>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-md transition-shadow">
                <h3 className="mb-2 flex items-center gap-2 font-semibold">
                  <ExternalLink className="h-4 w-4" />
                  Video Pembelajaran
                </h3>
                <p className="mb-3 text-sm text-muted-foreground leading-relaxed">
                  Tonton demonstrasi reaksi kimia dan penjelasan konsep melalui video edukatif untuk pemahaman yang
                  lebih baik.
                </p>
                <p className="text-sm text-muted-foreground">Tersedia di platform: YouTube Kimia Edu, Khan Academy</p>
              </Card>

              <Card className="p-6 hover:shadow-md transition-shadow">
                <h3 className="mb-2 flex items-center gap-2 font-semibold">
                  <ExternalLink className="h-4 w-4" />
                  Simulasi Laboratorium Virtual
                </h3>
                <p className="mb-3 text-sm text-muted-foreground leading-relaxed">
                  Praktikkan eksperimen kimia secara virtual dengan simulasi interaktif yang aman dan mudah diakses.
                </p>
                <p className="text-sm text-muted-foreground">Rekomendasi: PhET Interactive Simulations</p>
              </Card>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
