"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useStore } from "@/lib/store";

function Section({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      {title && <h2 className="mb-8 text-3xl font-bold tracking-tight text-slate-900">{title}</h2>}
      {children}
    </section>
  );
}

export function ServiceCards({ limit }: { limit?: number }) {
  const { content } = useStore();
  const list = content.services.filter((s) => s.visible).slice(0, limit);
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((s) => (
        <article key={s.id} className="card">
          <div aria-hidden className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl text-xl text-white" style={{ background: `linear-gradient(135deg, ${content.primaryColor}, ${content.accentColor})` }}>{s.icon}</div>
          <h3 className="text-lg font-bold text-slate-900">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed">{s.summary}</p>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">{s.deliverables}</p>
        </article>
      ))}
    </div>
  );
}

export function PortfolioCards({ limit }: { limit?: number }) {
  const { content } = useStore();
  const list = content.portfolio.filter((p) => p.visible).slice(0, limit);
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {list.map((p) => (
        <article key={p.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div role="img" aria-label={`Colour preview panel for ${p.title} demo concept`} className="flex h-40 items-end p-4" style={{ background: p.gradient }}>
            <span className="rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white">Demo Concept — Not a Client Project</span>
          </div>
          <div className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: content.primaryColor }}>{p.category}</p>
            <h3 className="mt-1 text-lg font-bold text-slate-900">{p.title}</h3>
            <p className="mt-2 text-sm leading-relaxed">{p.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function HomeView() {
  const { content } = useStore();
  return (
    <>
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-30 blur-3xl" style={{ background: content.primaryColor }} />
        <div aria-hidden className="absolute -bottom-32 left-10 h-80 w-80 rounded-full opacity-20 blur-3xl" style={{ background: content.accentColor }} />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-300">{content.siteName}</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">{content.heroHeadline}</h1>
            <p className="mt-5 max-w-xl text-lg text-slate-300">{content.heroSubtext}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">{content.heroCta}</Link>
              <Link href="/portfolio" className="btn-ghost !border-slate-600 !text-white">{content.heroSecondaryCta}</Link>
            </div>
          </div>
          <div aria-hidden className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <div className="flex gap-2"><span className="h-3 w-3 rounded-full bg-red-400" /><span className="h-3 w-3 rounded-full bg-amber-400" /><span className="h-3 w-3 rounded-full bg-emerald-400" /></div>
            <div className="mt-5 space-y-3">
              <div className="h-4 w-2/3 rounded bg-white/25" /><div className="h-4 w-1/2 rounded bg-white/15" />
              <div className="grid grid-cols-3 gap-3 pt-2">
                {content.services.filter((s) => s.visible).slice(0, 3).map((s) => (
                  <div key={s.id} className="rounded-xl bg-white/10 p-3 text-center text-xs">{s.icon}<span className="mt-1 block">{s.title}</span></div>
                ))}
              </div>
              <div className="rounded-xl p-3 text-sm" style={{ background: `linear-gradient(90deg, ${content.primaryColor}, ${content.accentColor})` }}>Owner dashboard included — edit your site yourself.</div>
            </div>
          </div>
        </div>
      </section>
      <Section title={content.homeIntroTitle}>
        <p className="max-w-3xl text-lg leading-relaxed">{content.homeIntro}</p>
      </Section>
      <Section title="What we build"><ServiceCards limit={3} />
        <p className="mt-6"><Link href="/services" className="font-semibold underline" style={{ color: content.primaryColor }}>See all services →</Link></p>
      </Section>
      <Section title="Selected demo work">
        <p className="mb-6 max-w-3xl text-slate-600">Sample concepts that show the kind of sites we build. Each one is clearly labelled — these are demonstrations, not client projects.</p>
        <PortfolioCards limit={3} />
      </Section>
      <section className="mx-auto max-w-6xl px-4 pb-4">
        <div className="rounded-3xl p-8 text-white sm:p-12" style={{ background: `linear-gradient(120deg, ${content.primaryColor}, ${content.accentColor})` }}>
          <h2 className="text-3xl font-bold">Tell us about your project</h2>
          <p className="mt-2 max-w-2xl">Send a few lines about your business and what you need. You will get a clear quote with scope and timeline — no obligation.</p>
          <Link href="/contact" className="mt-6 inline-flex rounded-full bg-white px-6 py-3 font-semibold text-slate-900">Send an enquiry</Link>
        </div>
      </section>
    </>
  );
}

export function AboutView() {
  const { content } = useStore();
  return (
    <Section>
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">{content.aboutTitle}</h1>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed">{content.aboutBody}</p>
      <h2 className="mt-12 text-2xl font-bold text-slate-900">How we work</h2>
      <p className="mt-3 max-w-3xl leading-relaxed">{content.aboutApproach}</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {[["Owner-controlled", "Your site, content and accounts stay yours. Routine edits happen in your dashboard."],
          ["Honest scope", "Clear deliverables and timelines agreed before work starts. No invented credentials."],
          ["Built to be found", "Fast pages, clean structure and SEO basics so customers can actually find you."]].map(([t, d]) => (
          <article key={t} className="card"><h3 className="font-bold text-slate-900">{t}</h3><p className="mt-2 text-sm">{d}</p></article>
        ))}
      </div>
      <p className="mt-10"><Link href="/contact" className="btn-primary">Work with us</Link></p>
    </Section>
  );
}

export function ServicesView() {
  return (
    <Section>
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Services</h1>
      <p className="mb-10 mt-4 max-w-3xl text-lg">Four core services, plus optional AI add-ons. Every project includes an owner dashboard and handover instructions.</p>
      <ServiceCards />
      <p className="mt-10"><Link href="/contact" className="btn-primary">Request a quote</Link></p>
    </Section>
  );
}

export function PortfolioView() {
  return (
    <Section>
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Portfolio — demo concepts</h1>
      <p className="mb-10 mt-4 max-w-3xl text-lg">These are fictional sample concepts created to demonstrate design and layout. They are not client projects and no real customer is implied.</p>
      <PortfolioCards />
    </Section>
  );
}

const STEPS = [
  ["1. Enquiry", "Tell us about your business through the contact form."],
  ["2. Quote & scope", "You receive a clear quote: pages, features, timeline and price."],
  ["3. Design", "We design around your real content and brand, with a revision round."],
  ["4. Build", "Fast, mobile-friendly pages with your owner dashboard connected."],
  ["5. Review", "You check everything on phone and desktop; we fix and polish."],
  ["6. Launch & handover", "Site goes live, you get login details and simple editing instructions."],
];

export function ProcessView() {
  const { content } = useStore();
  const [open, setOpen] = useState<string | null>(null);
  return (
    <Section>
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Process & FAQ</h1>
      <p className="mt-4 max-w-3xl text-lg">{content.processIntro}</p>
      <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {STEPS.map(([t, d]) => (
          <li key={t} className="card"><h2 className="font-bold text-slate-900">{t}</h2><p className="mt-2 text-sm">{d}</p></li>
        ))}
      </ol>
      <h2 className="mb-6 mt-16 text-3xl font-bold text-slate-900">Frequently asked questions</h2>
      <div className="max-w-3xl divide-y divide-slate-200 rounded-2xl border border-slate-200">
        {content.faqs.filter((f) => f.visible).map((f) => (
          <div key={f.id}>
            <button className="flex w-full items-center justify-between px-5 py-4 text-left font-semibold text-slate-900" aria-expanded={open === f.id} onClick={() => setOpen(open === f.id ? null : f.id)}>
              {f.question}<span aria-hidden>{open === f.id ? "−" : "+"}</span>
            </button>
            {open === f.id && <p className="px-5 pb-5 text-sm leading-relaxed">{f.answer}</p>}
          </div>
        ))}
      </div>
    </Section>
  );
}

export function ContactView() {
  const { content, addEnquiry, storageMode } = useStore();
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "Business Website", budget: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (form.name.trim().length < 2) errs.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10) errs.message = "Please tell us a little more (at least 10 characters).";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSending(true);
    await addEnquiry({ ...form, name: form.name.trim(), email: form.email.trim(), message: form.message.trim() });
    setSending(false);
    setDone(true);
    setForm({ name: "", email: "", phone: "", service: "Business Website", budget: "", message: "" });
  }

  const field = (key: keyof typeof form) => ({
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm({ ...form, [key]: e.target.value }),
  });

  return (
    <Section>
      <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">Contact us</h1>
      <p className="mt-4 max-w-3xl text-lg">Tell us about your project. Your enquiry is saved and appears in the owner dashboard — on this demo, email notifications are not configured, so no email is sent.</p>
      <div className="mt-10 grid gap-8 lg:grid-cols-5">
        <div className="card h-fit lg:col-span-2">
          <h2 className="font-bold text-slate-900">Demo contact details</h2>
          <p className="mt-1 text-xs text-slate-500">Placeholders for this demonstration — not live business contacts.</p>
          <dl className="mt-4 space-y-3 text-sm">
            <div><dt className="font-medium text-slate-500">Email</dt><dd>{content.email}</dd></div>
            <div><dt className="font-medium text-slate-500">Phone</dt><dd>{content.phone}</dd></div>
            <div><dt className="font-medium text-slate-500">Location</dt><dd>{content.location}</dd></div>
          </dl>
          <p className="mt-4 text-xs text-slate-500">Storage mode: {storageMode === "local" ? "local demo store (this browser)" : "Supabase + local"}. Privacy: submissions are stored only for the owner to view in the dashboard.</p>
        </div>
        <div className="lg:col-span-3">
          {done && <p role="status" className="mb-5 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 font-medium text-emerald-900">Thank you — your enquiry has been saved and is now visible in the owner dashboard.</p>}
          <form onSubmit={submit} noValidate className="card space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="label" htmlFor="name">Your name *</label><input id="name" className="input" autoComplete="name" {...field("name")} />{errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}</div>
              <div><label className="label" htmlFor="email">Email *</label><input id="email" type="email" className="input" autoComplete="email" {...field("email")} />{errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}</div>
              <div><label className="label" htmlFor="phone">Phone / WhatsApp (optional)</label><input id="phone" className="input" autoComplete="tel" {...field("phone")} /></div>
              <div><label className="label" htmlFor="service">Service needed</label>
                <select id="service" className="input" {...field("service")}>
                  {content.services.filter((s) => s.visible).map((s) => <option key={s.id}>{s.title}</option>)}
                  <option>Something else</option>
                </select></div>
              <div className="sm:col-span-2"><label className="label" htmlFor="budget">Budget range (optional)</label><input id="budget" className="input" placeholder="e.g. PKR 50,000 – 100,000" {...field("budget")} /></div>
            </div>
            <div><label className="label" htmlFor="message">About your project *</label><textarea id="message" rows={5} className="input" {...field("message")} />{errors.message && <p className="mt-1 text-sm text-red-600">{errors.message}</p>}</div>
            <button type="submit" disabled={sending} className="btn-primary disabled:opacity-60">{sending ? "Saving…" : "Send enquiry"}</button>
          </form>
        </div>
      </div>
    </Section>
  );
}
