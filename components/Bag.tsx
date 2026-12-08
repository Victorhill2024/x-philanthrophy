"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

type Ctx = { ids: string[]; add: (id: string) => void; remove: (id: string) => void; clear: () => void; ready: boolean };
const BagCtx = createContext<Ctx>({ ids: [], add: () => {}, remove: () => {}, clear: () => {}, ready: false });
const KEY = "xstore-bag";

export function BagProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setIds(JSON.parse(raw));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(ids));
  }, [ids, ready]);
  const add = useCallback((id: string) => setIds((s) => (s.includes(id) ? s : [...s, id])), []);
  const remove = useCallback((id: string) => setIds((s) => s.filter((x) => x !== id)), []);
  const clear = useCallback(() => setIds([]), []);
  return <BagCtx.Provider value={{ ids, add, remove, clear, ready }}>{children}</BagCtx.Provider>;
}

export const useBag = () => useContext(BagCtx);
