-- Tabela de cursos
CREATE TABLE IF NOT EXISTS public.cursos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  nome TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de matérias (ligada ao curso)
CREATE TABLE IF NOT EXISTS public.materias (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  curso_id UUID NOT NULL REFERENCES public.cursos(id) ON DELETE CASCADE,
  nome TEXT NOT NULL,
  ano INTEGER NOT NULL,
  periodo TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de provas (imagens)
CREATE TABLE IF NOT EXISTS public.provas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  materia_id UUID NOT NULL REFERENCES public.materias(id) ON DELETE CASCADE,
  titulo TEXT NOT NULL,
  image_url TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Habilitar RLS
ALTER TABLE public.cursos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.materias ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.provas ENABLE ROW LEVEL SECURITY;

-- Políticas de segurança para CURSOS
CREATE POLICY "cursos_select_own" ON public.cursos FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "cursos_insert_own" ON public.cursos FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "cursos_update_own" ON public.cursos FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "cursos_delete_own" ON public.cursos FOR DELETE USING (auth.uid() = user_id);

-- Políticas de segurança para MATERIAS
CREATE POLICY "materias_select_own" ON public.materias FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "materias_insert_own" ON public.materias FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "materias_update_own" ON public.materias FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "materias_delete_own" ON public.materias FOR DELETE USING (auth.uid() = user_id);

-- Políticas de segurança para PROVAS
CREATE POLICY "provas_select_own" ON public.provas FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "provas_insert_own" ON public.provas FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "provas_update_own" ON public.provas FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "provas_delete_own" ON public.provas FOR DELETE USING (auth.uid() = user_id);
