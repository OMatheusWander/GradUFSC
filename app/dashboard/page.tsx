import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { CurriculumFlowchart } from "@/components/curriculum-flowchart";
import { DashboardHeader } from "@/components/dashboard-header";
import { getUserDisciplines } from "@/app/dashboard/actions";
import type { DisciplineStatus } from "@/lib/curriculum-data";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  const { data: initialDisciplines } = await getUserDisciplines();

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader user={user} />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <CurriculumFlowchart
          initialDisciplines={
            (initialDisciplines as { discipline_code: string; status: DisciplineStatus }[]) ?? []
          }
        />
      </main>
    </div>
  );
}
