import type { Metadata } from "next";
import { ServicesView } from "@/components/Views";
export const metadata: Metadata = { title: "Services — Webnova Aura Enterprises", description: "Business websites, landing pages, e-commerce setup, redesign and maintenance services." };
export default function Page() { return <ServicesView />; }
