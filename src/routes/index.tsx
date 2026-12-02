import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ArrowRight, BookMarked, CalendarClock, FileText, HeartHandshake, Inbox, Sparkles, Users } from "lucide-react";
import { useJourney } from "@/lib/journey-store";
import { CLASSES, DEMO_TODAY, DIMENSIONS, MONTHS, PERIODS, STUDENTS, competencyName, daysBetween, periodById, studentById, type DimensionId } from "@/lib/journey-data";
import { DemoNote, EmptyState, NativeSelect, Panel } from "@/components/journey/bits";
import { FeedItem } from "@/components/journey/RecordItem";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Visão geral — Journey" },
    { name: "description", content: "Painel pedagógico do Journey: registros, dimensões e atenção pedagógica." },
    { property: "og:title", content: "Visão geral — Journey" },
    { property: "og:description", content: "Painel pedagógico do Journey: registros, dimensões e atenção pedagógica." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Dashboard,
});

function Dashboard() {
  const { records, added } = useJourney();
  const [period, setPeriod] = useState("ano");
  const [cls, setCls] = useState("todas");
  const [dim, setDim] = useState<"todas" | DimensionId>("todas");

  const filtered = useMemo(() => {
    const p = periodById(period);
    return records.filter((r) => {
      const st = studentById(r.studentId);
      return r.date >= p.from && r.date <= p.to && (cls === "todas" || st?.className === cls) && (dim === "todas" || r.dimension === dim);
    });
  }, [records, period, cls, dim]);

  const monthly = MONTHS.map((m) => ({ mes: m.label, registros: filtered.filter((r) => r.date.slice(5, 7) === m.key).length }));
  const byDim = DIMENSIONS.map((d) => ({ name: d.name, value: filtered.filter((r) => r.dimension === d.id).length, color: d.color }));
  const total = byDim.reduce((a, b) => a + b.value, 0);

  const attention = useMemo(() => {
    const out: Array<{ id: string; title: string; text: string; studentId: string }> = [];
    STUDENTS.filter((s) => cls === "todas" || s.className === cls).forEach((s) => {
      const rs = records.filter((r) => r.studentId === s.id);
      const gap = rs[0] ? daysBetween(rs[0].date, DEMO_TODAY) : 999;
      if (gap > 45) out.push({ id: s.id + "g", studentId: s.id, title: `${s.name} · ${s.className}`, text: `Sem registros há ${gap} dias. Vale planejar novas oportunidades de observação.` });
      const opp = rs.filter((r) => r.status === "oportunidades").slice(0, 1)[0];
      if (opp && out.length < 6) out.push({ id: s.id + "o", studentId: s.id, title: `${s.name} · ${s.className}`, text: `${competencyName(opp.competency)} merece observação em novos contextos.` });
    });
    return out.slice(0, 5);
  }, [records, cls]);

  const kpis = [
    { label: "Alunos acompanhados", value: "248", note: "Rede demonstrativa · 2027", icon: Users },
    { label: "Registros no ano", value: (1386 + added.length).toLocaleString("pt-BR"), note: added.length ? `+${added.length} nesta sessão` : "Fevereiro a novembro", icon: BookMarked },
    { label: "Com registros recentes", value: "92%", note: "Últimos 30 dias", icon: CalendarClock },
    { label: "Para acompanhamento", value: "18", note: "Poucas observações recentes", icon: HeartHandshake },
  ];

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-hero p-7 text-primary-foreground shadow-elegant md:p-10">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-primary-foreground/10" />
        <div className="absolute -right-4 top-10 h-40 w-40 rounded-full border border-primary-foreground/10" />
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Quinta-feira, 20 de novembro de 2027</p>
        <h1 className="mt-3 font-display text-3xl font-semibold md:text-5xl">Bom dia, equipe pedagógica</h1>
        <p className="mt-3 max-w-2xl text-primary-foreground/80">Cada aluno tem uma trajetória única. O Journey transforma observações cotidianas em uma visão contínua, contextualizada e individual do desenvolvimento.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/alunos/$id" params={{ id: "lucas-martins" }} className="inline-flex items-center gap-2 rounded-lg bg-primary-foreground px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary-foreground/90">
            <Sparkles className="h-4 w-4" />Ver trajetória de Lucas Martins
          </Link>
          <Link to="/relatorio" className="inline-flex items-center gap-2 rounded-lg border border-primary-foreground/30 px-4 py-2.5 text-sm font-semibold hover:bg-primary-foreground/10">
            <FileText className="h-4 w-4" />Relatório anual
          </Link>
          <Link to="/novo-registro" className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-primary-foreground/90 hover:bg-primary-foreground/10">
            Novo registro <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex items-center justify-between"><p className="text-sm text-muted-foreground">{k.label}</p><k.icon className="h-4 w-4 text-accent-strong" /></div>
            <p className="mt-2 font-display text-4xl font-semibold text-foreground">{k.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{k.note}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 shadow-soft md:flex-row md:items-end">
        <NativeSelect label="Período" value={period} onChange={(e) => setPeriod(e.target.value)} className="md:w-56">
          {PERIODS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
        </NativeSelect>
        <NativeSelect label="Turma" value={cls} onChange={(e) => setCls(e.target.value)} className="md:w-40">
          <option value="todas">Todas as turmas</option>{CLASSES.map((c) => <option key={c} value={c}>{c}</option>)}
        </NativeSelect>
        <NativeSelect label="Dimensão" value={dim} onChange={(e) => setDim(e.target.value as "todas" | DimensionId)} className="md:w-48">
          <option value="todas">Todas as dimensões</option>{DIMENSIONS.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
        </NativeSelect>
        <p className="text-xs text-muted-foreground md:ml-auto md:pb-2">Gráficos e feed refletem a amostra demonstrativa: <span className="font-semibold text-foreground">{filtered.length} registros</span></p>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Panel title="Registros ao longo do ano" subtitle="Observações documentadas por mês" className="xl:col-span-2">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthly} margin={{ left: -20, right: 8, top: 8 }}>
                <defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--accent-strong)" stopOpacity={0.35} /><stop offset="100%" stopColor="var(--accent-strong)" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis dataKey="mes" tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
                <YAxis allowDecimals={false} tickLine={false} axisLine={false} tick={{ fill: "var(--muted-foreground)", fontSize: 12 }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
                <Area type="monotone" dataKey="registros" stroke="var(--accent-strong)" strokeWidth={2.5} fill="url(#ar)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Panel>
        <Panel title="Distribuição por dimensão" subtitle="Equilíbrio dos registros">
          {total === 0 ? <EmptyState icon={<Inbox />} title="Sem registros" text="Nenhum registro para os filtros selecionados." /> : (
            <div className="flex flex-col items-center">
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart><Pie data={byDim} dataKey="value" innerRadius={50} outerRadius={78} paddingAngle={2} stroke="none">{byDim.map((d) => <Cell key={d.name} fill={d.color} />)}</Pie><Tooltip /></PieChart>
                </ResponsiveContainer>
              </div>
              <ul className="mt-2 w-full space-y-2 text-sm">
                {byDim.map((d) => (
                  <li key={d.name} className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full" style={{ background: d.color }} /><span className="text-foreground">{d.name}</span><span className="ml-auto text-muted-foreground">{d.value} · {Math.round((d.value / total) * 100)}%</span></li>
                ))}
              </ul>
            </div>
          )}
        </Panel>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Panel title="Registros recentes" subtitle="Observações feitas pelos professores" className="xl:col-span-2" action={<Link to="/novo-registro" className="text-sm font-medium text-accent-strong hover:underline">+ Novo registro</Link>}>
          {filtered.length === 0 ? <EmptyState icon={<Inbox />} title="Nenhum registro encontrado" text="Ajuste o período, a turma ou a dimensão para ver observações." /> : (
            <div className="-mx-3 divide-y divide-border">{filtered.slice(0, 7).map((r) => <FeedItem key={r.id} r={r} />)}</div>
          )}
        </Panel>
        <Panel title="Atenção pedagógica" subtitle="Sinais de documentação — não são diagnósticos">
          {attention.length === 0 ? <EmptyState icon={<HeartHandshake />} title="Tudo em dia" text="Nenhum sinal de atenção para esta turma." /> : (
            <ul className="space-y-3">
              {attention.map((a) => (
                <li key={a.id}>
                  <Link to="/alunos/$id" params={{ id: a.studentId }} className="block rounded-xl border border-border bg-muted/40 p-3 transition-colors hover:border-accent">
                    <p className="text-sm font-medium text-foreground">{a.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{a.text}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-4"><DemoNote>Alertas neutros, gerados pela frequência de registros</DemoNote></p>
        </Panel>
      </div>
    </div>
  );
}
