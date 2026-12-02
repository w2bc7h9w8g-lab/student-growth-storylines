import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Info } from "lucide-react";
import { COMPETENCIES, DIMENSIONS, type JourneyRecord } from "@/lib/journey-data";

const PHASES = [
  { label: "Fev–Mar", from: "02", to: "03" }, { label: "Abr–Mai", from: "04", to: "05" },
  { label: "Jun–Ago", from: "06", to: "08" }, { label: "Set–Nov", from: "09", to: "11" },
];

export function IndicatorNotice() {
  return (
    <div className="flex gap-3 rounded-xl border border-info/30 bg-info/8 p-4 text-sm text-foreground">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-info" />
      <p>Os indicadores representam <strong>registros documentados</strong> — sua frequência e natureza ao longo do tempo. Não são nota, diagnóstico ou medida absoluta do aluno, e devem ser lidos junto ao olhar profissional do professor.</p>
    </div>
  );
}

export function CompetencyGrid({ records }: { records: JourneyRecord[] }) {
  return (
    <div className="space-y-6">
      {DIMENSIONS.map((d) => {
        const comps = COMPETENCIES.filter((c) => c.dimension === d.id);
        return (
          <section key={d.id} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="mb-4 flex items-center gap-2"><span className="h-3 w-3 rounded-full" style={{ background: d.color }} /><h3 className="font-semibold text-foreground">{d.name}</h3><span className="text-sm text-muted-foreground">· {d.description}</span></div>
            <div className="grid gap-5 lg:grid-cols-2">
              {comps.map((c) => {
                const rs = records.filter((r) => r.competency === c.id);
                const data = PHASES.map((p) => {
                  const ph = rs.filter((r) => { const m = r.date.slice(5, 7); return m >= p.from && m <= p.to; });
                  return { fase: p.label, Conquista: ph.filter((r) => r.status === "conquista").length, "Em desenvolvimento": ph.filter((r) => r.status === "desenvolvimento").length, "Novas oportunidades": ph.filter((r) => r.status === "oportunidades").length };
                });
                return (
                  <div key={c.id} className="rounded-xl bg-muted/40 p-4">
                    <div className="flex items-baseline justify-between"><p className="font-medium text-foreground">{c.name}</p><p className="text-xs text-muted-foreground">{rs.length} registro{rs.length === 1 ? "" : "s"}</p></div>
                    {rs.length === 0 ? <p className="mt-6 pb-6 text-center text-sm text-muted-foreground">Ainda sem registros nesta competência.</p> : (
                      <div className="mt-2 h-36">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart data={data} margin={{ left: -28, right: 4, top: 6 }}>
                            <CartesianGrid stroke="var(--border)" vertical={false} />
                            <XAxis dataKey="fase" tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} />
                            <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} />
                            <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)", fontSize: 12 }} />
                            <Bar dataKey="Conquista" stackId="a" fill="var(--success)" />
                            <Bar dataKey="Em desenvolvimento" stackId="a" fill="var(--info)" />
                            <Bar dataKey="Novas oportunidades" stackId="a" fill="var(--warm)" radius={[4, 4, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
      <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-success" />Conquista</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-info" />Em desenvolvimento</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-warm" />Precisa de novas oportunidades</span>
      </div>
    </div>
  );
}
