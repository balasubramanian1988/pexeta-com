import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, BarChart3, Boxes, CalendarCheck, ClipboardList, FileText, Globe2,
  LineChart, Megaphone, Rocket, SearchCheck, ShieldCheck, Target,
} from "lucide-react";
import LeadForm from "@/components/LeadForm";
import { SERVICES } from "@/lib/services";
import { STATS, SITE_URL } from "@/lib/site";
import { POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
};

const stats: { value: string; label: string; sub?: string }[] = [
  { value: STATS.brands, label: "Brands on retainer" },
  { value: STATS.revenueUsd, label: "Monthly revenue managed" },
  { value: STATS.adSpendUsd, label: "Monthly ad spend managed" },
  { value: STATS.founded, label: "Working with sellers since" },
];

const heroMarkets = [
  { name: "Amazon US", sites: "Amazon.com" },
  { name: "Amazon UK", sites: "Amazon.co.uk" },
  { name: "Amazon UAE & Noon", sites: "Amazon.ae · noon.com" },
  { name: "Global Selling", sites: "Indian brands going abroad" },
];

const heroPlans = [
  { name: "Ads management", price: "10% of ad spend" },
  { name: "Growth retainer", price: "$1,500/mo" },
  { name: "Outcome-based", price: "$750/mo + results" },
];

const marketplaceStrip = [
  { flag: "🇺🇸", name: "Amazon.com" },
  { flag: "🇬🇧", name: "Amazon.co.uk" },
  { flag: "🇦🇪", name: "Amazon.ae" },
  { flag: "🇦🇪", name: "noon.com" },
  { flag: "🇮🇳", name: "Amazon.in" },
];

const steps = [
  { icon: SearchCheck, when: "Week 1", name: "Audit", text: "We review your listings, ads, inventory and account health and send a written fix list." },
  { icon: ClipboardList, when: "Week 2", name: "Plan", text: "We agree targets, budget and pricing model with you, in writing." },
  { icon: Rocket, when: "Weeks 3–6", name: "Fix and launch", text: "Listings, A+ content, campaign structure and stock plan are rebuilt or launched." },
  { icon: LineChart, when: "Every week", name: "Run and report", text: "Daily account work, and a weekly report on sales, ACoS, TACoS and stock." },
];

const handled = [
  { icon: Megaphone, label: "Amazon Ads", text: "Sponsored Products, Brands and Display" },
  { icon: FileText, label: "Listings and content", text: "Titles, A+ Content and Brand Store" },
  { icon: Boxes, label: "FBA inventory", text: "Stock and shipment planning" },
  { icon: ShieldCheck, label: "Account health", text: "Monitoring, appeals and reinstatement" },
  { icon: Target, label: "Pricing and promotions", text: "Coupons, deals and price checks" },
  { icon: BarChart3, label: "Weekly reporting", text: "Sales, ACoS, TACoS and stock in one report" },
];

const models = [
  { name: "% of ad spend", text: "For ads-only management." },
  { name: "Flat retainer", text: "For full account management, one or several marketplaces." },
  { name: "Revenue share", text: "For established brands scaling with us." },
  { name: "Outcome-based", text: "A lower base fee, plus a fee only when agreed results are delivered." },
];

// Amazon.in results from /case-studies (Indian accounts we manage).
const results = [
  { category: "Beauty & Personal Care", label: "Monthly revenue", before: "$3,200", after: "$23,000", beforePct: 14, afterPct: 100, note: "7.3x in 120 days" },
  { category: "Home & Kitchen", label: "TACoS (lower is better)", before: "28%", after: "14%", beforePct: 100, afterPct: 50, note: "while revenue doubled", lowerIsBetter: true },
  { category: "Apparel", label: "Combined GMV, Myntra + Amazon.in", before: "", after: "$42,000+", beforePct: 0, afterPct: 100, note: "omnichannel rollout" },
];

