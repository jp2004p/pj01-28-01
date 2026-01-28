import Link from "next/link"
import { Button } from "@/components/ui/button"
import { AlertCircle, BookOpen } from "lucide-react"

export default function AuthErrorPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 bg-background">
      <div className="w-full max-w-sm text-center">
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mb-4">
            <BookOpen className="w-8 h-8 text-primary-foreground" />
          </div>
        </div>

        <div className="w-16 h-16 rounded-full bg-destructive/20 flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="w-8 h-8 text-destructive" />
        </div>

        <h1 className="text-2xl font-bold text-foreground mb-2">
          Erro de autenticação
        </h1>
        <p className="text-muted-foreground text-sm mb-6">
          Ocorreu um erro durante a autenticação. Por favor, tente novamente.
        </p>

        <Button asChild className="w-full h-12">
          <Link href="/auth/login">
            Voltar para login
          </Link>
        </Button>
      </div>
    </main>
  )
}
