"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { defaultContent } from "./defaults";
import type { Enquiry, SiteContent } from "./types";
import { deleteEnquirySupabase, fetchEnquiriesSupabase, insertEnquirySupabase, supabaseConfigured, updateEnquiryStatusSupabase } from "./supabase";

/**
 * Content + enquiry store.
 * Demo mode (default, zero setup): content edits and enquiries persist in the
 * browser's localStorage on the device where they were made, so the whole
 * flow works out of the box on free hosting. When Supabase env vars are set,
 * enquiries are ALSO written to Supabase and the dashboard reads them back,
 * giving shared storage across devices. See HANDOVER.md for the upgrade path.
 */
const CONTENT_KEY = "webnova-content-v1";
const ENQUIRY_KEY = "webnova-enquiries-v1";

interface Store {
  content: SiteContent;
  saveContent: (c: SiteContent) => void;
  resetContent: () => void;
  enquiries: Enquiry[];
  addEnquiry: (e: Omit<Enquiry, "id" | "status" | "createdAt" | "source">) => Promise<Enquiry>;
  setEnquiryStatus: (id: string, status: Enquiry["status"]) => void;
  deleteEnquiry: (id: string) => void;
  storageMode: "local" | "supabase+local";
  ready: boolean;
}

const Ctx = createContext<Store | null>(null);

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch { return fallback; }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setContent(load(CONTENT_KEY, defaultContent));
    try { setEnquiries(JSON.parse(localStorage.getItem(ENQUIRY_KEY) || "[]")); } catch { setEnquiries([]); }
    setReady(true);
    if (supabaseConfigured) {
      fetchEnquiriesSupabase().then((rows) => {
        if (rows) setEnquiries((prev) => {
          const ids = new Set(rows.map((r) => r.id));
          return [...rows, ...prev.filter((p) => !ids.has(p.id))].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        });
      });
    }
  }, []);

  const persistEnquiries = (list: Enquiry[]) => {
    setEnquiries(list);
    try { localStorage.setItem(ENQUIRY_KEY, JSON.stringify(list)); } catch { /* storage full/blocked */ }
  };

  const saveContent = useCallback((c: SiteContent) => {
    setContent(c);
    try { localStorage.setItem(CONTENT_KEY, JSON.stringify(c)); } catch { /* ignore */ }
  }, []);

  const resetContent = useCallback(() => {
    setContent(defaultContent);
    try { localStorage.removeItem(CONTENT_KEY); } catch { /* ignore */ }
  }, []);

  const addEnquiry: Store["addEnquiry"] = useCallback(async (input) => {
    const enquiry: Enquiry = {
      ...input,
      id: (crypto.randomUUID ? crypto.randomUUID() : `e-${Date.now()}`),
      status: "new", createdAt: new Date().toISOString(),
      source: supabaseConfigured ? "supabase" : "local",
    };
    if (supabaseConfigured) await insertEnquirySupabase(enquiry);
    setEnquiries((prev) => {
      const next = [enquiry, ...prev];
      try { localStorage.setItem(ENQUIRY_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
    return enquiry;
  }, []);

  const setEnquiryStatus = useCallback((id: string, status: Enquiry["status"]) => {
    setEnquiries((prev) => {
      const next = prev.map((e) => (e.id === id ? { ...e, status } : e));
      try { localStorage.setItem(ENQUIRY_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
    void updateEnquiryStatusSupabase(id, status);
  }, []);

  const deleteEnquiry = useCallback((id: string) => {
    setEnquiries((prev) => {
      const next = prev.filter((e) => e.id !== id);
      try { localStorage.setItem(ENQUIRY_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
    void deleteEnquirySupabase(id);
  }, []);

  const value = useMemo<Store>(() => ({
    content, saveContent, resetContent, enquiries, addEnquiry, setEnquiryStatus, deleteEnquiry,
    storageMode: supabaseConfigured ? "supabase+local" : "local", ready,
  }), [content, enquiries, ready, saveContent, resetContent, addEnquiry, setEnquiryStatus, deleteEnquiry]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
