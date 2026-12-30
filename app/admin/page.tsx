import type { Metadata } from "next";
import Admin from "@/components/Admin";
export const metadata: Metadata = { title: "Owner Dashboard — Webnova Aura Enterprises", robots: { index: false, follow: false } };
export default function Page() { return <Admin />; }
