import Link from "next/link";
import { ArrowUpRight, BarChart3, Boxes, FileText, Globe2, Megaphone, ShieldCheck, Target } from "lucide-react";
import LeadForm from "@/components/LeadForm";
import { SERVICES } from "@/lib/services";
import { STATS } from "@/lib/site";

const stats = [
  { value: STATS.brands, label: "Brands on retainer" },
  { value: STATS.revenueUsd, label: "Monthly revenue managed", sub: STATS.revenueInr },
  { value: STATS.adSpendUsd, label: "Monthly ad spend managed", sub: STATS.adSpendInr },
  { value: STATS.founded, label: "Working with sellers since" },
];

const heroMarkets = [
  { name: "Amazon US", sites: "Amazon.com" },
  { name: "Amazon UK & EU", sites: ".co.uk · .de · .fr · .it · .es" },
  { name: "Amazon UAE & Noon", sites: "Amazon.ae · noon.com" },
  { name: "Global Selling", sites: "Indian brands going abroad" },
];

const heroPlans = [
  { name: "Ads management", price: "10% of ad spend" },
  { name: "Growth retainer", price: "$1,500/mo" },
  { name: "Outcome-based", price: "$750/mo + results" },
];

const handled = [
  { icon: Megaphone, label: "Amazon Ads: Sponsored Products, Brands and Display" },
  { icon: FileText, label: "Listings, A+ Content and Brand Store" },
  { icon: Boxes, label: "FBA inventory and shipment planning" },
  { icon: ShieldCheck, label: "Account health and reinstatement" },
  { icon: Target, label: "Pricing, coupons and deals" },
  { icon: BarChart3, label: "Weekly reporting: sales, ACoS, TACoS, stock" },
];

const models = [
  { name: "% of ad spend", text: "For ads-only management." },
  { name: "Flat retainer", text: "For full account management, one or several marketplaces." },
  { name: "Revenue share", text: "For established brands scaling with us." },
  { name: "Outcome-based", text: "A lower base fee, plus a fee only when agreed results are delivered." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="border-b border-border bg-white">
        <div className="container-px mx-auto grid max-w-6xl items-center gap-12 py-16 md:grid-cols-[1.15fr_1fr] md:py-24">
          <div className="animate-[fadeUp_0.6s_ease-out]">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-ice px-3 py-1 text-xs font-medium text-slate-700">
              <Globe2 size={14} /> Amazon US · UK · EU · UAE · Noon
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
              <Link
                href="/contact"
                className="rounded-md bg-amber px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-amber-dark hover:text-white"
              >
                Book a Free Strategy Call
              </Link>
              <Link
                href="/pricing"
                className="rounded-md border border-slate-950 px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-ice"
              >
                See Pricing
              </Link>
            </div>
          </div>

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
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-border bg-white">
        <div className="container-px mx-auto grid max-w-6xl grid-cols-2 gap-8 py-12 md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className="border-l border-border pl-5">
              <div className={`font-heading text-2xl font-bold md:text-3xl ${i % 2 === 0 ? "text-blue" : "text-amber-dark"}`}>
                {s.value}
              </div>
              <div className="mt-1 text-xs text-slate-600 md:text-sm">{s.label}</div>
              {s.sub && <div className="text-xs text-slate-500">{s.sub}</div>}
            </div>
          ))}
        </div>
      </section>

      {/* MARKETS */}
      <section className="border-b border-border bg-white py-20">
        <div className="container-px mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-bold text-slate-950">Markets we manage</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            One team for every marketplace you sell on, with one report across all of them.
          </p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className={`group rounded-xl p-6 ${i === 0 ? "border-2 border-blue bg-ice" : "border border-border hover:border-slate-400"}`}
              >
                <h3 className="font-heading text-base font-bold text-slate-950">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.marketplaces.join(", ")}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-slate-950">
                  Learn more <ArrowUpRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE HANDLE */}
      <section className="border-b border-border bg-ice py-20">
        <div className="container-px mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-bold text-slate-950">What we handle for you</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            End-to-end account work, so you can focus on product and supply.
          </p>
          <div className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
            {handled.map((h) => (
              <div key={h.label} className="flex items-start gap-3">
                <h.icon className="mt-0.5 shrink-0 text-blue" size={22} />
                <span className="text-sm font-semibold text-slate-950">{h.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING MODELS */}
      <section className="border-b border-border bg-white py-20">
        <div className="container-px mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-bold text-slate-950">Pay the way that suits your business</h2>
          <p className="mt-3 max-w-2xl text-slate-600">All prices in US dollars. Ad spend is always paid by you, directly to the marketplace.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {models.map((m) => (
              <div key={m.name} className="rounded-xl border border-border p-6">
                <h3 className="font-heading text-base font-bold text-slate-950">{m.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{m.text}</p>
              </div>
            ))}
          </div>
          <Link
            href="/pricing"
            className="mt-8 inline-block rounded-md bg-amber px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-amber-dark hover:text-white"
          >
            See full pricing
          </Link>
        </div>
      </section>

      {/* TRACK RECORD */}
      <section className="border-b border-border bg-ice py-20">
        <div className="container-px mx-auto max-w-6xl">
          <h2 className="font-heading text-3xl font-bold text-slate-950">Our track record</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Our results so far come from Amazon India (Amazon.in) accounts we manage. The same team
            and methods now serve sellers on Amazon&apos;s global marketplaces.
          </p>
          <Link href="/case-studies" className="mt-6 inline-block text-sm font-semibold text-slate-950 underline underline-offset-4">
            Read the case studies
          </Link>
        </div>
      </section>

      {/* LEAD FORM */}
      <section id="audit" className="bg-white py-20">
        <div className="container-px mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="font-heading text-3xl font-bold text-slate-950">Get a free account audit</h2>
            <p className="mt-3 text-slate-600">
              Tell us where you sell today. We&apos;ll review your account and send back a written
              growth plan, with no obligation.
            </p>
          </div>
          <LeadForm />
        </div>
      </section>
    </>
  );
}
