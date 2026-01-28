"use client"

import { useState } from "react"
import type { Prova } from "@/lib/types"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileImage } from "lucide-react"
import { ProvaViewer } from "@/components/prova-viewer"

interface ProvasListProps {
  provas: Prova[]
}

export function ProvasList({ provas }: ProvasListProps) {
  const [selectedProva, setSelectedProva] = useState<Prova | null>(null)

  if (provas.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
          <FileImage className="w-8 h-8 text-muted-foreground" />
        </div>
        <p className="text-muted-foreground">
          Nenhuma prova adicionada ainda.
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          Clique em "Adicionar" para enviar sua primeira prova.
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        {provas.map((prova) => (
          <Card
            key={prova.id}
            className="overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all"
            onClick={() => setSelectedProva(prova)}
          >
            <div className="aspect-[3/4] relative bg-muted">
              <img
                src={prova.image_url || "/placeholder.svg"}
                alt={prova.titulo}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3">
              <h3 className="font-medium text-foreground text-sm truncate">
                {prova.titulo}
              </h3>
              {prova.materias && (
                <div className="flex items-center gap-1 mt-1.5 flex-wrap">
                  <Badge variant="secondary" className="text-xs">
                    {prova.materias.nome}
                  </Badge>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>

      <ProvaViewer 
        prova={selectedProva} 
        onClose={() => setSelectedProva(null)} 
      />
    </>
  )
}
