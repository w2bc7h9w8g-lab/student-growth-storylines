import { useMemo, useState } from "react";
import { MessageSquareText, Plus, Send } from "lucide-react";
import { toast } from "sonner";
import { TEACHERS, formatDate } from "@/lib/journey-data";
import type { StudentObservation } from "@/lib/journey-store";

interface Props {
  studentId: string;
  observations: StudentObservation[];
  addObservation: (o: Omit<StudentObservation, "id" | "createdAt">) => StudentObservation;
}

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const field = "w-full rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground outline-hidden focus:ring-3 focus:ring-ring/40";

export function StudentObservations({ studentId, observations, addObservation }: Props) {
  const [date, setDate] = useState(today);
  const [teacher, setTeacher] = useState(TEACHERS[0] ?? "");
  const [draft, setDraft] = useState("");
  const [showForm, setShowForm] = useState(true);
  const notes = useMemo(() => observations.filter((o) => o.studentId === studentId).sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)), [observations, studentId]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (draft.trim().length < 3) { toast.error("Escreva uma observação antes de salvar."); return; }
    addObservation({ studentId, date, teacher, text: draft.trim() });
    setDraft("");
    setDate(today());
    toast.success("Observação adicionada à trajetória do aluno.");
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-xl font-semibold text-foreground">Observações livres</h2>
          <p className="mt-1 text-sm text-muted-foreground">Registre avanços, acontecimentos e percepções do cotidiano, sem precisar escolher uma competência ou categoria.</p>
        </div>
        <button type="button" onClick={() => setShowForm((v) => !v)} className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
          <Plus className="h-4 w-4" />{showForm ? "Fechar formulário" : "Nova observação"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={submit} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">Data da observação
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} />
            </label>
            <label className="flex flex-col gap-1 text-xs font-medium text-muted-foreground">Professor(a)
              <select value={teacher} onChange={(e) => setTeacher(e.target.value)} className={field}>{TEACHERS.map((name) => <option key={name} value={name}>{name}</option>)}</select>
            </label>
          </div>
          <label className="mt-4 flex flex-col gap-1 text-xs font-medium text-muted-foreground">O que você observou?
            <textarea rows={4} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ex.: Hoje, durante a atividade em grupo, o aluno demonstrou mais autonomia ao organizar as etapas e ajudar os colegas..." className={field} />
            <span className="font-normal">Texto livre. Não é necessário preencher dimensões, competências ou status.</span>
          </label>
          <div className="mt-4 flex justify-end">
            <button type="submit" disabled={draft.trim().length < 3} className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50">
              <Send className="h-4 w-4" />Salvar observação
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        <div className="flex items-center justify-between"><h3 className="text-sm font-semibold text-foreground">Histórico de observações</h3><span className="text-xs text-muted-foreground">{notes.length} {notes.length === 1 ? "anotação" : "anotações"}</span></div>
        {notes.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-card/60 px-6 py-10 text-center">
            <MessageSquareText className="mx-auto h-8 w-8 text-muted-foreground/60" />
            <p className="mt-3 font-medium text-foreground">Ainda não há observações</p>
            <p className="mt-1 text-sm text-muted-foreground">As anotações feitas aqui formarão um histórico contínuo deste aluno.</p>
          </div>
        ) : notes.map((note) => (
          <article key={note.id} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <time className="text-sm font-semibold text-foreground">{formatDate(note.date, { day: "2-digit", month: "long", year: "numeric" })}</time>
              <span className="text-xs text-muted-foreground">{note.teacher}</span>
            </div>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-foreground">{note.text}</p>
          </article>
        ))}
      </div>
      <p className="rounded-lg bg-warm/10 px-3 py-2 text-xs text-warm-foreground">Demonstração: as observações ficam salvas neste navegador. Para compartilhamento entre professores e armazenamento institucional, será necessário conectar um banco de dados com autenticação e permissões.</p>
    </section>
  );
}
