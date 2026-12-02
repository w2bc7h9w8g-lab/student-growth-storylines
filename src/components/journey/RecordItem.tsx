import { Link } from "@tanstack/react-router";
import { competencyName, formatDate, studentById, type JourneyRecord } from "@/lib/journey-data";
import { Avatar, DimensionBadge } from "./bits";

export function FeedItem({ r }: { r: JourneyRecord }) {
  const st = studentById(r.studentId);
  if (!st) return null;
  return (
    <Link to="/alunos/$id" params={{ id: st.id }} search={{ tab: "timeline" }}
      className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-xl p-3 transition-colors hover:bg-muted/60">
      <Avatar name={st.name} size="sm" />
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="font-medium text-foreground">{st.name}</span>
          <span className="text-xs text-muted-foreground">{st.className}</span>
          {r.isNew && <span className="rounded-full bg-accent/20 px-2 py-0.5 text-[10px] font-semibold uppercase text-accent-strong">Novo</span>}
        </div>
        <p className="mt-0.5 line-clamp-2 text-sm text-muted-foreground">{r.observation}</p>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <DimensionBadge id={r.dimension} /><span>{competencyName(r.competency)}</span><span>·</span><span>{r.teacher}</span><span>·</span><span>{formatDate(r.date)}</span>
        </div>
      </div>
    </Link>
  );
}
