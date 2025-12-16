"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

interface Element {
  symbol: string
  name: string
  number: number
  group: "alkali" | "halogen" | "noble" | "transition" | "other"
  ei?: string // Energi Ionisasi
  ae?: string // Afinitas Elektron
  mass: string
}

const elements: Element[] = [
  { symbol: "H", name: "Hidrogen", number: 1, group: "other", mass: "1.008", ei: "1312 kJ/mol" },
  { symbol: "He", name: "Helium", number: 2, group: "noble", mass: "4.003", ei: "2372 kJ/mol" },
  { symbol: "Li", name: "Litium", number: 3, group: "alkali", mass: "6.941", ei: "520 kJ/mol" },
  { symbol: "Be", name: "Berilium", number: 4, group: "other", mass: "9.012" },
  { symbol: "B", name: "Boron", number: 5, group: "other", mass: "10.81" },
  { symbol: "C", name: "Karbon", number: 6, group: "other", mass: "12.01" },
  { symbol: "N", name: "Nitrogen", number: 7, group: "other", mass: "14.01" },
  { symbol: "O", name: "Oksigen", number: 8, group: "other", mass: "16.00" },
  { symbol: "F", name: "Fluor", number: 9, group: "halogen", mass: "19.00", ae: "-328 kJ/mol" },
  { symbol: "Ne", name: "Neon", number: 10, group: "noble", mass: "20.18", ei: "2081 kJ/mol" },
  { symbol: "Na", name: "Natrium", number: 11, group: "alkali", mass: "22.99", ei: "496 kJ/mol" },
  { symbol: "Mg", name: "Magnesium", number: 12, group: "other", mass: "24.31" },
  { symbol: "Al", name: "Aluminium", number: 13, group: "other", mass: "26.98" },
  { symbol: "Si", name: "Silikon", number: 14, group: "other", mass: "28.09" },
  { symbol: "P", name: "Fosfor", number: 15, group: "other", mass: "30.97" },
  { symbol: "S", name: "Belerang", number: 16, group: "other", mass: "32.07" },
  { symbol: "Cl", name: "Klor", number: 17, group: "halogen", mass: "35.45", ae: "-349 kJ/mol" },
  { symbol: "Ar", name: "Argon", number: 18, group: "noble", mass: "39.95", ei: "1521 kJ/mol" },
  { symbol: "K", name: "Kalium", number: 19, group: "alkali", mass: "39.10", ei: "419 kJ/mol" },
  { symbol: "Ca", name: "Kalsium", number: 20, group: "other", mass: "40.08" },
  { symbol: "Sc", name: "Skandium", number: 21, group: "transition", mass: "44.96" },
  { symbol: "Ti", name: "Titanium", number: 22, group: "transition", mass: "47.87" },
  { symbol: "V", name: "Vanadium", number: 23, group: "transition", mass: "50.94" },
  { symbol: "Cr", name: "Kromium", number: 24, group: "transition", mass: "52.00" },
  { symbol: "Mn", name: "Mangan", number: 25, group: "transition", mass: "54.94" },
  { symbol: "Fe", name: "Besi", number: 26, group: "transition", mass: "55.85" },
  { symbol: "Co", name: "Kobalt", number: 27, group: "transition", mass: "58.93" },
  { symbol: "Ni", name: "Nikel", number: 28, group: "transition", mass: "58.69" },
  { symbol: "Cu", name: "Tembaga", number: 29, group: "transition", mass: "63.55" },
  { symbol: "Zn", name: "Seng", number: 30, group: "transition", mass: "65.38" },
  { symbol: "Br", name: "Brom", number: 35, group: "halogen", mass: "79.90", ae: "-325 kJ/mol" },
  { symbol: "Kr", name: "Kripton", number: 36, group: "noble", mass: "83.80", ei: "1351 kJ/mol" },
  { symbol: "Rb", name: "Rubidium", number: 37, group: "alkali", mass: "85.47", ei: "403 kJ/mol" },
  { symbol: "I", name: "Iodin", number: 53, group: "halogen", mass: "126.90", ae: "-295 kJ/mol" },
  { symbol: "Xe", name: "Xenon", number: 54, group: "noble", mass: "131.29", ei: "1170 kJ/mol" },
  { symbol: "Cs", name: "Sesium", number: 55, group: "alkali", mass: "132.91", ei: "376 kJ/mol" },
]

const groupColors = {
  alkali: "bg-red-100 hover:bg-red-200 border-red-300 dark:bg-red-950 dark:hover:bg-red-900 dark:border-red-800",
  halogen:
    "bg-green-100 hover:bg-green-200 border-green-300 dark:bg-green-950 dark:hover:bg-green-900 dark:border-green-800",
  noble:
    "bg-purple-100 hover:bg-purple-200 border-purple-300 dark:bg-purple-950 dark:hover:bg-purple-900 dark:border-purple-800",
  transition:
    "bg-orange-100 hover:bg-orange-200 border-orange-300 dark:bg-orange-950 dark:hover:bg-orange-900 dark:border-orange-800",
  other:
    "bg-slate-100 hover:bg-slate-200 border-slate-300 dark:bg-slate-900 dark:hover:bg-slate-800 dark:border-slate-700",
}

