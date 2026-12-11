import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Amazon agency pricing in USD: ads management at 10% of ad spend, full account management from $1,500/month, revenue share, or outcome-based pricing tied to agreed results.",
  alternates: { canonical: "https://www.pexeta.com/pricing" },
};

const plans = [
  {
    name: "Ads Management",
    price: "10% of ad spend",
    note: "Minimum $600/month",
    for: "Brands that only need Amazon Ads managed",
    items: [
      "Sponsored Products, Brands and Display",
      "Campaign structure, bids and budgets",
      "Search term and keyword harvesting",
      "Weekly ad performance report",
      "One marketplace",
    ],
  },
  {
    name: "Growth",
    price: "$1,500/month",
    note: "One marketplace",
    for: "Brands that want the whole account run for them",
    featured: true,
    items: [
      "Everything in Ads Management",
      "Listings, A+ Content and Brand Store",
      "Account health and seller support cases",
      "FBA inventory and shipment planning",
      "Weekly report and monthly review call",
    ],
  },
  {
    name: "Multi-marketplace",
    price: "$2,500/month",
    note: "Two to three marketplaces",
    for: "Brands selling in several countries",
    items: [
      "Everything in Growth, across 2–3 marketplaces",
      "e.g. Amazon US + UK, or Amazon.ae + Noon",
      "Listings adapted for each marketplace",
      "One combined report across marketplaces",
    ],
  },
  {
    name: "Revenue Share",
    price: "3% of managed revenue",
    note: "Minimum $2,000/month",
    for: "Established brands scaling with us",
    items: [
      "Full account management as in Growth",
      "Our fee moves with your sales",
      "Revenue measured from your Seller Central reports",
    ],
  },
];

const outcomeExamples = [
  {
    outcome: "Sales growth",
    measure: "Monthly sales above an agreed baseline (e.g. your average of the last 3 months)",
    fee: "8% of the sales above the baseline",
  },
  {
    outcome: "Advertising efficiency",
    measure: "TACoS (ad spend ÷ total sales) brought to an agreed target",
    fee: "A fixed bonus for each month the target is met",
  },
  {
    outcome: "New marketplace live",
    measure: "Account approved, listings live and first sales on the new marketplace",
    fee: "A fixed fee paid on reaching each milestone",
  },
];

const projects = [
  { name: "Account audit", price: "$299", text: "A written review of your listings, ads and account health, with a prioritised fix list." },
  { name: "Account reinstatement", price: "from $499", text: "Plan of action and appeal for a suspended account or deactivated listings." },
  { name: "New marketplace launch", price: "$999", text: "Account setup, brand registry, listings and first ad campaigns on a new marketplace." },
];

const faqs = [
  {
    q: "What is outcome-based pricing?",
    a: "You pay a lower monthly base fee, and the rest of our fee only when results we agree on at the start are delivered, such as sales above a baseline or a TACoS target. The outcomes, how they are measured and the fee for each are written into the agreement before work begins.",
  },
  {
    q: "Is ad spend included in the fee?",
    a: "No. Ad spend is paid by you directly to Amazon or Noon from your own ad account, so you keep full control and visibility. Our fee covers management only.",
  },
  {
    q: "Is there a minimum term?",
    a: "Monthly plans have a 3-month minimum, then continue month to month with 30 days' notice. Outcome-based plans have a 6-month minimum, because results need time to be measured fairly.",
  },
  {
    q: "Which currency do you invoice in?",
    a: "International clients are invoiced in US dollars. Indian businesses are quoted and invoiced in Indian rupees.",
  },
  {
    q: "Can I switch plans later?",
    a: "Yes. Many brands start on a retainer and move to revenue share or outcome-based pricing once there is a baseline to measure against.",
  },
];

export default function PricingPage() {
  return (
    <>
      <section className="border-b border-border bg-ice py-16">
        <div className="container-px mx-auto max-w-5xl">
          <h1 className="font-heading text-4xl font-extrabold text-slate-950">Pricing</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Clear prices in US dollars. Choose a monthly plan, a revenue share, or outcome-based
            pricing where most of our fee depends on results.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-px mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-4">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col rounded-xl bg-white p-6 ${p.featured ? "border-2 border-blue" : "border border-border"}`}
            >
              <h2 className="font-heading text-lg font-bold text-slate-950">{p.name}</h2>
              <p className="mt-1 text-xs text-slate-600">{p.for}</p>
              <div className="mt-4 font-heading text-2xl font-extrabold text-slate-950">{p.price}</div>
              <div className="text-xs text-slate-600">{p.note}</div>
              <ul className="mt-5 space-y-2 text-sm text-slate-700">
                {p.items.map((i) => (
                  <li key={i} className="flex gap-2">
                    <Check size={16} className="mt-0.5 shrink-0 text-emerald" /> {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="outcome-based" className="border-y border-border bg-ice py-16">
        <div className="container-px mx-auto max-w-5xl">
          <h2 className="font-heading text-3xl font-bold text-slate-950">Outcome-based pricing</h2>
          <p className="mt-3 max-w-3xl text-slate-600">
            Pay a base fee of <strong>$750/month</strong>, and the rest only when we deliver results agreed
            at the start. We set a baseline from your Seller Central data, agree the outcomes and how each
            is measured, and put the fee for each in the agreement.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-300 text-slate-950">
                  <th className="py-3 pr-4 font-semibold">Outcome</th>
                  <th className="py-3 pr-4 font-semibold">How it is measured</th>
                  <th className="py-3 font-semibold">Our fee</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                {outcomeExamples.map((o) => (
                  <tr key={o.outcome} className="border-b border-border align-top">
                    <td className="py-3 pr-4 font-semibold text-slate-950">{o.outcome}</td>
                    <td className="py-3 pr-4">{o.measure}</td>
                    <td className="py-3">{o.fee}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-slate-600">
            Example: with a baseline of $40,000/month, a month of $55,000 in sales means a fee of 8% × $15,000 = $1,200
            on top of the base fee. A month at or below the baseline costs only the base fee.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-px mx-auto max-w-5xl">
          <h2 className="font-heading text-2xl font-bold text-slate-950">One-time projects</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {projects.map((p) => (
              <div key={p.name} className="rounded-xl border border-border p-6">
                <div className="font-heading text-base font-bold text-slate-950">{p.name}</div>
                <div className="mt-1 font-heading text-xl font-extrabold text-blue">{p.price}</div>
                <p className="mt-2 text-sm text-slate-600">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-16">
        <div className="container-px mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-slate-950">Frequently asked questions</h2>
          <dl className="mt-6 space-y-6">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-slate-950">{f.q}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate-600">{f.a}</dd>
              </div>
            ))}
          </dl>
          <Link
            href="/contact"
            className="mt-10 inline-block rounded-md bg-amber px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-amber-dark hover:text-white"
          >
            Get a free audit and a quote
          </Link>
        </div>
      </section>
    </>
  );
}
