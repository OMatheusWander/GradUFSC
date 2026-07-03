export interface Discipline {
  code: string;
  name: string;
  hours: number;
  prerequisites: string[];
  type: "obrigatoria" | "optativa";
}

export interface Phase {
  number: number;
  disciplines: Discipline[];
}

export const curriculum: Phase[] = [
  {
    number: 1,
    disciplines: [
      { code: "CIN8000", name: "Introdução a Engenharia e Ciência de Dados", hours: 36, prerequisites: [], type: "obrigatoria" },
      { code: "CIN8001", name: "Programação I", hours: 108, prerequisites: [], type: "obrigatoria" },
      { code: "CIN8002", name: "LES I (EXT 36h-a)", hours: 36, prerequisites: [], type: "obrigatoria" },
      { code: "EGC5300", name: "Matemática Discreta", hours: 72, prerequisites: [], type: "obrigatoria" },
      { code: "INE5111", name: "Estatística Aplicada I", hours: 72, prerequisites: [], type: "obrigatoria" },
      { code: "MTM3110", name: "Cálculo 1", hours: 72, prerequisites: [], type: "obrigatoria" },
      { code: "OPT01", name: "Disciplina Optativa", hours: 72, prerequisites: [], type: "optativa" },
    ],
  },
  {
    number: 2,
    disciplines: [
      { code: "CIN8003", name: "Bancos de Dados e Aplicações", hours: 72, prerequisites: [], type: "obrigatoria" },
      { code: "CIN8004", name: "Análise Exploratória de Dados", hours: 72, prerequisites: ["CIN8001", "INE5111"], type: "obrigatoria" },
      { code: "CIN8005", name: "LES II (EXT 72h-a)", hours: 72, prerequisites: ["CIN8002"], type: "obrigatoria" },
      { code: "EGC5301", name: "Programação II", hours: 108, prerequisites: ["CIN8001"], type: "obrigatoria" },
      { code: "EGC5302", name: "Álgebra Linear para Ciência de Dados", hours: 72, prerequisites: ["MTM3110"], type: "obrigatoria" },
      { code: "OPT02", name: "Disciplina Optativa", hours: 36, prerequisites: [], type: "optativa" },
      { code: "OPT03", name: "Disciplina Optativa", hours: 72, prerequisites: [], type: "optativa" },
    ],
  },
  {
    number: 3,
    disciplines: [
      { code: "CIN8006", name: "Aprendizado de Máquina I", hours: 72, prerequisites: ["CIN8004", "EGC5302"], type: "obrigatoria" },
      { code: "CIN8007", name: "Arquitetura de Sistemas Distribuídos", hours: 72, prerequisites: ["CIN8003"], type: "obrigatoria" },
      { code: "CIN8008", name: "LGPD e Marco Civil da Internet", hours: 72, prerequisites: [], type: "obrigatoria" },
      { code: "CIN8009", name: "LES III (EXT 72h-a)", hours: 72, prerequisites: ["CIN8002"], type: "obrigatoria" },
      { code: "EGC5303", name: "Inteligência Artificial Aplicada", hours: 72, prerequisites: ["EGC5301"], type: "obrigatoria" },
      { code: "EGC5304", name: "Banco de Dados e Aplicações II", hours: 72, prerequisites: ["CIN8003"], type: "obrigatoria" },
      { code: "OPT04", name: "Disciplina Optativa", hours: 72, prerequisites: [], type: "optativa" },
    ],
  },
  {
    number: 4,
    disciplines: [
      { code: "CIN8010", name: "Engenharia de Dados", hours: 72, prerequisites: ["CIN8007"], type: "obrigatoria" },
      { code: "CIN8011", name: "Mineração Textual", hours: 72, prerequisites: ["CIN8006", "EGC5301"], type: "obrigatoria" },
      { code: "CIN8012", name: "LES IV (EXT 72h-a)", hours: 72, prerequisites: ["CIN8002"], type: "obrigatoria" },
      { code: "EGC5305", name: "Visualização de Dados", hours: 72, prerequisites: ["EGC5301"], type: "obrigatoria" },
      { code: "EGC5306", name: "Desenvolvimento Full-Stack", hours: 72, prerequisites: ["CIN8003", "EGC5301"], type: "obrigatoria" },
      { code: "OPT05", name: "Disciplina Optativa", hours: 72, prerequisites: [], type: "optativa" },
      { code: "OPT06", name: "Disciplina Optativa", hours: 72, prerequisites: [], type: "optativa" },
    ],
  },
  {
    number: 5,
    disciplines: [
      { code: "CIN8013", name: "Dados, Inovação e Ordenamento Jurídico Nacional", hours: 72, prerequisites: [], type: "obrigatoria" },
      { code: "CIN8014", name: "Segurança de Dados", hours: 72, prerequisites: [], type: "obrigatoria" },
      { code: "CIN8015", name: "Estágio Obrigatório Supervisionado", hours: 108, prerequisites: [], type: "obrigatoria" },
      { code: "CIN8016", name: "Trabalho de Conclusão de Curso (TCC)", hours: 72, prerequisites: ["CIN8015"], type: "obrigatoria" },
      { code: "EGC5307", name: "Aprendizado de Máquinas II", hours: 72, prerequisites: ["CIN8006"], type: "obrigatoria" },
      { code: "OPT07", name: "Disciplina Optativa", hours: 72, prerequisites: [], type: "optativa" },
      { code: "OPT08", name: "Disciplina Optativa", hours: 72, prerequisites: [], type: "optativa" },
    ],
  },
];

export type DisciplineStatus = "pending" | "in_progress" | "completed";

export const statusColors: Record<DisciplineStatus, { bg: string; border: string; text: string }> = {
  pending: { bg: "bg-muted", border: "border-border", text: "text-muted-foreground" },
  in_progress: { bg: "bg-amber-500/10", border: "border-amber-500", text: "text-amber-600" },
  completed: { bg: "bg-emerald-500/10", border: "border-emerald-500", text: "text-emerald-600" },
};

export const blockedColors = { 
  bg: "bg-red-500/10", 
  border: "border-red-500", 
  text: "text-red-600" 
};

export const statusLabels: Record<DisciplineStatus, string> = {
  pending: "Pendente",
  in_progress: "Cursando",
  completed: "Concluida",
};
