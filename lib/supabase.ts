import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Enquiry } from "./types";

/**
 * Optional Supabase storage for enquiries.
 * Only the anon (public) key is used in the browser. Row Level Security must be
 * enabled with: INSERT allowed for anon, SELECT/UPDATE/DELETE only for the
 * authenticated owner. See supabase/schema.sql and HANDOVER.md.
 * When env vars are absent the app uses the local fallback store instead.
 */
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(url && anonKey);

let client: SupabaseClient | null = null;
export function getSupabase(): SupabaseClient | null {
  if (!supabaseConfigured) return null;
  if (!client) client = createClient(url as string, anonKey as string);
  return client;
}

export async function insertEnquirySupabase(e: Enquiry): Promise<boolean> {
  const sb = getSupabase();
  if (!sb) return false;
  const { error } = await sb.from("enquiries").insert({
    id: e.id, name: e.name, email: e.email, phone: e.phone,
    service: e.service, budget: e.budget, message: e.message, status: e.status,
  });
  return !error;
}

export async function fetchEnquiriesSupabase(): Promise<Enquiry[] | null> {
  const sb = getSupabase();
  if (!sb) return null;
  const { data, error } = await sb.from("enquiries").select("*").order("created_at", { ascending: false });
  if (error || !data) return null;
  return data.map((r: Record<string, unknown>) => ({
    id: String(r.id), name: String(r.name ?? ""), email: String(r.email ?? ""),
    phone: String(r.phone ?? ""), service: String(r.service ?? ""), budget: String(r.budget ?? ""),
    message: String(r.message ?? ""), status: (r.status as Enquiry["status"]) ?? "new",
    createdAt: String(r.created_at ?? new Date().toISOString()), source: "supabase" as const,
  }));
}

export async function updateEnquiryStatusSupabase(id: string, status: Enquiry["status"]): Promise<void> {
  const sb = getSupabase();
  if (sb) await sb.from("enquiries").update({ status }).eq("id", id);
}

export async function deleteEnquirySupabase(id: string): Promise<void> {
  const sb = getSupabase();
  if (sb) await sb.from("enquiries").delete().eq("id", id);
}
