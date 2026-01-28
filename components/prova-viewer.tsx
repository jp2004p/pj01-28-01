"use client"

import type { Prova } from "@/lib/types"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, X } from "lucide-react"

interface ProvaViewerProps {
  prova: Prova | null
  onClose: () => void
}

export function ProvaViewer({ prova, onClose }: ProvaViewerProps) {
  if (!prova) return null

  return (
    <Dialog open={!!prova} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-lg max-h-[90vh] flex flex-col p-0">
        <DialogHeader className="p-4 border-b border-border shrink-0">
          <div className="flex items-start justify-between">
            <div>
              <DialogTitle className="text-left">{prova.titulo}</DialogTitle>
              {prova.materias && (
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  <Badge variant="secondary">{prova.materias.nome}</Badge>
                  {prova.materias.cursos && (
                    <Badge variant="outline">{prova.materias.cursos.nome}</Badge>
                  )}
                  <Badge variant="outline">
                    {prova.materias.ano} - {prova.materias.periodo}° Período
                  </Badge>
                </div>
              )}
            </div>
          </div>
        </DialogHeader>
        
        <div className="flex-1 overflow-auto p-4">
          <img
            src={prova.image_url || "/placeholder.svg"}
            alt={prova.titulo}
            className="w-full rounded-lg"
          />
        </div>

        <div className="p-4 border-t border-border shrink-0">
          <Button asChild className="w-full bg-transparent" variant="outline">
            <a href={prova.image_url} download target="_blank" rel="noreferrer">
              <Download className="w-4 h-4 mr-2" />
              Baixar imagem
            </a>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
