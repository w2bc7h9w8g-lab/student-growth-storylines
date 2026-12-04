import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { SEED_RECORDS, type JourneyRecord } from "./journey-data";

const KEY = "journey-demo-records-v1";
const OBSERVATIONS_KEY = "journey-free-observations-v1";

export interface StudentObservation {
  id: string;
  studentId: string;
  date: string;
  teacher: string;
  text: string;
  createdAt: string;
}

interface Store {
  records: JourneyRecord[];
  added: JourneyRecord[];
  observations: StudentObservation[];
  addRecord: (r: Omit<JourneyRecord, "id" | "isNew">) => JourneyRecord;
  addObservation: (o: Omit<StudentObservation, "id" | "createdAt">) => StudentObservation;
  reset: () => void;
}
const Ctx = createContext<Store | null>(null);

export function JourneyProvider({ children }: { children: ReactNode }) {
  const [added, setAdded] = useState<JourneyRecord[]>([]);
  const [observations, setObservations] = useState<StudentObservation[]>([]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setAdded(JSON.parse(raw) as JourneyRecord[]);
      const notes = localStorage.getItem(OBSERVATIONS_KEY);
      if (notes) setObservations(JSON.parse(notes) as StudentObservation[]);
    } catch { /* ignore invalid demo data */ }
  }, []);
  const persist = (next: JourneyRecord[]) => { setAdded(next); try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ } };
  const persistObservations = (next: StudentObservation[]) => { setObservations(next); try { localStorage.setItem(OBSERVATIONS_KEY, JSON.stringify(next)); } catch { /* ignore */ } };
  const value = useMemo<Store>(() => ({
    added,
    observations,
    records: [...added, ...SEED_RECORDS].sort((a, b) => b.date.localeCompare(a.date)),
    addRecord: (r) => { const rec: JourneyRecord = { ...r, id: `new-${Date.now()}`, isNew: true }; persist([rec, ...added]); return rec; },
    addObservation: (o) => {
      const note: StudentObservation = { ...o, id: `observation-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, createdAt: new Date().toISOString() };
      persistObservations([note, ...observations]);
      return note;
    },
    reset: () => { persist([]); persistObservations([]); },
  }), [added, observations]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useJourney() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useJourney outside provider");
  return v;
}
