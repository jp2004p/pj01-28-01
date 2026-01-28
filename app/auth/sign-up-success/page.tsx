import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Mail, BookOpen } from "lucide-react"

export default function SignUpSuccessPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 bg-background">
      <div className="w-full max-w-sm text-center">
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mb-4">
            <BookOpen className="w-8 h-8 text-primary-foreground" />
          </div>
        </div>

        <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
          <Mail className="w-8 h-8 text-accent" />
        </div>

        <h1 className="text-2xl font-bold text-foreground mb-2">
          Verifique seu email
        </h1>
        <p className="text-muted-foreground text-sm mb-6">
          Enviamos um link de confirmação para o seu email. Clique no link para ativar sua conta.
        </p>

        <Button asChild variant="outline" className="w-full h-12 bg-transparent">
          <Link href="/auth/login">
            Voltar para login
          </Link>
        </Button>
      </div>
    </main>
  )
}
