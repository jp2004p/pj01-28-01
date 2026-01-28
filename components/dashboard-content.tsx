"use client"

import { useState } from "react"
import type { User } from "@supabase/supabase-js"
import type { Curso, Materia, Prova } from "@/lib/types"
import { Header } from "@/components/header"
import { CursosList } from "@/components/cursos-list"
import { MateriasList } from "@/components/materias-list"
import { ProvasList } from "@/components/provas-list"
import { AddCursoDialog } from "@/components/add-curso-dialog"
import { AddMateriaDialog } from "@/components/add-materia-dialog"
import { AddProvaDialog } from "@/components/add-prova-dialog"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus, BookOpen, GraduationCap, FileImage } from "lucide-react"

interface DashboardContentProps {
  user: User
  cursos: Curso[]
  materias: Materia[]
  recentProvas: Prova[]
}

export function DashboardContent({ user, cursos, materias, recentProvas }: DashboardContentProps) {
  const [activeTab, setActiveTab] = useState("cursos")
  const [showAddCurso, setShowAddCurso] = useState(false)
  const [showAddMateria, setShowAddMateria] = useState(false)
  const [showAddProva, setShowAddProva] = useState(false)
  const [selectedCurso, setSelectedCurso] = useState<Curso | null>(null)
  const [selectedMateria, setSelectedMateria] = useState<Materia | null>(null)

  const filteredMaterias = selectedCurso 
    ? materias.filter(m => m.curso_id === selectedCurso.id)
    : materias

  const filteredProvas = selectedMateria
    ? recentProvas.filter(p => p.materia_id === selectedMateria.id)
    : selectedCurso
    ? recentProvas.filter(p => p.materias?.curso_id === selectedCurso.id)
    : recentProvas

  return (
    <div className="min-h-screen bg-background">
      <Header user={user} />
      
      <main className="container max-w-lg mx-auto px-4 py-6 pb-24">
        {/* Breadcrumb */}
        {(selectedCurso || selectedMateria) && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 flex-wrap">
            <button 
              onClick={() => {
                setSelectedCurso(null)
                setSelectedMateria(null)
              }}
              className="hover:text-foreground"
            >
              Todos
            </button>
            {selectedCurso && (
              <>
                <span>/</span>
                <button 
                  onClick={() => setSelectedMateria(null)}
                  className="hover:text-foreground"
                >
                  {selectedCurso.nome}
                </button>
              </>
            )}
            {selectedMateria && (
              <>
                <span>/</span>
                <span className="text-foreground">{selectedMateria.nome}</span>
              </>
            )}
          </div>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="cursos" className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              <span className="hidden sm:inline">Cursos</span>
            </TabsTrigger>
            <TabsTrigger value="materias" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Matérias</span>
            </TabsTrigger>
            <TabsTrigger value="provas" className="flex items-center gap-2">
              <FileImage className="w-4 h-4" />
              <span className="hidden sm:inline">Provas</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="cursos">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">
                Meus Cursos ({cursos.length})
              </h2>
              <Button size="sm" onClick={() => setShowAddCurso(true)}>
                <Plus className="w-4 h-4 mr-1" />
                Adicionar
              </Button>
            </div>
            <CursosList 
              cursos={cursos} 
              onSelect={(curso) => {
                setSelectedCurso(curso)
                setActiveTab("materias")
              }}
            />
          </TabsContent>

          <TabsContent value="materias">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">
                {selectedCurso ? `Matérias de ${selectedCurso.nome}` : "Todas as Matérias"} ({filteredMaterias.length})
              </h2>
              <Button size="sm" onClick={() => setShowAddMateria(true)}>
                <Plus className="w-4 h-4 mr-1" />
                Adicionar
              </Button>
            </div>
            <MateriasList 
              materias={filteredMaterias}
              onSelect={(materia) => {
                setSelectedMateria(materia)
                setActiveTab("provas")
              }}
            />
          </TabsContent>

          <TabsContent value="provas">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">
                {selectedMateria 
                  ? `Provas de ${selectedMateria.nome}`
                  : selectedCurso 
                  ? `Provas de ${selectedCurso.nome}`
                  : "Todas as Provas"
                } ({filteredProvas.length})
              </h2>
              <Button size="sm" onClick={() => setShowAddProva(true)}>
                <Plus className="w-4 h-4 mr-1" />
                Adicionar
              </Button>
            </div>
            <ProvasList provas={filteredProvas} />
          </TabsContent>
        </Tabs>
      </main>

      <AddCursoDialog open={showAddCurso} onOpenChange={setShowAddCurso} />
      <AddMateriaDialog 
        open={showAddMateria} 
        onOpenChange={setShowAddMateria} 
        cursos={cursos}
        preselectedCursoId={selectedCurso?.id}
      />
      <AddProvaDialog 
        open={showAddProva} 
        onOpenChange={setShowAddProva}
        materias={materias}
        preselectedMateriaId={selectedMateria?.id}
      />
    </div>
  )
}
