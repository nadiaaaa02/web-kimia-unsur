import type React from "react"
import Link from "next/link"
import { Card } from "@/components/ui/card"

export function ModuleCard({
  title,
  description,
  icon,
  href,
  color,
  fullWidth = false,
}: {
  title: string
  description: string
  icon: React.ReactNode
  href: string
  color: string
  fullWidth?: boolean
}) {
  return (
    <Link href={href} className={fullWidth ? "col-span-full md:col-span-1" : ""}>
      <Card className="group h-full p-6 transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:-translate-y-1 cursor-pointer border-2 hover:border-primary/50 animate-fade-in-up">
        <div
          className={`mb-4 inline-flex rounded-xl p-3 ${color} transition-transform group-hover:scale-110 group-hover:rotate-3`}
        >
          {icon}
        </div>
        <h3 className="mb-2 text-xl font-semibold group-hover:text-primary transition-colors">{title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </Card>
    </Link>
  )
}
