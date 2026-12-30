"use client";
import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useStore } from "@/lib/store";
import type { Enquiry, SiteContent } from "@/lib/types";

const DEMO_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL || "owner@webnova.demo";
const DEMO_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "WebnovaDemo2027!";
const SESSION_KEY = "webnova-admin-session";
const PASSWORD_KEY = "webnova-admin-password-override";

type Tab = "enquiries" | "brand" | "content" | "services" | "portfolio" | "faqs" | "seo" | "settings";
const TABS: { id: Tab; label: string }[] = [
  { id: "enquiries", label: "Enquiries" }, { id: "brand", label: "Brand & Contact" },
  { id: "content", label: "Page Content" }, { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" }, { id: "faqs", label: "FAQ" },
  { id: "seo", label: "SEO" }, { id: "settings", label: "Settings & Backup" },
];

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random()}`);

function Text({ label, value, onChange, area, type }: { label: string; value: string; onChange: (v: string) => void; area?: boolean; type?: string }) {
  const id = useMemo(() => uid(), []);
  return (
    <div>
      <label className="label" htmlFor={id}>{label}</label>
      {area
        ? <textarea id={id} rows={4} className="input" value={value} onChange={(e) => onChange(e.target.value)} />
        : <input id={id} type={type || "text"} className="input" value={value} onChange={(e) => onChange(e.target.value)} />}
    </div>
  );
}

export default function Admin() {
  const store = useStore();
  const [authed, setAuthed] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [tab, setTab] = useState<Tab>("enquiries");
  const [draft, setDraft] = useState<SiteContent | null>(null);
  const [savedNote, setSavedNote] = useState("");
  const [openEnquiry, setOpenEnquiry] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => { setAuthed(sessionStorage.getItem(SESSION_KEY) === "1"); }, []);
  useEffect(() => { if (store.ready && !draft) setDraft(structuredClone(store.content)); }, [store.ready, store.content, draft]);

  function login(e: FormEvent) {
    e.preventDefault();
    const override = localStorage.getItem(PASSWORD_KEY);
    const expected = override || DEMO_PASSWORD;
    if (email.trim().toLowerCase() === DEMO_EMAIL.toLowerCase() && password === expected) {
      sessionStorage.setItem(SESSION_KEY, "1");
      setAuthed(true); setLoginError("");
    } else setLoginError("Incorrect email or password.");
  }
  function logout() { sessionStorage.removeItem(SESSION_KEY); setAuthed(false); }

  if (!authed) {
    return (
      <section className="mx-auto max-w-md px-4 py-20">
        <h1 className="text-3xl font-extrabold text-slate-900">Owner login</h1>
        <p className="mt-2 text-sm text-slate-600">This area is for the site owner only. Demo credentials are in the handover notes — change them before sharing the live link.</p>
        <form onSubmit={login} className="card mt-6 space-y-4">
          <Text label="Email" value={email} onChange={setEmail} type="email" />
          <Text label="Password" value={password} onChange={setPassword} type="password" />
          {loginError && <p role="alert" className="text-sm font-medium text-red-600">{loginError}</p>}
          <button className="btn-primary w-full" type="submit">Log in</button>
        </form>
        <p className="mt-4 text-sm"><Link href="/" className="underline">← Back to website</Link></p>
      </section>
    );
  }

  if (!draft) return <p className="px-4 py-20 text-center">Loading dashboard…</p>;
  const d = draft;
  const set = (patch: Partial<SiteContent>) => setDraft({ ...d, ...patch });
  const save = () => { store.saveContent(structuredClone(d)); setSavedNote(`Saved at ${new Date().toLocaleTimeString()} — public pages now show these changes.`); };

  const move = <T,>(list: T[], i: number, dir: -1 | 1): T[] => {
    const j = i + dir; if (j < 0 || j >= list.length) return list;
    const copy = [...list]; [copy[i], copy[j]] = [copy[j], copy[i]]; return copy;
  };

  const counts = {
    total: store.enquiries.length,
    new: store.enquiries.filter((e) => e.status === "new").length,
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900">Owner dashboard</h1>
          <p className="text-sm text-slate-600">{d.siteName} · Storage: {store.storageMode === "local" ? "local demo store (this browser)" : "Supabase + local"} · {counts.total} enquiries ({counts.new} new)</p>
        </div>
        <div className="flex gap-2">
          <Link href="/" className="btn-ghost !px-4 !py-2 text-sm">View site</Link>
          <button onClick={logout} className="btn-ghost !px-4 !py-2 text-sm">Log out</button>
        </div>
      </div>

      <div role="tablist" aria-label="Dashboard sections" className="mt-6 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === t.id ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>{t.label}</button>
        ))}
      </div>

      {savedNote && tab !== "enquiries" && <p role="status" className="mt-4 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">{savedNote}</p>}

      {tab === "enquiries" && (
        <div className="mt-6 space-y-3">
          {store.enquiries.length === 0 && <p className="card text-slate-600">No enquiries yet. Submit the Contact form and it will appear here immediately.</p>}
          {store.enquiries.map((e: Enquiry) => (
            <article key={e.id} className="card !p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button className="text-left" onClick={() => setOpenEnquiry(openEnquiry === e.id ? null : e.id)} aria-expanded={openEnquiry === e.id}>
                  <span className="font-bold text-slate-900">{e.name}</span>
                  <span className="ml-2 text-sm text-slate-500">{e.service} · {new Date(e.createdAt).toLocaleString()}</span>
                </button>
                <div className="flex items-center gap-2">
                  <label className="sr-only" htmlFor={`status-${e.id}`}>Status for {e.name}</label>
                  <select id={`status-${e.id}`} className="input !w-auto" value={e.status} onChange={(ev) => store.setEnquiryStatus(e.id, ev.target.value as Enquiry["status"])}>
                    <option value="new">New</option><option value="in-progress">In progress</option><option value="closed">Closed</option>
                  </select>
                  <button className="rounded-lg border border-red-300 px-3 py-2 text-sm font-medium text-red-700" onClick={() => { if (confirm(`Delete enquiry from ${e.name}?`)) store.deleteEnquiry(e.id); }}>Delete</button>
                </div>
              </div>
              {openEnquiry === e.id && (
                <dl className="mt-3 space-y-1 border-t border-slate-100 pt-3 text-sm">
                  <div><dt className="inline font-medium">Email: </dt><dd className="inline">{e.email}</dd></div>
                  {e.phone && <div><dt className="inline font-medium">Phone: </dt><dd className="inline">{e.phone}</dd></div>}
                  {e.budget && <div><dt className="inline font-medium">Budget: </dt><dd className="inline">{e.budget}</dd></div>}
                  <div><dt className="font-medium">Message</dt><dd className="whitespace-pre-wrap">{e.message}</dd></div>
                </dl>
              )}
            </article>
          ))}
        </div>
      )}

      {tab === "brand" && (
        <div className="card mt-6 grid gap-4 sm:grid-cols-2">
          <Text label="Site / business name" value={d.siteName} onChange={(v) => set({ siteName: v })} />
          <Text label="Tagline" value={d.tagline} onChange={(v) => set({ tagline: v })} />
          <Text label="Logo text (initials)" value={d.logoText} onChange={(v) => set({ logoText: v })} />
          <div className="grid grid-cols-2 gap-3">
            <Text label="Primary colour" value={d.primaryColor} onChange={(v) => set({ primaryColor: v })} type="color" />
            <Text label="Accent colour" value={d.accentColor} onChange={(v) => set({ accentColor: v })} type="color" />
          </div>
          <Text label="Public email" value={d.email} onChange={(v) => set({ email: v })} />
          <Text label="Public phone" value={d.phone} onChange={(v) => set({ phone: v })} />
          <Text label="WhatsApp link" value={d.whatsapp} onChange={(v) => set({ whatsapp: v })} />
          <Text label="Displayed location" value={d.location} onChange={(v) => set({ location: v })} />
          <Text label="Facebook URL" value={d.facebook} onChange={(v) => set({ facebook: v })} />
          <Text label="Instagram URL" value={d.instagram} onChange={(v) => set({ instagram: v })} />
          <Text label="LinkedIn URL" value={d.linkedin} onChange={(v) => set({ linkedin: v })} />
          <div className="sm:col-span-2"><Text label="Footer text" value={d.footerText} onChange={(v) => set({ footerText: v })} area /></div>
          <div className="sm:col-span-2"><button className="btn-primary" onClick={save}>Save changes</button></div>
        </div>
      )}

      {tab === "content" && (
        <div className="card mt-6 grid gap-4">
          <Text label="Hero headline" value={d.heroHeadline} onChange={(v) => set({ heroHeadline: v })} area />
          <Text label="Hero subtext" value={d.heroSubtext} onChange={(v) => set({ heroSubtext: v })} area />
          <div className="grid gap-4 sm:grid-cols-2">
            <Text label="Primary button text" value={d.heroCta} onChange={(v) => set({ heroCta: v })} />
            <Text label="Secondary button text" value={d.heroSecondaryCta} onChange={(v) => set({ heroSecondaryCta: v })} />
          </div>
          <Text label="Home intro heading" value={d.homeIntroTitle} onChange={(v) => set({ homeIntroTitle: v })} />
          <Text label="Home intro paragraph" value={d.homeIntro} onChange={(v) => set({ homeIntro: v })} area />
          <Text label="About heading" value={d.aboutTitle} onChange={(v) => set({ aboutTitle: v })} />
          <Text label="About paragraph" value={d.aboutBody} onChange={(v) => set({ aboutBody: v })} area />
          <Text label="About approach paragraph" value={d.aboutApproach} onChange={(v) => set({ aboutApproach: v })} area />
          <Text label="Process intro" value={d.processIntro} onChange={(v) => set({ processIntro: v })} area />
          <div><button className="btn-primary" onClick={save}>Save changes</button></div>
        </div>
      )}

      {tab === "services" && (
        <div className="mt-6 space-y-4">
          {d.services.map((s, i) => (
            <div key={s.id} className="card grid gap-3">
              <div className="grid gap-3 sm:grid-cols-[70px_1fr]">
                <Text label="Icon" value={s.icon} onChange={(v) => set({ services: d.services.map((x) => x.id === s.id ? { ...x, icon: v } : x) })} />
                <Text label="Service title" value={s.title} onChange={(v) => set({ services: d.services.map((x) => x.id === s.id ? { ...x, title: v } : x) })} />
              </div>
              <Text label="Summary" value={s.summary} area onChange={(v) => set({ services: d.services.map((x) => x.id === s.id ? { ...x, summary: v } : x) })} />
              <Text label="Deliverables" value={s.deliverables} area onChange={(v) => set({ services: d.services.map((x) => x.id === s.id ? { ...x, deliverables: v } : x) })} />
              <div className="flex flex-wrap gap-2 text-sm">
                <button className="btn-ghost !px-3 !py-1" onClick={() => set({ services: move(d.services, i, -1) })}>↑ Move up</button>
                <button className="btn-ghost !px-3 !py-1" onClick={() => set({ services: move(d.services, i, 1) })}>↓ Move down</button>
                <button className="btn-ghost !px-3 !py-1" onClick={() => set({ services: d.services.map((x) => x.id === s.id ? { ...x, visible: !x.visible } : x) })}>{s.visible ? "Hide" : "Show"}</button>
                <button className="rounded-full border border-red-300 px-3 py-1 font-medium text-red-700" onClick={() => set({ services: d.services.filter((x) => x.id !== s.id) })}>Delete</button>
              </div>
            </div>
          ))}
          <div className="flex gap-3">
            <button className="btn-ghost" onClick={() => set({ services: [...d.services, { id: uid(), icon: "✦", title: "New Service", summary: "Describe this service.", deliverables: "What the client receives.", visible: true }] })}>+ Add service</button>
            <button className="btn-primary" onClick={save}>Save changes</button>
          </div>
        </div>
      )}

      {tab === "portfolio" && (
        <div className="mt-6 space-y-4">
          {d.portfolio.map((p, i) => (
            <div key={p.id} className="card grid gap-3">
              <div className="h-16 rounded-xl" style={{ background: p.gradient }} aria-hidden />
              <div className="grid gap-3 sm:grid-cols-2">
                <Text label="Concept title" value={p.title} onChange={(v) => set({ portfolio: d.portfolio.map((x) => x.id === p.id ? { ...x, title: v } : x) })} />
                <Text label="Category" value={p.category} onChange={(v) => set({ portfolio: d.portfolio.map((x) => x.id === p.id ? { ...x, category: v } : x) })} />
              </div>
              <Text label="Description" value={p.description} area onChange={(v) => set({ portfolio: d.portfolio.map((x) => x.id === p.id ? { ...x, description: v } : x) })} />
              <Text label="Preview gradient (CSS)" value={p.gradient} onChange={(v) => set({ portfolio: d.portfolio.map((x) => x.id === p.id ? { ...x, gradient: v } : x) })} />
              <div className="flex flex-wrap gap-2 text-sm">
                <button className="btn-ghost !px-3 !py-1" onClick={() => set({ portfolio: move(d.portfolio, i, -1) })}>↑ Move up</button>
                <button className="btn-ghost !px-3 !py-1" onClick={() => set({ portfolio: move(d.portfolio, i, 1) })}>↓ Move down</button>
                <button className="btn-ghost !px-3 !py-1" onClick={() => set({ portfolio: d.portfolio.map((x) => x.id === p.id ? { ...x, visible: !x.visible } : x) })}>{p.visible ? "Hide" : "Show"}</button>
                <button className="rounded-full border border-red-300 px-3 py-1 font-medium text-red-700" onClick={() => set({ portfolio: d.portfolio.filter((x) => x.id !== p.id) })}>Delete</button>
              </div>
            </div>
          ))}
          <div className="flex gap-3">
            <button className="btn-ghost" onClick={() => set({ portfolio: [...d.portfolio, { id: uid(), title: "New Demo Concept", category: "Website Concept", description: "Describe this fictional concept.", gradient: "linear-gradient(135deg,#6d5cff,#19c2a6)", visible: true }] })}>+ Add concept</button>
            <button className="btn-primary" onClick={save}>Save changes</button>
          </div>
          <p className="text-xs text-slate-500">Every portfolio card automatically shows “Demo Concept — Not a Client Project”.</p>
        </div>
      )}

      {tab === "faqs" && (
        <div className="mt-6 space-y-4">
          {d.faqs.map((f, i) => (
            <div key={f.id} className="card grid gap-3">
              <Text label="Question" value={f.question} onChange={(v) => set({ faqs: d.faqs.map((x) => x.id === f.id ? { ...x, question: v } : x) })} />
              <Text label="Answer" value={f.answer} area onChange={(v) => set({ faqs: d.faqs.map((x) => x.id === f.id ? { ...x, answer: v } : x) })} />
              <div className="flex flex-wrap gap-2 text-sm">
                <button className="btn-ghost !px-3 !py-1" onClick={() => set({ faqs: move(d.faqs, i, -1) })}>↑ Move up</button>
                <button className="btn-ghost !px-3 !py-1" onClick={() => set({ faqs: move(d.faqs, i, 1) })}>↓ Move down</button>
                <button className="btn-ghost !px-3 !py-1" onClick={() => set({ faqs: d.faqs.map((x) => x.id === f.id ? { ...x, visible: !x.visible } : x) })}>{f.visible ? "Hide" : "Show"}</button>
                <button className="rounded-full border border-red-300 px-3 py-1 font-medium text-red-700" onClick={() => set({ faqs: d.faqs.filter((x) => x.id !== f.id) })}>Delete</button>
              </div>
            </div>
          ))}
          <div className="flex gap-3">
            <button className="btn-ghost" onClick={() => set({ faqs: [...d.faqs, { id: uid(), question: "New question?", answer: "Answer here.", visible: true }] })}>+ Add FAQ</button>
            <button className="btn-primary" onClick={save}>Save changes</button>
          </div>
        </div>
      )}

      {tab === "seo" && (
        <div className="card mt-6 grid gap-4">
          <Text label="Page title (browser tab / search result)" value={d.seoTitle} onChange={(v) => set({ seoTitle: v })} />
          <Text label="Meta description" value={d.seoDescription} area onChange={(v) => set({ seoDescription: v })} />
          <Text label="Social sharing title (Open Graph)" value={d.ogTitle} onChange={(v) => set({ ogTitle: v })} />
          <label className="flex items-center gap-2 text-sm font-medium">
            <input type="checkbox" checked={d.indexing} onChange={(e) => set({ indexing: e.target.checked })} />
            Allow search engines to index this site (robots.txt / sitemap are generated automatically)
          </label>
          <p className="text-xs text-slate-500">Saved SEO title/description apply to the live page immediately in this browser. For search-engine source metadata, also update the defaults in <code>lib/defaults.ts</code> before redeploying (see HANDOVER.md).</p>
          <div><button className="btn-primary" onClick={save}>Save changes</button></div>
        </div>
      )}

      {tab === "settings" && (
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <div className="card">
            <h2 className="font-bold text-slate-900">Change dashboard password</h2>
            <p className="mt-1 text-sm text-slate-600">Sets a new password for this browser. For the live site, also change <code>NEXT_PUBLIC_ADMIN_PASSWORD</code> in Vercel/Netlify settings and redeploy.</p>
            <div className="mt-4 space-y-3">
              <Text label="New password" value={newPassword} onChange={setNewPassword} type="password" />
              <button className="btn-primary" onClick={() => { if (newPassword.length >= 8) { localStorage.setItem(PASSWORD_KEY, newPassword); setNewPassword(""); setSavedNote("Password changed for this browser."); } else setSavedNote("Password must be at least 8 characters."); }}>Change password</button>
            </div>
          </div>
          <div className="card">
            <h2 className="font-bold text-slate-900">Backup / export</h2>
            <p className="mt-1 text-sm text-slate-600">Download all site content and enquiries as one JSON file. Keep it somewhere safe; it can be re-imported below.</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button className="btn-primary" onClick={() => {
                const blob = new Blob([JSON.stringify({ content: store.content, enquiries: store.enquiries, exportedAt: new Date().toISOString() }, null, 2)], { type: "application/json" });
                const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "webnova-backup.json"; a.click(); URL.revokeObjectURL(a.href);
              }}>Export backup JSON</button>
              <label className="btn-ghost cursor-pointer">Import backup
                <input type="file" accept="application/json" className="sr-only" onChange={async (e) => {
                  const file = e.target.files?.[0]; if (!file) return;
                  try {
                    const parsed = JSON.parse(await file.text());
                    if (parsed.content) { store.saveContent(parsed.content); setDraft(structuredClone(parsed.content)); }
                    if (Array.isArray(parsed.enquiries)) localStorage.setItem("webnova-enquiries-v1", JSON.stringify(parsed.enquiries));
                    setSavedNote("Backup imported. Refresh to see imported enquiries.");
                  } catch { setSavedNote("Import failed — not a valid backup file."); }
                }} />
              </label>
            </div>
            <hr className="my-5" />
            <button className="rounded-full border border-red-300 px-4 py-2 text-sm font-medium text-red-700" onClick={() => { if (confirm("Reset all content to the original demo defaults?")) { store.resetContent(); setDraft(null); setSavedNote("Content reset to demo defaults."); } }}>Reset content to demo defaults</button>
          </div>
        </div>
      )}
    </section>
  );
}
