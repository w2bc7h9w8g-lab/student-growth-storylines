import { createFileRoute } from "@tanstack/react-router";
import { useJourney } from "@/lib/journey-store";
import { PageHeader } from "@/components/journey/bits";
import { ReportView } from "@/components/journey/Report";
export const Route = createFileRoute("/relatorio")({
  head: () => ({ meta: [{ title: "Relatório anual — Journey" }, { name: "description", content: "Prévia do relatório anual baseado em evidências." }, { property: "og:title", content: "Relatório anual — Journey" }, { property: "og:description", content: "Prévia do relatório anual baseado em evidências." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: () => { const { records } = useJourney(); return <div><div className="print:hidden"><PageHeader eyebrow="Relatório anual" title="Lucas Martins · 4A · 2027" description="Composto a partir dos registros documentados ao longo do ano." /></div><ReportView studentId="lucas-martins" records={records} /></div>; },
});
