import { useState } from "react";
import { FileText, Printer, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { competencyName, formatDate, studentById, type DimensionId, type JourneyRecord } from "@/lib/journey-data";

const SECTIONS: Array<{ title: string; dims: DimensionId[]; intro: string }> = [
  { title: "Desenvolvimento acadêmico", dims: ["academica"], intro: "Ao longo do ano, os registros mostram um percurso consistente na leitura e na resolução de problemas, com avanço visível no registro do raciocínio." },
  { title: "Desenvolvimento linguístico", dims: ["linguistica"], intro: "A expressão em inglês ganhou segurança: das frases curtas de fevereiro a apresentações mais longas e espontâneas no fim do ano. Na escrita, ampliou o repertório de conectivos." },
  { title: "Competências sociais e emocionais", dims: ["social", "emocional"], intro: "Os registros indicam crescente disposição para dividir tarefas e apoiar colegas, além do uso de estratégias de calma em momentos desafiadores." },
  { title: "Criatividade e pensamento crítico", dims: ["criativa"], intro: "Demonstrou curiosidade ao testar alternativas e revisar hipóteses, valorizando o processo e não apenas o resultado." },
];

export function ReportView({ studentId, records }: { studentId: string; records: JourneyRecord[] }) {
  const [state, setState] = useState<"idle" | "loading" | "ready">("idle");
  const st = studentById(studentId);
  const rs = records.filter((r) => r.studentId === studentId).sort((a, b) => a.date.localeCompare(b.date));
  if (!st) return null;
  const first = st.name.split(" ")[0];
  const gen = () => { setState("loading"); setTimeout(() => { setState("ready"); toast.success("Prévia do relatório gerada"); }, 900); };
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 print:hidden">
        <button onClick={gen} className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
          {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}Gerar prévia do relatório</button>
        <button disabled={state !== "ready"} onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground disabled:opacity-50"><Printer className="h-4 w-4" />Imprimir / exportar PDF</button>
      </div>
      {state !== "ready" ? (
        <div className="rounded-2xl border border-dashed border-border bg-muted/40 p-10 text-center text-sm text-muted-foreground">
          {state === "loading" ? "Organizando os registros por dimensão…" : `Clique em "Gerar prévia do relatório" para compor o relatório a partir dos ${rs.length} registros de ${first}.`}
        </div>
      ) : (
        <article className="print-page mx-auto max-w-3xl rounded-2xl border border-border bg-card p-8 shadow-soft md:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-strong">Journey · Relatório anual 2027</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-foreground">{st.name}</h2>
          <p className="text-sm text-muted-foreground">{st.grade} · Turma {st.className} · Homeroom: {st.homeroom} · {rs.length} registros</p>
          <h3 className="mt-8 font-display text-xl font-semibold text-foreground">Síntese da trajetória</h3>
          <p className="mt-2 leading-relaxed text-foreground">Em 2027, {first} percorreu uma trajetória marcada por avanços graduais e consistentes. Os registros de fevereiro mostram um aluno em adaptação à rotina; ao longo do ano, documentaram-se mais autonomia, colaboração e segurança na comunicação, inclusive em inglês. As observações abaixo refletem momentos específicos e devem ser lidas como parte de um processo contínuo.</p>
          {SECTIONS.map((s) => {
            const items = rs.filter((r) => s.dims.includes(r.dimension));
            return (
              <section key={s.title} className="mt-6">
                <h3 className="font-display text-xl font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-foreground">{s.intro}</p>
                <ul className="mt-2 space-y-1 text-sm text-muted-foreground">{items.slice(-3).map((r) => <li key={r.id}>• {formatDate(r.date)} — {competencyName(r.competency)}: {r.observation}</li>)}</ul>
              </section>
            );
          })}
          <h3 className="mt-6 font-display text-xl font-semibold text-foreground">Conquistas e evidências</h3>
          <ul className="mt-2 space-y-1 text-sm text-foreground">{rs.filter((r) => r.status === "conquista" && r.evidence).map((r) => <li key={r.id}>• {r.context} — <span className="text-muted-foreground">{r.evidence}</span></li>)}</ul>
          <h3 className="mt-6 font-display text-xl font-semibold text-foreground">Habilidades que merecem continuidade</h3>
          <ul className="mt-2 space-y-1 text-sm text-foreground">{rs.filter((r) => r.nextStep).slice(-4).map((r) => <li key={r.id}>• {competencyName(r.competency)}: {r.nextStep}</li>)}</ul>
          <h3 className="mt-6 font-display text-xl font-semibold text-foreground">Recomendações pedagógicas para o próximo ciclo</h3>
          <p className="mt-2 leading-relaxed text-foreground">Sugere-se manter organizadores visuais para problemas longos, ampliar leituras em inglês de maior extensão, propor papéis rotativos em projetos e antecipar atividades cronometradas, preservando as estratégias de autorregulação já construídas.</p>
          <p className="mt-8 rounded-lg border border-warm/40 bg-warm/10 p-4 text-xs text-warm-foreground">Relatório demonstrativo elaborado a partir dos registros fictícios desta apresentação. A versão institucional deverá passar por revisão e validação pedagógica antes de ser compartilhada com a família.</p>
        </article>
      )}
    </div>
  );
}
