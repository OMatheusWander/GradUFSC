"use server";

import { createClient } from "@/lib/supabase/server";

export async function getUserDisciplines() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Nao autenticado", data: [] };
  }

  const { data, error } = await supabase
    .from("user_disciplines")
    .select("discipline_code, status")
    .eq("user_id", user.id);

  if (error) {
    return { error: error.message, data: [] };
  }

  return { data: data ?? [] };
}

export async function updateDisciplineStatus(code: string, status: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Nao autenticado" };
  }

  const { error } = await supabase.from("user_disciplines").upsert(
    {
      user_id: user.id,
      discipline_code: code,
      status,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,discipline_code" }
  );

  if (error) {
    return { error: error.message };
  }

  return { success: true };
}
