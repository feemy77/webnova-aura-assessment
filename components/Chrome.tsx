"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";

const NAV = [
  { href: "/", label: "Home" }, { href: "/about", label: "About" },
  { href: "/services", label: "Services" }, { href: "/portfolio", label: "Portfolio" },
  { href: "/process", label: "Process & FAQ" }, { href: "/contact", label: "Contact" },
];

export function Header() {
  const { content } = useStore();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.documentElement.style.setProperty("--brand", content.primaryColor);
    document.documentElement.style.setProperty("--accent", content.accentColor);
    if (content.seoTitle) document.title = content.seoTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta && content.seoDescription) meta.setAttribute("content", content.seoDescription);
  }, [content]);
  if (pathname?.startsWith("/admin")) return null;
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3" aria-label={`${content.siteName} home`}>
          <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-xl font-bold text-white" style={{ background: `linear-gradient(135deg, ${content.primaryColor}, ${content.accentColor})` }}>{content.logoText}</span>
          <span className="leading-tight">
            <span className="block font-bold text-slate-900">{content.siteName}</span>
            <span className="hidden text-xs text-slate-500 sm:block">{content.tagline}</span>
          </span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname === n.href ? "page" : undefined}
              className={`rounded-full px-3 py-2 text-sm font-medium ${pathname === n.href ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"}`}>{n.label}</Link>
          ))}
          <Link href="/contact" className="btn-primary ml-2 !px-4 !py-2 text-sm">Get a quote</Link>
        </nav>
        <button className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium md:hidden" aria-expanded={open} aria-label="Toggle navigation menu" onClick={() => setOpen(!open)}>Menu</button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-slate-200 px-4 py-2 md:hidden">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-medium text-slate-800 hover:bg-slate-100">{n.label}</Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const { content } = useStore();
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return (
    <footer className="mt-20 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-bold text-white">{content.siteName}</p>
          <p className="mt-2 text-sm">{content.footerText}</p>
          <p className="mt-3 text-xs text-slate-400">Privacy: enquiry form submissions on this demo are stored only so the owner can view them in the dashboard. No email is sent and no data is sold or shared.</p>
        </div>
        <nav aria-label="Footer">
          <p className="font-semibold text-white">Pages</p>
          <ul className="mt-2 space-y-1 text-sm">
            {NAV.map((n) => <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>)}
            <li><Link className="hover:text-white" href="/admin">Owner login</Link></li>
          </ul>
        </nav>
        <div className="text-sm">
          <p className="font-semibold text-white">Contact (demo placeholders)</p>
          <p className="mt-2">{content.email}</p>
          <p>{content.phone}</p>
          <p>{content.location}</p>
          <p className="mt-3 flex gap-4">
            <a href={content.facebook} aria-label="Facebook (placeholder)">Facebook</a>
            <a href={content.instagram} aria-label="Instagram (placeholder)">Instagram</a>
            <a href={content.linkedin} aria-label="LinkedIn (placeholder)">LinkedIn</a>
          </p>
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {content.siteName}. Demonstration website — sample content only.
      </div>
    </footer>
  );
}
