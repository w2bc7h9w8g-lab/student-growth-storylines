import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Paperclip, PenLine, Inbox } from "lucide-react";
import { useJourney } from "@/lib/journey-store";
import { DIMENSIONS, TEACHERS, competencyName, followUp, formatDate, studentById, type DimensionId } from "@/lib/journey-data";
import { Avatar, DimensionBadge, EmptyState, NativeSelect, Panel, StatusBadge } from "@/components/journey/bits";
import { CompetencyGrid, IndicatorNotice } from "@/components/journey/Competencies";
import { ReportView } from "@/components/journey/Report";
import { StudentObservations } from "@/components/journey/StudentObservations";
import { cn } from "@/lib/utils";

const TABS = [{ id: "visao", label: "Visão geral" }, { id: "timeline", label: "Linha do tempo" }, { id: "competencias", label: "Competências" }, { id: "observacoes", label: "Observações" }, { id: "relatorio", label: "Relatório anual" }];

export const Route = createFileRoute("/alunos/$id")({
  validateSearch: (s: Record<string, unknown>): { tab?: string } => (typeof s["tab"] === "string" ? { tab: s["tab"] } : {}),
  loader: ({ params }) => { const st = studentById(params.id); if (!st) throw notFound(); return { name: st.name }; },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.name ?? "Aluno"} — Journey` }, { name: "description", content: "Trajetória individual do aluno no Journey." }, { property: "og:title", content: `${loaderData?.name ?? "Aluno"} — Journey` }, { property: "og:description", content: "Trajetória individual do aluno no Journey." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  notFoundComponent: () => <EmptyState icon={<Inbox />} title="Aluno não encontrado" text="Este perfil não existe na demonstração." />,
  errorComponent: () => <EmptyState icon={<Inbox />} title="Erro ao carregar" text="Tente novamente." />,
  component: Profile,
});

function Profile() {
  const { id } = Route.useParams();
  const { tab = "visao" } = Route.useSearch();
  const { records, observations, addObservation } = useJourney();
  const st = studentById(id)!;
  const rs = records.filter((r) => r.studentId === id);
  const [dim, setDim] = useState("todas"); const [teacher, setTeacher] = useState("todos"); const [sem, setSem] = useState("ano");
  const tl = rs.filter((r) => (dim === "todas" || r.dimension === dim) && (teacher === "todos" || r.teacher === teacher) && (sem === "ano" || (sem === "s1" ? r.date < "2027-08-01" : r.date >= "2027-08-01")));
  const fu = followUp(rs);
  return (
    <div>
      <div className="mb-6 flex flex-col gap-5 rounded-3xl bg-gradient-hero p-6 text-primary-foreground shadow-elegant md:flex-row md:items-center md:p-8">
        <Avatar name={st.name} size="lg" />
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-3xl font-semibold">{st.name}</h1>
          <p className="text-primary-foreground/80">{st.grade} · Turma {st.className} · Ano letivo 2027 · Homeroom: {st.homeroom}</p>
          <p className="mt-1 text-sm text-primary-foreground/70">{rs.length} registros de fevereiro a novembro · {fu.label}</p>
        </div>
        <Link to="/novo-registro" search={{ aluno: id }} className="inline-flex items-center gap-2 self-start rounded-lg bg-primary-foreground px-4 py-2.5 text-sm font-semibold text-primary"><PenLine className="h-4 w-4" />Novo registro</Link>
      </div>
      <div className="mb-6 flex gap-1 overflow-x-auto rounded-xl border border-border bg-card p-1 print:hidden" role="tablist">
        {TABS.map((t) => <Link key={t.id} role="tab" to="/alunos/$id" params={{ id }} search={{ tab: t.id }} className={cn("whitespace-nowrap rounded-lg px-4 py-2 text-sm font-medium", tab === t.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted")}>{t.label}</Link>)}
      </div>
      {tab === "visao" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <Panel title="Registros por dimensão" subtitle="Frequência documentada, não nota" className="lg:col-span-2">
            <div className="space-y-3">{DIMENSIONS.map((d) => { const n = rs.filter((r) => r.dimension === d.id).length; return (
              <div key={d.id}><div className="flex justify-between text-sm"><span className="text-foreground">{d.name}</span><span className="text-muted-foreground">{n}</span></div>
                <div className="mt-1 h-2 rounded-full bg-muted"><div className="h-2 rounded-full" style={{ width: `${Math.min(100, n * 15)}%`, background: d.color }} /></div></div>); })}</div>
          </Panel>
          <Panel title="Destaques de evolução">
            <ul className="space-y-3 text-sm">{rs.filter((r) => r.status === "conquista").slice(0, 4).map((r) => <li key={r.id} className="rounded-lg bg-success/8 p-3"><p className="font-medium text-foreground">{competencyName(r.competency)}</p><p className="text-xs text-muted-foreground">{formatDate(r.date)} · {r.context}</p></li>)}</ul>
            <p className="mt-3 text-xs text-muted-foreground">Momentos documentados — não conclusões definitivas.</p>
          </Panel>
        </div>
      )}
      {tab === "timeline" && (
        <div>
          <div className="mb-6 grid gap-3 sm:grid-cols-3">
            <NativeSelect label="Dimensão" value={dim} onChange={(e) => setDim(e.target.value as DimensionId | "todas")}><option value="todas">Todas</option>{DIMENSIONS.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</NativeSelect>
            <NativeSelect label="Professor" value={teacher} onChange={(e) => setTeacher(e.target.value)}><option value="todos">Todos</option>{TEACHERS.map((t) => <option key={t}>{t}</option>)}</NativeSelect>
            <NativeSelect label="Período" value={sem} onChange={(e) => setSem(e.target.value)}><option value="ano">Ano completo</option><option value="s1">1º semestre</option><option value="s2">2º semestre</option></NativeSelect>
          </div>
          {tl.length === 0 ? <EmptyState icon={<Inbox />} title="Nenhum registro" text="Nenhuma observação para estes filtros." /> : (
            <ol className="relative space-y-5 border-l-2 border-border pl-6">
              {tl.map((r) => (
                <li key={r.id} className="relative">
                  <span className="absolute -left-[33px] top-5 h-4 w-4 rounded-full border-4 border-background" style={{ background: DIMENSIONS.find((d) => d.id === r.dimension)?.color }} />
                  <div className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground"><span className="font-semibold text-foreground">{formatDate(r.date, { day: "2-digit", month: "long" })}</span><DimensionBadge id={r.dimension} /><StatusBadge status={r.status} />{r.isNew && <span className="font-semibold text-accent-strong">NOVO</span>}</div>
                    <p className="mt-2 font-medium text-foreground">{r.context} · <span className="text-muted-foreground">{competencyName(r.competency)}</span></p>
                    <p className="mt-1 text-sm leading-relaxed text-foreground">{r.observation}</p>
                    {r.evidence && <p className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground"><Paperclip className="h-3 w-3" />{r.evidence} (ilustrativo)</p>}
                    {r.nextStep && <p className="mt-2 text-sm text-accent-strong">Próximo passo: {r.nextStep}</p>}
                    <p className="mt-2 text-xs text-muted-foreground">{r.teacher}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
      {tab === "competencias" && <div className="space-y-4"><IndicatorNotice /><CompetencyGrid records={rs} /></div>}
      {tab === "observacoes" && <StudentObservations studentId={id} observations={observations} addObservation={addObservation} />}
      {tab === "relatorio" && <ReportView studentId={id} records={records} />}
    </div>
  );
}
