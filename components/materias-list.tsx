"use client"

import type { Materia } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, ChevronRight } from "lucide-react"

interface MateriasListProps {
  materias: Materia[]
  onSelect: (materia: Materia) => void
}

export function MateriasList({ materias, onSelect }: MateriasListProps) {
  if (materias.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
          <BookOpen className="w-8 h-8 text-muted-foreground" />
        </div>
        <p className="text-muted-foreground">
          Nenhuma matéria adicionada ainda.
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          Clique em "Adicionar" para criar sua primeira matéria.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {materias.map((materia) => (
        <Card
          key={materia.id}
          className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
          onClick={() => onSelect(materia)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5 text-accent" />
              </div>
              <div className="min-w-0">
                <h3 className="font-medium text-foreground truncate">{materia.nome}</h3>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <Badge variant="secondary" className="text-xs">
                    {materia.ano}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    {materia.periodo}° Período
                  </Badge>
                  {materia.cursos && (
                    <span className="text-xs text-muted-foreground truncate">
                      {materia.cursos.nome}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
          </div>
        </Card>
      ))}
    </div>
  )
}
