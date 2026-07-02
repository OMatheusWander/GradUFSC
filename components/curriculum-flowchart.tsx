"use client";

import { useState, useEffect, useCallback } from "react";
import { curriculum, DisciplineStatus } from "@/lib/curriculum-data";
import { PhaseColumn } from "./phase-column";
import { createClient } from "@/lib/supabase/client";
import { Loader2 } from "lucide-react";
import useSWR from "swr";

interface UserDiscipline {
  discipline_code: string;
  status: DisciplineStatus;
}

export function CurriculumFlowchart({ userId }: { userId: string }) {
  const supabase = createClient();
  
  const fetcher = async () => {
    const { data, error } = await supabase
      .from("user_disciplines")
      .select("discipline_code, status")
      .eq("user_id", userId);
    
    if (error) throw error;
    return data as UserDiscipline[];
  };

  const { data: userDisciplines, error, isLoading, mutate } = useSWR(
    `user-disciplines-${userId}`,
    fetcher
  );

  const statuses: Record<string, DisciplineStatus> = {};
  if (userDisciplines) {
    userDisciplines.forEach((ud) => {
      statuses[ud.discipline_code] = ud.status;
    });
  }

  // Set default status for disciplines not in database
  curriculum.forEach((phase) => {
    phase.disciplines.forEach((d) => {
      if (!statuses[d.code]) {
        statuses[d.code] = "pending";
      }
    });
  });

  const handleStatusChange = useCallback(
    async (code: string, status: DisciplineStatus) => {
      // Optimistic update
      const previousData = userDisciplines;
      
      mutate(
        (current) => {
          if (!current) return current;
          const existing = current.find((ud) => ud.discipline_code === code);
          if (existing) {
            return current.map((ud) =>
              ud.discipline_code === code ? { ...ud, status } : ud
            );
          }
          return [...current, { discipline_code: code, status }];
        },
        false
      );

      try {
        const { error } = await supabase
          .from("user_disciplines")
          .upsert(
            {
              user_id: userId,
              discipline_code: code,
              status,
              updated_at: new Date().toISOString(),
            },
            { onConflict: "user_id,discipline_code" }
          );

        if (error) throw error;
        mutate();
      } catch (err) {
        console.error("Error updating discipline status:", err);
        mutate(previousData, false);
      }
    },
    [mutate, supabase, userId, userDisciplines]
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64 text-destructive">
        Erro ao carregar disciplinas. Por favor, recarregue a pagina.
      </div>
    );
  }

  // Calculate overall progress
  const totalDisciplines = curriculum.reduce((acc, phase) => acc + phase.disciplines.length, 0);
  const completedDisciplines = Object.values(statuses).filter((s) => s === "completed").length;
  const inProgressDisciplines = Object.values(statuses).filter((s) => s === "in_progress").length;
  const progress = Math.round((completedDisciplines / totalDisciplines) * 100);

  return (
    <div className="space-y-6">
      {/* Progress Overview */}
      <div className="bg-card rounded-xl border border-border p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-foreground">Progresso do Curso</h2>
            <p className="text-muted-foreground text-sm mt-1">
              Ciencia de Dados - UFSC
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-emerald-600">{completedDisciplines}</p>
              <p className="text-xs text-muted-foreground">Concluidas</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-amber-600">{inProgressDisciplines}</p>
              <p className="text-xs text-muted-foreground">Cursando</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-muted-foreground">
                {totalDisciplines - completedDisciplines - inProgressDisciplines}
              </p>
              <p className="text-xs text-muted-foreground">Pendentes</p>
            </div>
          </div>
        </div>
        <div className="mt-4">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-muted-foreground">Progresso geral</span>
            <span className="font-medium text-foreground">{progress}%</span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Flowchart Legend */}
      <div className="flex flex-wrap items-center gap-4 text-sm">
        <span className="text-muted-foreground">Legenda:</span>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-muted border-2 border-border" />
          <span className="text-muted-foreground">Pendente</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-amber-500/20 border-2 border-amber-500" />
          <span className="text-muted-foreground">Cursando</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-emerald-500/20 border-2 border-emerald-500" />
          <span className="text-muted-foreground">Concluida</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-500/20 border-2 border-red-500" />
          <span className="text-muted-foreground">Bloqueada</span>
        </div>
      </div>

      {/* Phases Grid */}
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-6 min-w-max">
          {curriculum.map((phase) => (
            <PhaseColumn
              key={phase.number}
              phase={phase}
              statuses={statuses}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
