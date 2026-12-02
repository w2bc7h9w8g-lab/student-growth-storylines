import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { SEED_RECORDS, type JourneyRecord } from "./journey-data";

// Demo-only persistence: added records live in localStorage. Swap for a backend later.
const KEY = "journey-demo-records-v1";

interface Store {
  records: JourneyRecord[];
  added: JourneyRecord[];
  addRecord: (r: Omit<JourneyRecord, "id" | "isNew">) => JourneyRecord;
  reset: () => void;
}
const Ctx = createContext<Store | null>(null);

export function JourneyProvider({ children }: { children: ReactNode }) {
  const [added, setAdded] = useState<JourneyRecord[]>([]);
  useEffect(() => {
    try { const raw = localStorage.getItem(KEY); if (raw) setAdded(JSON.parse(raw) as JourneyRecord[]); } catch { /* ignore */ }
  }, []);
  const persist = (next: JourneyRecord[]) => { setAdded(next); try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ } };
  const value = useMemo<Store>(() => ({
    added,
    records: [...added, ...SEED_RECORDS].sort((a, b) => b.date.localeCompare(a.date)),
    addRecord: (r) => { const rec: JourneyRecord = { ...r, id: `new-${Date.now()}`, isNew: true }; persist([rec, ...added]); return rec; },
    reset: () => persist([]),
  }), [added]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useJourney() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useJourney outside provider");
  return v;
}
