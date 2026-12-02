import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { BookOpenCheck, FileText, Info, LayoutDashboard, Menu, PenLine, RotateCcw, ShieldAlert, Sparkles, Users, X, Network } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useJourney } from "@/lib/journey-store";

const NAV = [
  { to: "/", label: "Visão geral", icon: LayoutDashboard },
  { to: "/alunos", label: "Alunos", icon: Users },
  { to: "/novo-registro", label: "Novo registro", icon: PenLine },
  { to: "/competencias", label: "Competências", icon: Network },
  { to: "/relatorio", label: "Relatório anual", icon: FileText },
  { to: "/coordenacao", label: "Coordenação", icon: BookOpenCheck },
  { to: "/sobre", label: "Como funciona", icon: Info },
] as const;

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-11 w-10 shrink-0 place-items-center rounded-t-xl rounded-b-2xl border border-sidebar-primary/60 bg-sidebar-accent shadow-elegant">
        <span className="font-display text-[11px] font-bold tracking-tight text-sidebar-primary">EAP</span>
      </div>
      <div className="min-w-0 leading-tight">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-sidebar-foreground/75">Escola Americana</p>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sidebar-foreground">de Petrópolis</p>
        <p className="mt-1 text-[10px] font-medium tracking-[0.18em] text-sidebar-primary">JOURNEY · STUDENT DEVELOPMENT</p>
      </div>
    </div>
  );
}

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const { added, reset } = useJourney();
  return (
    <div className="flex h-full flex-col">
      <nav className="mt-8 flex flex-col gap-1">
        {NAV.map((n) => {
          const active = n.to === "/" ? path === "/" : path.startsWith(n.to);
          return (
            <Link key={n.to} to={n.to} onClick={onNavigate}
              className={cn("flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                active ? "bg-sidebar-accent font-medium text-sidebar-foreground" : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground")}>
              <n.icon className={cn("h-4 w-4", active && "text-accent")} />{n.label}
            </Link>
          );
        })}
      </nav>
      <Link to="/alunos/$id" params={{ id: "lucas-martins" }} onClick={onNavigate}
        className="mt-6 rounded-xl border border-sidebar-border bg-sidebar-accent/50 p-4 text-sm transition-colors hover:bg-sidebar-accent">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent"><Sparkles className="h-3.5 w-3.5" />Perfil em destaque</p>
        <p className="mt-1 font-medium text-sidebar-foreground">Lucas Martins · 4A</p>
        <p className="text-xs text-sidebar-foreground/60">Trajetória 2027 e relatório anual</p>
      </Link>
      <div className="mt-auto space-y-3 pt-6">
        {added.length > 0 && (
          <button onClick={() => { reset(); toast.success("Dados demonstrativos restaurados"); }}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-sidebar-foreground/60 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground">
            <RotateCcw className="h-3.5 w-3.5" />Restaurar dados demo ({added.length} novo{added.length > 1 ? "s" : ""})
          </button>
        )}
        <div className="rounded-lg border border-sidebar-border px-3 py-2 text-[11px] text-sidebar-foreground/60">
          <span className="font-semibold tracking-wider text-accent">DEMO • DADOS FICTÍCIOS</span><br />Escola Americana de Petrópolis · 2027
        </div>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-68 flex-col bg-sidebar p-5 lg:flex print:hidden"><Brand /><NavList /></aside>
      <header className="sticky top-0 z-30 flex items-center justify-between bg-sidebar px-4 py-3 lg:hidden print:hidden">
        <Brand />
        <button aria-label="Abrir menu" onClick={() => setOpen(true)} className="rounded-lg p-2 text-sidebar-foreground hover:bg-sidebar-accent"><Menu className="h-5 w-5" /></button>
      </header>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden print:hidden">
          <div className="absolute inset-0 bg-foreground/40" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-72 flex-col bg-sidebar p-5">
            <div className="flex items-start justify-between"><Brand /><button aria-label="Fechar menu" onClick={() => setOpen(false)} className="p-1 text-sidebar-foreground"><X className="h-5 w-5" /></button></div>
            <NavList onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
      <div className="lg:pl-68">
        <div className="flex items-center justify-center gap-2 border-b border-warm/30 bg-warm/10 px-4 py-2 text-center text-xs font-medium text-warm-foreground print:hidden">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0" />Ambiente demonstrativo — não inserir dados reais de alunos
        </div>
        <main className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-10">{children}</main>
      </div>
    </div>
  );
}
