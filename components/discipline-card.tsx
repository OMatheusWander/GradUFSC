"use client";

import { Discipline, DisciplineStatus, statusColors, statusLabels, blockedColors } from "@/lib/curriculum-data";
import { cn } from "@/lib/utils";
import { Clock, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

interface DisciplineCardProps {
  discipline: Discipline;
  status: DisciplineStatus;
  onStatusChange: (code: string, status: DisciplineStatus) => void;
  canChange: boolean;
  isBlocked: boolean;
}

export function DisciplineCard({ discipline, status, onStatusChange, canChange, isBlocked }: DisciplineCardProps) {
  // Use blocked colors if discipline has unmet prerequisites and is not completed
  const colors = isBlocked && status !== "completed" ? blockedColors : statusColors[status];

  return (
    <div
      className={cn(
        "relative rounded-lg border-2 p-3 transition-all duration-200 hover:shadow-md",
        colors.bg,
        colors.border
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-mono text-muted-foreground">{discipline.code}</p>
          <h4 className="font-medium text-sm leading-tight mt-0.5 text-foreground">
            {discipline.name}
          </h4>
          <div className="flex items-center gap-1 mt-1.5 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>{discipline.hours}h</span>
          </div>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild disabled={!canChange}>
            <Button
              variant="ghost"
              size="sm"
              className={cn(
                "h-auto py-1 px-2 text-xs font-medium",
                colors.text,
                !canChange && "opacity-50 cursor-not-allowed"
              )}
            >
              {statusLabels[status]}
              {canChange && <ChevronDown className="ml-1 h-3 w-3" />}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onStatusChange(discipline.code, "pending")}>
              <span className="h-2 w-2 rounded-full bg-muted-foreground mr-2" />
              Pendente
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onStatusChange(discipline.code, "in_progress")}>
              <span className="h-2 w-2 rounded-full bg-amber-500 mr-2" />
              Cursando
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onStatusChange(discipline.code, "completed")}>
              <span className="h-2 w-2 rounded-full bg-emerald-500 mr-2" />
              Concluida
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      {discipline.prerequisites.length > 0 && (
        <div className="mt-2 pt-2 border-t border-border/50">
          <p className={cn(
            "text-xs",
            isBlocked && status !== "completed" ? "text-red-600 font-medium" : "text-muted-foreground"
          )}>
            {isBlocked && status !== "completed" && "⚠ "}Pre-req: {discipline.prerequisites.join(", ")}
          </p>
        </div>
      )}
    </div>
  );
}
