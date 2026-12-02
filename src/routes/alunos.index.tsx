import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, UserX } from "lucide-react";
import { useJourney } from "@/lib/journey-store";
import { CLASSES, STUDENTS, followUp, formatDate } from "@/lib/journey-data";
import { Avatar, EmptyState, NativeSelect, PageHeader } from "@/components/journey/bits";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/alunos/")({
  head: () => ({ meta: [
    { title: "Alunos — Journey" }, { name: "description", content: "Lista de alunos acompanhados no Journey." },
    { property: "og:title", content: "Alunos — Journey" }, { property: "og:description", content: "Lista de alunos acompanhados no Journey." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Students,
});

export const FOLLOW_TONE = { "em-dia": "bg-success/12 text-success", revisar: "bg-info/12 text-info", atencao: "bg-warm/15 text-warm-foreground" } as const;

function Students() {
  const { records } = useJourney();
  const [q, setQ] = useState("");
  const [cls, setCls] = useState("todas");
  const [status, setStatus] = useState("todos");
  const rows = useMemo(() => STUDENTS.map((s) => {
    const rs = records.filter((r) => r.studentId === s.id);
    return { s, count: rs.length, last: rs[0]?.date, fu: followUp(rs) };
  }).filter(({ s, fu }) => s.name.toLowerCase().includes(q.toLowerCase().trim()) && (cls === "todas" || s.className === cls) && (status === "todos" || fu.id === status)), [records, q, cls, status]);

  return (
    <div>
      <PageHeader eyebrow="Alunos" title="Trajetórias acompanhadas" description="Cada perfil reúne as observações documentadas ao longo do ano letivo de 2027." />
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end">
        <label className="flex flex-1 flex-col gap-1 text-xs font-medium text-muted-foreground">Buscar
          <span className="relative"><Search className="absolute left-3 top-3 h-4 w-4" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nome do aluno" className="h-10 w-full rounded-lg border border-input bg-card pl-9 pr-3 text-sm text-foreground outline-hidden focus:ring-3 focus:ring-ring/40" /></span>
        </label>
        <NativeSelect label="Turma" value={cls} onChange={(e) => setCls(e.target.value)} className="md:w-40"><option value="todas">Todas</option>{CLASSES.map((c) => <option key={c}>{c}</option>)}</NativeSelect>
        <NativeSelect label="Acompanhamento" value={status} onChange={(e) => setStatus(e.target.value)} className="md:w-56">
          <option value="todos">Todos</option><option value="em-dia">Acompanhamento em dia</option><option value="revisar">Atualizar registros</option><option value="atencao">Mais observações</option>
        </NativeSelect>
      </div>
      {rows.length === 0 ? <EmptyState icon={<UserX />} title="Nenhum aluno encontrado" text="Tente outro nome ou remova os filtros." action={<button onClick={() => { setQ(""); setCls("todas"); setStatus("todos"); }} className="text-sm font-medium text-accent-strong">Limpar filtros</button>} /> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {rows.map(({ s, count, last, fu }) => (
            <Link key={s.id} to="/alunos/$id" params={{ id: s.id }} className={cn("group rounded-2xl border bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:border-accent", s.id === "lucas-martins" ? "border-accent/60" : "border-border")}>
              <div className="flex items-center gap-3">
                <Avatar name={s.name} />
                <div className="min-w-0"><p className="truncate font-semibold text-foreground">{s.name}</p><p className="text-xs text-muted-foreground">{s.grade} · Turma {s.className}</p></div>
              </div>
              <span className={cn("mt-4 inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium", FOLLOW_TONE[fu.id])}>{fu.label}</span>
              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-4 text-sm">
                <div><p className="text-xs text-muted-foreground">Registros</p><p className="font-semibold text-foreground">{count}</p></div>
                <div><p className="text-xs text-muted-foreground">Última atualização</p><p className="font-semibold text-foreground">{last ? formatDate(last) : "—"}</p></div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
