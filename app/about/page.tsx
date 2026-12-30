import type { Metadata } from "next";
import { AboutView } from "@/components/Views";
export const metadata: Metadata = { title: "About — Webnova Aura Enterprises", description: "About Webnova Aura Enterprises — our services and working approach." };
export default function Page() { return <AboutView />; }
