import { createFileRoute, Link } from "@tanstack/react-router";
import { useJourney } from "@/lib/journey-store";
import { CLASSES, DEMO_TODAY, DIMENSIONS, HOMEROOMS, STUDENTS, daysBetween, followUp } from "@/lib/journey-data";
import { PageHeader, Panel } from "@/components/journey/bits";
export const Route = createFileRoute("/coordenacao")({
  head: () => ({ meta: [{ title: "Coordenação — Journey" }, { name: "description", content: "Cobertura e consistência documental." }, { property: "og:title", content: "Coordenação — Journey" }, { property: "og:description", content: "Cobertura e consistência documental." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Coord,
});
function Coord() {
  const { records } = useJourney();
  const need = STUDENTS.map((s) => ({ s, fu: followUp(records.filter((r) => r.studentId === s.id)) })).filter((x) => x.fu.id !== "em-dia");
  return (<div><PageHeader eyebrow="Coordenação" title="Consistência documental" description="Apoio pedagógico às turmas — sem rankings de professores ou alunos. Turmas em ordem alfabética." />
    <div className="grid gap-6 lg:grid-cols-3"><Panel title="Cobertura por turma" className="lg:col-span-2"><div className="space-y-4">{CLASSES.map((c) => {
      const sts = STUDENTS.filter((s) => s.className === c); const rs = records.filter((r) => sts.some((s) => s.id === r.studentId));
      const recent = sts.filter((s) => records.some((r) => r.studentId === s.id && daysBetween(r.date, DEMO_TODAY) <= 30)).length;
      return (<div key={c} className="rounded-xl bg-muted/40 p-4"><div className="flex flex-wrap justify-between gap-2 text-sm"><span className="font-semibold text-foreground">Turma {c} · {HOMEROOMS[c]}</span><span className="text-muted-foreground">{rs.length} registros · {recent}/{sts.length} alunos com registro em 30 dias</span></div>
        <div className="mt-2 flex h-2.5 overflow-hidden rounded-full bg-muted">{DIMENSIONS.map((d) => <div key={d.id} title={d.name} style={{ width: `${rs.length ? (rs.filter((r) => r.dimension === d.id).length / rs.length) * 100 : 0}%`, background: d.color }} />)}</div></div>);
    })}</div><div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">{DIMENSIONS.map((d) => <span key={d.id} className="flex items-center gap-1"><span className="h-2 w-2 rounded-full" style={{ background: d.color }} />{d.name}</span>)}</div></Panel>
    <Panel title="Alunos que necessitam de mais observações"><ul className="space-y-2">{need.map(({ s, fu }) => <li key={s.id}><Link to="/alunos/$id" params={{ id: s.id }} className="block rounded-lg border border-border p-3 text-sm hover:border-accent"><span className="font-medium text-foreground">{s.name} · {s.className}</span><br /><span className="text-xs text-muted-foreground">{fu.label} · último registro há {fu.gap} dias</span></Link></li>)}</ul></Panel></div></div>);
}