export function PeriodicTable() {
  const [selectedElement, setSelectedElement] = useState<Element | null>(null)

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center justify-center gap-4 text-sm animate-fade-in">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded border bg-red-100 border-red-300 dark:bg-red-950 dark:border-red-800" />
          <span>Logam Alkali (IA)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded border bg-green-100 border-green-300 dark:bg-green-950 dark:border-green-800" />
          <span>Halogen (VIIA)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded border bg-purple-100 border-purple-300 dark:bg-purple-950 dark:border-purple-800" />
          <span>Gas Mulia (VIIIA)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded border bg-orange-100 border-orange-300 dark:bg-orange-950 dark:border-orange-800" />
          <span>Logam Transisi</span>
        </div>
      </div>

      <div className="overflow-x-auto pb-4">
        <div
          className="inline-grid gap-1 min-w-max animate-fade-in"
          style={{ gridTemplateColumns: "repeat(18, minmax(60px, 1fr))" }}
        >
          {elements.map((element, index) => (
            <button
              key={element.symbol}
              onClick={() => setSelectedElement(element)}
              className={`relative aspect-square rounded-lg border-2 p-2 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:z-10 hover:-translate-y-1 animate-element-pop ${
                groupColors[element.group]
              }`}
              style={{
                gridColumn: getGridPosition(element.number).column,
                gridRow: getGridPosition(element.number).row,
                animationDelay: `${index * 0.02}s`,
              }}
            >
              <div className="absolute top-1 left-1 text-[10px] font-medium opacity-60">{element.number}</div>
              <div className="flex h-full flex-col items-center justify-center">
                <div className="text-xl font-bold transition-transform group-hover:scale-125">{element.symbol}</div>
                <div className="text-[10px] opacity-70">{element.name}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedElement} onOpenChange={() => setSelectedElement(null)}>
        <DialogContent className="animate-fade-in">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              {selectedElement?.name} ({selectedElement?.symbol})
            </DialogTitle>
            <DialogDescription>Nomor Atom: {selectedElement?.number}</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <span className="font-semibold">Massa Atom: </span>
              <span>{selectedElement?.mass} u</span>
            </div>
            {selectedElement?.ei && (
              <div>
                <span className="font-semibold">Energi Ionisasi: </span>
                <span>{selectedElement.ei}</span>
              </div>
            )}
            {selectedElement?.ae && (
              <div>
                <span className="font-semibold">Afinitas Elektron: </span>
                <span>{selectedElement.ae}</span>
              </div>
            )}
            <div>
              <span className="font-semibold">Golongan: </span>
              <span className="capitalize">
                {selectedElement?.group === "alkali" && "Logam Alkali (IA)"}
                {selectedElement?.group === "halogen" && "Halogen (VIIA)"}
                {selectedElement?.group === "noble" && "Gas Mulia (VIIIA)"}
                {selectedElement?.group === "transition" && "Logam Transisi"}
                {selectedElement?.group === "other" && "Unsur Lainnya"}
              </span>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}

function getGridPosition(atomicNumber: number): { row: number; column: number } {
  // Simplified periodic table positioning
  const positions: Record<number, { row: number; column: number }> = {
    1: { row: 1, column: 1 },
    2: { row: 1, column: 18 },
    3: { row: 2, column: 1 },
    4: { row: 2, column: 2 },
    5: { row: 2, column: 13 },
    6: { row: 2, column: 14 },
    7: { row: 2, column: 15 },
    8: { row: 2, column: 16 },
    9: { row: 2, column: 17 },
    10: { row: 2, column: 18 },
    11: { row: 3, column: 1 },
    12: { row: 3, column: 2 },
    13: { row: 3, column: 13 },
    14: { row: 3, column: 14 },
    15: { row: 3, column: 15 },
    16: { row: 3, column: 16 },
    17: { row: 3, column: 17 },
    18: { row: 3, column: 18 },
    19: { row: 4, column: 1 },
    20: { row: 4, column: 2 },
    21: { row: 4, column: 3 },
    22: { row: 4, column: 4 },
    23: { row: 4, column: 5 },
    24: { row: 4, column: 6 },
    25: { row: 4, column: 7 },
    26: { row: 4, column: 8 },
    27: { row: 4, column: 9 },
    28: { row: 4, column: 10 },
    29: { row: 4, column: 11 },
    30: { row: 4, column: 12 },
    35: { row: 4, column: 17 },
    36: { row: 4, column: 18 },
    37: { row: 5, column: 1 },
    53: { row: 5, column: 17 },
    54: { row: 5, column: 18 },
    55: { row: 6, column: 1 },
  }
  return positions[atomicNumber] || { row: 1, column: 1 }
}
