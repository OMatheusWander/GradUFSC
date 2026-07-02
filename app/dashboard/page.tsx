import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { CurriculumFlowchart } from "@/components/curriculum-flowchart";
import { DashboardHeader } from "@/components/dashboard-header";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login");
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader user={user} />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <CurriculumFlowchart userId={user.id} />
      </main>
    </div>
  );
}
