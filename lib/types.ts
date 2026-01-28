export interface Curso {
  id: string
  nome: string
  created_at: string
  user_id: string
}

export interface Materia {
  id: string
  nome: string
  ano: number
  periodo: number
  curso_id: string
  created_at: string
  user_id: string
  cursos?: Curso
}

export interface Prova {
  id: string
  titulo: string
  image_url: string
  materia_id: string
  created_at: string
  user_id: string
  materias?: Materia & { cursos?: Curso }
}
