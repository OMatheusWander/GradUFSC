"use client";

import { Phase, DisciplineStatus } from "@/lib/curriculum-data";
import { DisciplineCard } from "./discipline-card";

interface PhaseColumnProps {
  phase: Phase;
  statuses: Record<string, DisciplineStatus>;
  onStatusChange: (code: string, status: DisciplineStatus) => void;
}

export function PhaseColumn({ phase, statuses, onStatusChange }: PhaseColumnProps) {
  const completedCount = phase.disciplines.filter(
    (d) => statuses[d.code] === "completed"
  ).length;
  const inProgressCount = phase.disciplines.filter(
    (d) => statuses[d.code] === "in_progress"
  ).length;

  // Check if all prerequisites are completed for a discipline
  const canChangeDiscipline = (prerequisites: string[]) => {
    if (prerequisites.length === 0) return true;
    return prerequisites.every((prereq) => statuses[prereq] === "completed");
  };

  // Check if discipline is blocked (has unmet prerequisites)
  const isDisciplineBlocked = (prerequisites: string[]) => {
    if (prerequisites.length === 0) return false;
    return !prerequisites.every((prereq) => statuses[prereq] === "completed");
  };

  return (
    <div className="flex-shrink-0 w-72">
      <div className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 pb-3 mb-3 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">Fase {phase.number}</h3>
          <div className="flex items-center gap-2 text-xs">
            {inProgressCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 font-medium">
                {inProgressCount} cursando
              </span>
            )}
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 font-medium">
              {completedCount}/{phase.disciplines.length}
            </span>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        {phase.disciplines.map((discipline) => (
          <DisciplineCard
            key={discipline.code}
            discipline={discipline}
            status={statuses[discipline.code] || "pending"}
            onStatusChange={onStatusChange}
            canChange={canChangeDiscipline(discipline.prerequisites)}
            isBlocked={isDisciplineBlocked(discipline.prerequisites)}
          />
        ))}
      </div>
    </div>
  );
}
