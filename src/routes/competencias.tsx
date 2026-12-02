import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useJourney } from "@/lib/journey-store";
import { STUDENTS } from "@/lib/journey-data";
import { NativeSelect, PageHeader } from "@/components/journey/bits";
import { CompetencyGrid, IndicatorNotice } from "@/components/journey/Competencies";
export const Route = createFileRoute("/competencias")({
  head: () => ({ meta: [{ title: "Competências — Journey" }, { name: "description", content: "Evolução por dimensão e competência." }, { property: "og:title", content: "Competências — Journey" }, { property: "og:description", content: "Evolução por dimensão e competência." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Comp,
});
function Comp() {
  const { records } = useJourney(); const [sid, setSid] = useState("lucas-martins");
  return (<div><PageHeader eyebrow="Competências" title="Dimensões e competências" description="Evolução temporal baseada na frequência e natureza dos registros." actions={<NativeSelect label="Aluno" value={sid} onChange={(e) => setSid(e.target.value)}><option value="todos">Todos os alunos</option>{STUDENTS.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</NativeSelect>} />
    <div className="space-y-4"><IndicatorNotice /><CompetencyGrid records={sid === "todos" ? records : records.filter((r) => r.studentId === sid)} /></div></div>);
}
