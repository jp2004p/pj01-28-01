"use client"

import type { Curso } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { GraduationCap, ChevronRight } from "lucide-react"

interface CursosListProps {
  cursos: Curso[]
  onSelect: (curso: Curso) => void
}

export function CursosList({ cursos, onSelect }: CursosListProps) {
  if (cursos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
          <GraduationCap className="w-8 h-8 text-muted-foreground" />
        </div>
        <p className="text-muted-foreground">
          Nenhum curso adicionado ainda.
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          Clique em "Adicionar" para criar seu primeiro curso.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {cursos.map((curso) => (
        <Card
          key={curso.id}
          className="p-4 cursor-pointer hover:bg-muted/50 transition-colors"
          onClick={() => onSelect(curso)}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">{curso.nome}</h3>
                <p className="text-xs text-muted-foreground">
                  Criado em {new Date(curso.created_at).toLocaleDateString("pt-BR")}
                </p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>
        </Card>
      ))}
    </div>
  )
}