const compare = [
  { row: "Cost", pexeta: "One fee in USD, from 10% of ad spend or $1,500/month", inhouse: "Salary, benefits, tools and hiring time", freelancer: "Hourly or per task; varies widely" },
  { row: "What's covered", pexeta: "Ads, listings, inventory, account health and reporting", inhouse: "Depends on the person hired", freelancer: "Usually one skill, such as PPC" },
  { row: "Marketplaces", pexeta: "US, UK, UAE, Noon and India, one team", inhouse: "Usually one", freelancer: "Usually one" },
  { row: "Cover for leave or exits", pexeta: "A team, so work continues", inhouse: "Gap until you re-hire", freelancer: "Gap until you replace them" },
  { row: "Results-linked pricing", pexeta: "Yes, outcome-based option", inhouse: "Only through bonuses", freelancer: "Rarely" },
];

const faqs = [
  { q: "Is ad spend included in your fee?", a: "No. Ad spend is paid by you directly to Amazon or Noon from your own ad account, so you keep full control and visibility. Our fee covers management only." },
  { q: "Is there a minimum contract?", a: "Monthly plans have a 3-month minimum, then continue month to month with 30 days' notice. Outcome-based plans have a 6-month minimum, because results need time to be measured fairly." },
  { q: "How does outcome-based pricing work?", a: "You pay a lower monthly base fee, and the rest of our fee only when results we agree on at the start are delivered, such as sales above a baseline or a TACoS target. The outcomes, how they are measured and the fee for each are written into the agreement before work begins." },
  { q: "Which marketplaces do you manage?", a: "Amazon US, Amazon UK, Amazon UAE and Noon, and Amazon India. We also help Indian brands start selling abroad through Amazon Global Selling." },
  { q: "What will I see each week?", a: "A weekly report covering sales, ad spend, ACoS, TACoS and stock across every marketplace we manage for you." },
  { q: "Which currency will I be invoiced in?", a: "International clients are invoiced in US dollars. Indian businesses are quoted and invoiced in Indian rupees." },
  { q: "Can I change my pricing model later?", a: "Yes. Many brands start on a retainer and move to revenue share or outcome-based pricing once there is a baseline to measure against." },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  url: SITE_URL,
};

