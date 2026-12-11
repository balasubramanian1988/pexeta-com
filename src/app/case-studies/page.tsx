import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Amazon growth results from brands Pexeta manages on Amazon India (Amazon.in): revenue growth, ROAS and TACoS improvements.",
  alternates: { canonical: "https://www.pexeta.com/case-studies" },
};

const studies = [
  {
    category: "Beauty & Personal Care",
    channel: "Amazon.in (India)",
    headline: "₹3L to ₹22L (about $3,200 to $23,000) monthly revenue in 120 days",
    metrics: [
      { label: "Revenue growth", value: "7.3x" },
      { label: "ROAS", value: "4.2x" },
      { label: "Timeline", value: "120 days" },
    ],
    summary:
      "A relaunch of core listings paired with a restructured PPC account — moving spend off broad match and into defensible exact-match and DSP retargeting — took this brand from an under-optimized catalog to a top performer in its subcategory.",
  },
  {
    category: "Home & Kitchen",
    channel: "Amazon.in (India)",
    headline: "TACoS cut from 28% to 14% while revenue doubled",
    metrics: [
      { label: "Revenue", value: "₹35L/mo (about $37,000)" },
      { label: "TACoS", value: "28% → 14%" },
      { label: "Result", value: "2x growth" },
    ],
    summary:
      "The account was spending efficiently on a narrow set of keywords but leaving organic rank on the table. A content and indexing overhaul, combined with tighter bid automation, let ad spend grow slower than revenue.",
  },
  {
    category: "Apparel",
    channel: "Myntra & Amazon.in (India)",
    headline: "₹40L+ (about $42,000) combined GMV from an omnichannel rollout",
    metrics: [
      { label: "Combined GMV", value: "₹40L+" },
      { label: "Channels", value: "2" },
      { label: "Approach", value: "Omnichannel" },
    ],
    summary:
      "Rather than treating Myntra as an afterthought to Amazon, we ran a coordinated catalog and promotional calendar across both — timing markdowns and ad pushes to each platform's own traffic cycles.",
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <section className="border-b border-border bg-ice py-16">
        <div className="container-px mx-auto max-w-4xl">
          <h1 className="font-heading text-4xl font-extrabold text-slate-950">Case studies</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            These results come from brands we manage on Amazon India (Amazon.in). Rupee figures are
            shown with approximate US dollar values (at about ₹95 per US$). As we deliver results on
            Amazon&apos;s global marketplaces, we&apos;ll add them here.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-px mx-auto max-w-4xl space-y-6">
          {studies.map((s) => (
            <div key={s.headline} className="rounded-xl border border-border p-7">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
                <span className="rounded-full bg-ice-dim px-2.5 py-1">{s.category}</span>
                <span className="rounded-full bg-ice-dim px-2.5 py-1">{s.channel}</span>
              </div>
              <h2 className="mt-4 font-heading text-xl font-bold text-slate-950">{s.headline}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.summary}</p>
              <div className="mt-5 flex flex-wrap gap-6 border-t border-border pt-5">
                {s.metrics.map((m) => (
                  <div key={m.label}>
                    <div className="font-heading text-lg font-bold text-slate-950">{m.value}</div>
                    <div className="text-xs text-slate-600">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-ice py-16 text-center">
        <div className="container-px mx-auto max-w-2xl">
          <h2 className="font-heading text-2xl font-bold text-slate-950">Want results like this for your brand?</h2>
          <Link href="/contact" className="mt-6 inline-block rounded-md bg-amber px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-amber-dark hover:text-white">
            Book a Free Strategy Call
          </Link>
        </div>
      </section>
    </>
  );
}
