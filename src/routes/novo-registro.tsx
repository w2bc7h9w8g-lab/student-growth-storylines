import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { useJourney } from "@/lib/journey-store";
import { COMPETENCIES, DEMO_TODAY, DIMENSIONS, STATUS, STUDENTS, TEACHERS, studentById, type DimensionId, type SkillStatus } from "@/lib/journey-data";
import { NativeSelect, PageHeader, Panel } from "@/components/journey/bits";
import { cn } from "@/lib/utils";
export const Route = createFileRoute("/novo-registro")({
  validateSearch: (s: Record<string, unknown>): { aluno?: string } => (typeof s["aluno"] === "string" ? { aluno: s["aluno"] } : {}),
  head: () => ({ meta: [{ title: "Novo registro — Journey" }, { name: "description", content: "Registre uma observação pedagógica." }, { property: "og:title", content: "Novo registro — Journey" }, { property: "og:description", content: "Registre uma observação pedagógica." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: NewRecord,
});
const field = "w-full rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground outline-hidden focus:ring-3 focus:ring-ring/40";
function NewRecord() {
  const { aluno } = Route.useSearch(); const { addRecord } = useJourney(); const navigate = useNavigate();
  const [f, setF] = useState({ studentId: aluno && studentById(aluno) ? aluno : "lucas-martins", date: DEMO_TODAY, dimension: "academica" as DimensionId, competency: "leitura", teacher: "Ms. Carolina Reis", context: "", observation: "", evidence: "", nextStep: "", status: "desenvolvimento" as SkillStatus });
  const set = (k: keyof typeof f, v: string) => setF((p) => ({ ...p, [k]: v }));
  const comps = COMPETENCIES.filter((c) => c.dimension === f.dimension);
  const valid = f.context.trim().length > 2 && f.observation.trim().length > 10;
  const submit = (e: React.FormEvent) => { e.preventDefault(); if (!valid) { toast.error("Preencha contexto e observação."); return; }
    const { evidence, nextStep, ...rest } = f;
    addRecord({ ...rest, ...(evidence.trim() ? { evidence } : {}), ...(nextStep.trim() ? { nextStep } : {}) });
    toast.success("Registro salvo", { description: `Adicionado à linha do tempo de ${studentById(f.studentId)?.name}.` });
    void navigate({ to: "/alunos/$id", params: { id: f.studentId }, search: { tab: "timeline" } }); };
  return (<div><PageHeader eyebrow="Novo registro" title="Registrar uma observação" description="Rápido e objetivo: o que você viu, em qual contexto e com quais evidências." />
    <form onSubmit={submit} className="grid gap-6 lg:grid-cols-3"><Panel className="space-y-4 lg:col-span-2">
      <div className="grid gap-4 sm:grid-cols-2">
        <NativeSelect label="Aluno" value={f.studentId} onChange={(e) => set("studentId", e.target.value)}>{STUDENTS.map((s) => <option key={s.id} value={s.id}>{s.name} · {s.className}</option>)}</NativeSelect>
        <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">Data<input type="date" value={f.date} min="2027-02-01" max="2027-12-15" onChange={(e) => set("date", e.target.value)} className={cn(field, "h-10")} /></label>
        <NativeSelect label="Dimensão" value={f.dimension} onChange={(e) => { const d = e.target.value as DimensionId; setF((p) => ({ ...p, dimension: d, competency: COMPETENCIES.find((c) => c.dimension === d)?.id ?? "" })); }}>{DIMENSIONS.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</NativeSelect>
        <NativeSelect label="Competência relacionada" value={f.competency} onChange={(e) => set("competency", e.target.value)}>{comps.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</NativeSelect>
        <NativeSelect label="Professor(a)" value={f.teacher} onChange={(e) => set("teacher", e.target.value)}>{TEACHERS.map((t) => <option key={t}>{t}</option>)}</NativeSelect>
        <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">Contexto / atividade<input value={f.context} onChange={(e) => set("context", e.target.value)} placeholder="Ex.: Roda de leitura" className={cn(field, "h-10")} /></label>
      </div>
      <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">Observação descritiva
        <textarea rows={5} value={f.observation} onChange={(e) => set("observation", e.target.value)} placeholder="Descreva o que você observou, em qual contexto e quais evidências sustentam essa percepção." className={field} />
        <span className="font-normal">Descreva o que você observou, em qual contexto e quais evidências sustentam essa percepção.</span></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">Evidência (opcional)<input value={f.evidence} onChange={(e) => set("evidence", e.target.value)} placeholder="Ex.: Foto do caderno (anexo ilustrativo)" className={cn(field, "h-10")} /></label>
        <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">Próximo passo (opcional)<input value={f.nextStep} onChange={(e) => set("nextStep", e.target.value)} className={cn(field, "h-10")} /></label>
      </div></Panel>
      <Panel title="Status da habilidade" subtitle="Sem notas numéricas ou diagnósticos">
        <div className="space-y-2">{(Object.keys(STATUS) as SkillStatus[]).map((k) => <button type="button" key={k} onClick={() => set("status", k)} className={cn("w-full rounded-lg border px-3 py-2.5 text-left text-sm", f.status === k ? "border-accent bg-accent/10 font-medium text-foreground" : "border-border text-muted-foreground")}>{STATUS[k].label}</button>)}</div>
        <button type="submit" className="mt-6 w-full rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50" disabled={!valid}>Salvar registro</button>
        <p className="mt-2 text-xs text-muted-foreground">Na demo, o registro fica salvo apenas neste navegador.</p>
      </Panel></form></div>);
}
