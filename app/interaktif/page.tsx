import { ElectronConfigGame } from "@/components/interactive/electron-config-game"
import { FlameTestSimulator } from "@/components/interactive/flame-test-simulator"
import { ReactionSimulator } from "@/components/interactive/reaction-simulator"
import { Sparkles, Gamepad2 } from "lucide-react"

export default function InteraktifPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b bg-gradient-to-b from-purple-500/10 to-background py-16 animate-fade-in">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-4 flex items-center justify-center gap-2">
              <Gamepad2 className="h-8 w-8 text-primary animate-bounce" />
              <Sparkles className="h-8 w-8 text-primary animate-pulse" />
            </div>
            <h1 className="mb-4 text-4xl font-bold tracking-tight lg:text-5xl">Pembelajaran Interaktif</h1>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
              Belajar kimia dengan cara yang menyenangkan melalui simulasi interaktif, drag-and-drop, dan umpan balik
              instan!
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-5xl space-y-12">
          {/* Electron Configuration Game */}
          <section className="animate-slide-up">
            <div className="mb-6">
              <h2 className="text-3xl font-bold mb-2">Susun Konfigurasi Elektron</h2>
              <p className="text-muted-foreground">
                Drag dan drop elektron ke orbital yang tepat sesuai aturan Aufbau!
              </p>
            </div>
            <ElectronConfigGame />
          </section>

          {/* Flame Test Simulator */}
          <section className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <div className="mb-6">
              <h2 className="text-3xl font-bold mb-2">Simulasi Uji Nyala</h2>
              <p className="text-muted-foreground">Amati warna api dan identifikasi unsur logam yang diuji!</p>
            </div>
            <FlameTestSimulator />
          </section>

          {/* Reaction Simulator */}
          <section className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="mb-6">
              <h2 className="text-3xl font-bold mb-2">Simulasi Reaksi Kimia</h2>
              <p className="text-muted-foreground">Lihat animasi reaksi kimia secara real-time dengan efek visual!</p>
            </div>
            <ReactionSimulator />
          </section>
        </div>
      </div>
    </div>
  )
}
