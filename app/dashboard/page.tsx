import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardContent } from "@/components/dashboard-content"

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: cursos } = await supabase
    .from("cursos")
    .select("*")
    .order("nome", { ascending: true })

  const { data: materias } = await supabase
    .from("materias")
    .select("*, cursos(*)")
    .order("created_at", { ascending: false })

  const { data: provas } = await supabase
    .from("provas")
    .select("*, materias(*, cursos(*))")
    .order("created_at", { ascending: false })
    .limit(10)

  return (
    <DashboardContent 
      user={user}
      cursos={cursos || []}
      materias={materias || []}
      recentProvas={provas || []}
    />
  )
}
