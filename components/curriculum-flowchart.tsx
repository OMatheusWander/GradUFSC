"use client";

import { useState, useCallback } from "react";
import { curriculum, DisciplineStatus } from "@/lib/curriculum-data";
import { PhaseColumn } from "./phase-column";
import { updateDisciplineStatus } from "@/app/dashboard/actions";

interface UserDiscipline {
  discipline_code: string;
  status: DisciplineStatus;
}

export function CurriculumFlowchart({
  initialDisciplines,
}: {
  initialDisciplines: UserDiscipline[];
}) {
  const [userDisciplines, setUserDisciplines] = useState<UserDiscipline[]>(initialDisciplines);

  const statuses: Record<string, DisciplineStatus> = {};
  userDisciplines.forEach((ud) => {
    statuses[ud.discipline_code] = ud.status;
  });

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

      setUserDisciplines((current) => {
        const existing = current.find((ud) => ud.discipline_code === code);
        if (existing) {
          return current.map((ud) =>
            ud.discipline_code === code ? { ...ud, status } : ud
          );
        }
        return [...current, { discipline_code: code, status }];
      });

      const result = await updateDisciplineStatus(code, status);
      if (result?.error) {
        console.error("[v0] Error updating discipline status:", result.error);
        setUserDisciplines(previousData);
      }
    },
    [userDisciplines]
  );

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
