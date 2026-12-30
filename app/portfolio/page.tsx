import type { Metadata } from "next";
import { PortfolioView } from "@/components/Views";
export const metadata: Metadata = { title: "Portfolio — Webnova Aura Enterprises", description: "Demo website concepts by Webnova Aura Enterprises — clearly labelled sample work." };
export default function Page() { return <PortfolioView />; }
