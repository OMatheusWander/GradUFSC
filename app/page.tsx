import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GraduationCap, CheckCircle, TrendingUp, Users } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto max-w-7xl flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <GraduationCap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-semibold text-foreground">Fluxograma Academico</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Entrar</Link>
            </Button>
            <Button asChild>
              <Link href="/auth/sign-up">Criar Conta</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
              <GraduationCap className="h-4 w-4" />
              Ciencia de Dados - UFSC
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground text-balance">
              Acompanhe seu progresso no curso
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Visualize todas as disciplinas do seu curso em um fluxograma interativo. 
              Marque as que voce ja concluiu, as que esta cursando e planeje as proximas fases.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" asChild className="w-full sm:w-auto">
                <Link href="/auth/sign-up">
                  Comecar Agora
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="w-full sm:w-auto">
                <Link href="/auth/login">
                  Ja tenho conta
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 border-t border-border bg-muted/30">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground">Como funciona</h2>
            <p className="mt-3 text-muted-foreground">
              Simples, visual e eficiente
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-500/10">
                <CheckCircle className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Marque seu progresso</h3>
              <p className="text-sm text-muted-foreground">
                Atualize o status de cada disciplina: pendente, cursando ou concluida.
              </p>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Visualize pre-requisitos</h3>
              <p className="text-sm text-muted-foreground">
                Veja quais disciplinas sao necessarias para cada materia e planeje seu semestre.
              </p>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-amber-500/10">
                <Users className="h-6 w-6 text-amber-600" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Salve na nuvem</h3>
              <p className="text-sm text-muted-foreground">
                Seu progresso e salvo automaticamente e pode ser acessado de qualquer dispositivo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto max-w-7xl px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Pronto para organizar sua vida academica?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Crie sua conta gratuitamente e comece a acompanhar seu progresso no curso de Ciencia de Dados.
          </p>
          <Button size="lg" asChild>
            <Link href="/auth/sign-up">
              Criar Conta Gratuita
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto max-w-7xl px-4 text-center text-sm text-muted-foreground">
          <p>Fluxograma Academico - Desenvolvido para estudantes de Ciencia de Dados da UFSC</p>
        </div>
      </footer>
    </div>
  );
}