function ReportIllustration() {
  const bars = [38, 46, 44, 55, 61, 58, 70, 76];
  return (
    <div className="rounded-xl border border-border bg-white p-5 shadow-xl shadow-slate-950/10">
      <div className="flex items-center justify-between">
        <div className="text-xs font-semibold uppercase tracking-wide text-slate-600">Weekly report</div>
        <span className="rounded-full bg-ice-dim px-2 py-0.5 text-[10px] text-slate-600">Illustration</span>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          { k: "Sales", v: "▲" },
          { k: "ACoS", v: "▼" },
          { k: "TACoS", v: "▼" },
        ].map((t) => (
          <div key={t.k} className="rounded-md bg-ice p-2.5">
            <div className="text-[11px] text-slate-600">{t.k}</div>
            <div className={`mt-0.5 text-sm font-bold ${t.v === "▲" ? "text-emerald" : "text-blue"}`}>{t.v} trend</div>
          </div>
        ))}
      </div>
      <svg viewBox="0 0 240 90" className="mt-4 w-full" role="img" aria-label="Illustrative bar chart of weekly sales rising">
        {bars.map((h, i) => (
          <rect key={i} x={8 + i * 29} y={86 - h} width="20" height={h} rx="3" fill={i === bars.length - 1 ? "var(--amber)" : "var(--blue)"} opacity={i === bars.length - 1 ? 1 : 0.75} />
        ))}
        <line x1="0" y1="86.5" x2="240" y2="86.5" stroke="var(--border)" />
      </svg>
      <div className="mt-2 flex justify-between text-[10px] text-slate-400">
        <span>Week 1</span><span>Week 8</span>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border bg-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-blue/10 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-48 -left-32 h-[24rem] w-[24rem] rounded-full bg-amber/10 blur-3xl" aria-hidden />
        <div className="container-px relative mx-auto grid max-w-6xl items-start gap-10 pb-16 pt-10 md:grid-cols-[1.15fr_1fr] md:gap-12 md:pb-20 md:pt-14">
          <div className="animate-[fadeUp_0.6s_ease-out] md:pt-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-ice px-3 py-1 text-xs font-medium text-slate-700">
              <Globe2 size={14} /> Amazon US · UK · UAE · Noon
            </div>
            <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.08] text-slate-950 md:text-5xl">
              Amazon growth for brands selling across the world.
            </h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-slate-600">
              Pexeta runs your Seller Central account and Amazon Ads every day: listings, PPC,
              inventory and account health. Clear USD pricing, and an outcome-based option
              when you want our fee tied to results.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book" className="rounded-md bg-amber px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-amber-dark hover:text-white">
                Book a Free Strategy Call
              </Link>
              <Link href="#audit" className="rounded-md border border-slate-950 px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-ice">
                Get a Free Audit
              </Link>
            </div>
          </div>

          <div className="space-y-5">
          <div className="rounded-xl border border-border bg-slate-950 p-6 text-white shadow-xl shadow-slate-950/10">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-400">Markets we run</div>
            <ul className="mt-4 divide-y divide-slate-800">
              {heroMarkets.map((m) => (
                <li key={m.name} className="flex items-center justify-between gap-4 py-3">
                  <span className="text-sm font-semibold">{m.name}</span>
                  <span className="text-right text-xs text-slate-400">{m.sites}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 text-xs font-medium uppercase tracking-wide text-slate-400">Plans in USD</div>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {heroPlans.map((p) => (
                <div key={p.name} className="rounded-md bg-slate-900 p-3">
                  <div className="text-[11px] text-slate-400">{p.name}</div>
                  <div className="mt-1 text-sm font-semibold text-amber">{p.price}</div>
                </div>
              ))}
            </div>
            <Link href="/pricing" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-amber hover:text-white">
              See full pricing <ArrowRight size={15} />
            </Link>
          </div>
          <ReportIllustration />
          </div>
        </div>
      </section>

      {/* MARKETPLACE STRIP */}
      <section className="border-b border-border bg-ice">
        <div className="container-px mx-auto max-w-6xl py-6">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {marketplaceStrip.map((m) => (
              <span key={m.name} className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1.5 text-sm font-medium text-slate-950">
                <span aria-hidden>{m.flag}</span>{m.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-border bg-white">
        <div className="container-px mx-auto grid max-w-6xl grid-cols-2 gap-8 py-12 md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className="border-l-4 border-ice-dim pl-5">
              <div className={`font-heading text-2xl font-bold md:text-3xl ${i % 2 === 0 ? "text-blue" : "text-amber-dark"}`}>{s.value}</div>
              <div className="mt-1 text-xs text-slate-600 md:text-sm">{s.label}</div>
              {s.sub && <div className="text-xs text-slate-500">{s.sub}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="border-b border-border bg-white py-20">
        <div className="container-px mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-bold text-slate-950">How we work</h2>
          <p className="mt-3 max-w-2xl text-slate-600">From first call to weekly reporting, in four steps.</p>
          <div className="relative mt-12">
          <div className="absolute left-6 right-6 top-6 hidden h-0.5 bg-border md:block" aria-hidden />
          <ol className="relative grid gap-8 md:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.name} className="relative">
                <div className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full ${i === steps.length - 1 ? "bg-amber text-slate-950" : "bg-slate-950 text-white"}`}>
                  <s.icon size={22} />
                </div>
                <div className="mt-4 text-xs font-semibold uppercase tracking-wide text-blue">{s.when}</div>
                <h3 className="mt-1 font-heading text-lg font-bold text-slate-950">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
          </div>
        </div>
      </section>

      {/* MARKETS */}
      <section className="border-b border-border bg-ice py-20">
        <div className="container-px mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-bold text-slate-950">Markets we manage</h2>
          <p className="mt-3 max-w-2xl text-slate-600">One team for every marketplace you sell on, with one report across all of them.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className={`group rounded-xl bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-lg ${i === 0 ? "border-2 border-blue" : "border border-border"}`}
              >
                <Globe2 className="text-blue" size={24} />
                <h3 className="mt-4 font-heading text-base font-bold text-slate-950">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.marketplaces.join(", ")}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-slate-950 group-hover:text-blue">
                  Learn more <ArrowUpRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE HANDLE */}
      <section className="border-b border-border bg-white py-20">
        <div className="container-px mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-bold text-slate-950">What we handle for you</h2>
          <p className="mt-3 max-w-2xl text-slate-600">End-to-end account work, so you can focus on product and supply.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {handled.map((h) => (
              <div key={h.label} className="flex items-start gap-4 rounded-xl border border-border p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-ice-dim text-blue">
                  <h.icon size={22} />
                </div>
                <div>
                  <div className="font-heading text-sm font-bold text-slate-950">{h.label}</div>
                  <div className="mt-1 text-sm text-slate-600">{h.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRACK RECORD */}
      <section className="border-b border-border bg-ice py-20">
        <div className="container-px mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-bold text-slate-950">Our track record</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Results from Amazon India (Amazon.in) accounts we manage. The same team and methods now
            serve sellers on Amazon&apos;s global marketplaces.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {results.map((r) => (
              <div key={r.category} className="rounded-xl border border-border bg-white p-6">
                <div className="text-xs font-medium text-slate-600">{r.category} · Amazon.in</div>
                <div className="mt-1 font-heading text-sm font-bold text-slate-950">{r.label}</div>
                <div className="mt-5 space-y-3">
                  {r.before && (
                    <div>
                      <div className="flex justify-between text-xs text-slate-600"><span>Before</span><span>{r.before}</span></div>
                      <div className="mt-1 h-2.5 rounded-full bg-ice-dim">
                        <div className="h-2.5 rounded-full bg-slate-400" style={{ width: `${r.beforePct}%` }} />
                      </div>
                    </div>
                  )}
                  <div>
                    <div className="flex justify-between text-xs font-semibold text-slate-950"><span>{r.before ? "After" : "Result"}</span><span>{r.after}</span></div>
                    <div className="mt-1 h-2.5 rounded-full bg-ice-dim">
                      <div className={`h-2.5 rounded-full ${r.lowerIsBetter ? "bg-blue" : "bg-amber"}`} style={{ width: `${r.afterPct}%` }} />
                    </div>
                  </div>
                </div>
                <div className="mt-4 text-sm font-semibold text-emerald">{r.note}</div>
              </div>
            ))}
          </div>
          <Link href="/case-studies" className="mt-8 inline-flex items-center gap-1 text-sm font-semibold text-slate-950 underline underline-offset-4">
            Read the case studies <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* PRICING MODELS */}
      <section className="border-b border-border bg-white py-20">
        <div className="container-px mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-bold text-slate-950">Pay the way that suits your business</h2>
          <p className="mt-3 max-w-2xl text-slate-600">All prices in US dollars. Ad spend is always paid by you, directly to the marketplace.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {models.map((m, i) => (
              <div key={m.name} className={`rounded-xl p-6 ${i === 3 ? "border-2 border-amber bg-amber/5" : "border border-border"}`}>
                {i === 3 && <div className="mb-2 inline-block rounded-full bg-amber px-2 py-0.5 text-[11px] font-semibold text-slate-950">Tied to results</div>}
                <h3 className="font-heading text-base font-bold text-slate-950">{m.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{m.text}</p>
              </div>
            ))}
          </div>
          <Link href="/pricing" className="mt-8 inline-block rounded-md bg-amber px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-amber-dark hover:text-white">
            See full pricing
          </Link>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="border-b border-border bg-ice py-20">
        <div className="container-px mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-bold text-slate-950">Pexeta, an in-house hire or a freelancer?</h2>
          <p className="mt-3 max-w-2xl text-slate-600">How the three usual options compare.</p>
          <div className="mt-8 overflow-x-auto rounded-xl border border-border bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-ice-dim text-slate-950">
                  <th className="p-4 font-semibold"></th>
                  <th className="p-4 font-heading font-bold text-blue">Pexeta</th>
                  <th className="p-4 font-semibold">In-house hire</th>
                  <th className="p-4 font-semibold">Freelancer</th>
                </tr>
              </thead>
              <tbody>
                {compare.map((c) => (
                  <tr key={c.row} className="border-b border-border last:border-0">
                    <td className="p-4 font-semibold text-slate-950">{c.row}</td>
                    <td className="bg-blue/5 p-4 text-slate-950">{c.pexeta}</td>
                    <td className="p-4 text-slate-600">{c.inhouse}</td>
                    <td className="p-4 text-slate-600">{c.freelancer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="border-b border-border bg-white py-20">
        <div className="container-px mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[280px_1fr] md:gap-14">
          <Image
            src="/founder-bala.jpg"
            alt="Balasubramanian VA, founder of Pexeta, speaking at a panel discussion"
            width={600}
            height={600}
            className="mx-auto w-56 rounded-2xl object-cover shadow-lg md:w-full"
          />
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-blue">Who runs Pexeta</div>
            <h2 className="mt-2 font-heading text-3xl font-bold text-slate-950">Balasubramanian VA, Founder &amp; Director</h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Bala founded Pexeta in Chennai in December 2012. He holds an MBA in Finance from IIT Madras
              and an engineering degree from the College of Engineering, Guindy. He brings an operator&apos;s
              view of stock, pricing and sell-through to every account Pexeta manages.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <a href="https://www.linkedin.com/in/balasubramanian-va/" target="_blank" rel="noopener noreferrer" className="rounded-md border border-slate-950 px-4 py-2 font-semibold text-slate-950 hover:bg-ice">
                LinkedIn profile
              </a>
              <Link href="/about" className="rounded-md px-4 py-2 font-semibold text-slate-950 underline underline-offset-4">
                About Pexeta
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* LATEST GUIDES */}
      <section className="border-b border-border bg-ice py-20">
        <div className="container-px mx-auto max-w-5xl">
          <h2 className="font-heading text-3xl font-bold text-slate-950">Latest guides for sellers</h2>
          <p className="mt-3 text-slate-600">Fees, tax, compliance and ads, explained for Amazon US, UK, UAE and Noon sellers.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {POSTS.slice(0, 6).map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="rounded-xl border border-border bg-white p-5 transition hover:border-blue">
                <div className="text-xs font-semibold uppercase tracking-wide text-blue">{p.category}</div>
                <div className="mt-2 font-heading text-base font-semibold text-slate-950">{p.title}</div>
              </Link>
            ))}
          </div>
          <Link href="/blog" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-blue">
            All guides <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border bg-white py-20">
        <div className="container-px mx-auto max-w-3xl">
          <h2 className="font-heading text-3xl font-bold text-slate-950">Questions brands ask us</h2>
          <div className="mt-8 divide-y divide-border rounded-xl border border-border">
            {faqs.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold text-slate-950">
                  {f.q}
                  <span className="text-xl text-blue transition group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* LEAD FORM */}
      <section id="audit" className="bg-slate-950 py-20 text-white">
        <div className="container-px mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <CalendarCheck className="text-amber" size={32} />
            <h2 className="mt-4 font-heading text-3xl font-bold">Get a free account audit</h2>
            <p className="mt-3 text-slate-300">
              Tell us where you sell today. We&apos;ll review your account and send back a written
              growth plan, with no obligation.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-slate-300">
              <li>✓ Listings, ads and account health reviewed</li>
              <li>✓ A prioritised fix list</li>
              <li>✓ A recommended plan and fee in USD</li>
            </ul>
          </div>
          <div className="rounded-xl bg-white p-6 text-slate-950">
            <LeadForm />
          </div>
        </div>
      </section>
    </>
  );
}
