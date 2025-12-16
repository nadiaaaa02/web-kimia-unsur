import Link from "next/link"
import { PeriodicTable } from "@/components/periodic-table"
import { Button } from "@/components/ui/button"
import { Atom, FlaskConical, Sparkles, BookOpen } from "lucide-react"
import { AnimatedParticles } from "@/components/animated-particles"
import { HomepageMolecule3D } from "@/components/homepage-molecule-3d"
import { ModuleCard } from "./ModuleCard"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b bg-gradient-to-b from-primary/5 to-background pt-20 pb-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="absolute inset-0 opacity-30">
          <AnimatedParticles />
        </div>
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 flex items-center justify-center gap-3">
              <Atom className="h-12 w-12 text-primary animate-pulse" />
              <h1 className="text-5xl font-bold tracking-tight text-balance lg:text-6xl animate-fade-in">
                Kimia Unsur: Menggali Rahasia di Balik Tabel Periodik
              </h1>
            </div>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground text-pretty leading-relaxed animate-slide-up">
              Jelajahi dunia unsur kimia yang membentuk teknologi modern—dari baterai hingga semikonduktor, dari baja
              hingga kehidupan sehari-hari. Pelajari sifat, reaksi, dan kegunaan unsur-unsur penting untuk kelas XII
              dengan cara yang interaktif dan menarik.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 animate-slide-up-delay">
              <Button size="lg" asChild className="transition-all hover:scale-105">
                <Link href="/pengantar">
                  <BookOpen className="mr-2 h-5 w-5" />
                  Mulai Belajar
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="transition-all hover:scale-105 bg-transparent">
                <Link href="/soal">
                  <Sparkles className="mr-2 h-5 w-5" />
                  Bank Soal
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold animate-fade-in">Visualisasi Molekul 3D</h2>
            <p className="text-muted-foreground text-pretty animate-fade-in">
              Jelajahi struktur molekul dengan model 3D interaktif
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
            <div className="space-y-3 animate-slide-right">
              <h3 className="text-xl font-semibold text-center">Molekul Air (H₂O)</h3>
              <HomepageMolecule3D type="water" />
            </div>
            <div className="space-y-3 animate-slide-left">
              <h3 className="text-xl font-semibold text-center">Gas Klorin (Cl₂)</h3>
              <HomepageMolecule3D type="chlorine" />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Periodic Table Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold animate-fade-in">Tabel Periodik Interaktif</h2>
            <p className="text-muted-foreground text-pretty animate-fade-in">
              Klik pada unsur untuk melihat informasi detail tentang sifat-sifatnya
            </p>
          </div>
          <PeriodicTable />
        </div>
      </section>

      {/* Module Navigation Cards */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold animate-fade-in">Modul Pembelajaran</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <ModuleCard
              title="Pengantar Kimia Unsur"
              description="Review konfigurasi elektron, sifat periodik, dan klasifikasi unsur"
              icon={<BookOpen className="h-8 w-8" />}
              href="/pengantar"
              color="bg-blue-500/10 text-blue-600 dark:text-blue-400"
            />
            <ModuleCard
              title="Logam Alkali (IA)"
              description="Pelajari sifat reduktor kuat, reaksi dengan air, dan pembuatan natrium"
              icon={<FlaskConical className="h-8 w-8" />}
              href="/alkali"
              color="bg-red-500/10 text-red-600 dark:text-red-400"
            />
            <ModuleCard
              title="Halogen (VIIA)"
              description="Eksplorasi oksidator kuat, reaksi pendesakan, dan kegunaan senyawa"
              icon={<Sparkles className="h-8 w-8" />}
              href="/halogen"
              color="bg-green-500/10 text-green-600 dark:text-green-400"
            />
            <ModuleCard
              title="Gas Mulia (VIIIA)"
              description="Temukan sifat inert, senyawa gas mulia, dan aplikasi teknologi"
              icon={<Atom className="h-8 w-8" />}
              href="/gas-mulia"
              color="bg-purple-500/10 text-purple-600 dark:text-purple-400"
            />
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <ModuleCard
              title="Logam Transisi"
              description="Pahami bilangan oksidasi bervariasi, senyawa berwarna, dan ion kompleks"
              icon={<FlaskConical className="h-8 w-8" />}
              href="/transisi"
              color="bg-orange-500/10 text-orange-600 dark:text-orange-400"
            />
            <ModuleCard
              title="Pembelajaran Interaktif"
              description="Simulasi, drag-and-drop, uji nyala, dan reaksi kimia dengan umpan balik instan"
              icon={<Sparkles className="h-8 w-8" />}
              href="/interaktif"
              color="bg-purple-500/10 text-purple-600 dark:text-purple-400"
            />
            <ModuleCard
              title="Bank Soal & Glosarium"
              description="Uji pemahaman dengan kuis interaktif dan pelajari istilah-istilah penting"
              icon={<Sparkles className="h-8 w-8" />}
              href="/soal"
              color="bg-teal-500/10 text-teal-600 dark:text-teal-400"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
