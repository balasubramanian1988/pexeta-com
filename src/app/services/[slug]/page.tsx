import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import LeadForm from "@/components/LeadForm";
import { SERVICES, serviceBySlug } from "@/lib/services";
import { SITE_URL } from "@/lib/site";
import { POSTS } from "@/lib/blog";

const GUIDE_CATEGORIES: Record<string, string[]> = {
  "amazon-us": ["Amazon US", "Amazon Ads"],
  "amazon-uk": ["Amazon UK", "Amazon Ads"],
  "amazon-uae-noon": ["Amazon UAE & Noon"],
  "global-selling-india": ["Global Selling", "Amazon US", "Amazon UK", "Amazon UAE & Noon"],
};

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return {
    title: s.metaTitle,
    description: s.metaDescription,
    alternates: { canonical: `${SITE_URL}/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const cats = GUIDE_CATEGORIES[s.slug] ?? [];
  const guides = POSTS.filter((p) => cats.includes(p.category)).slice(0, 6);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <section className="border-b border-border bg-ice py-16">
        <div className="container-px mx-auto max-w-5xl">
          <div className="text-sm font-semibold text-blue">{s.name}</div>
          <h1 className="mt-2 font-heading text-4xl font-extrabold leading-tight text-slate-950">{s.hero}</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">{s.intro}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {s.marketplaces.map((m) => (
              <span key={m} className="rounded-full border border-border bg-white px-3 py-1 text-xs font-medium text-slate-700">
                {m}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-px mx-auto max-w-5xl">
          <h2 className="font-heading text-2xl font-bold text-slate-950">What we do</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {s.whatWeDo.map((w) => (
              <div key={w.title} className="rounded-xl border border-border p-6">
                <h3 className="font-heading text-base font-bold text-slate-950">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-ice py-16">
        <div className="container-px mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-heading text-2xl font-bold text-slate-950">Who it is for</h2>
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              {s.whoFor.map((w) => (
                <li key={w} className="flex gap-2">
                  <Check size={16} className="mt-0.5 shrink-0 text-emerald" /> {w}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-heading text-2xl font-bold text-slate-950">Pricing</h2>
            <p className="mt-5 text-sm leading-relaxed text-slate-700">
              Ads management at 10% of ad spend, full account management from $1,500 a month, revenue
              share, or outcome-based pricing where most of our fee depends on agreed results.
            </p>
            <Link href="/pricing" className="mt-4 inline-block text-sm font-semibold text-slate-950 underline underline-offset-4">
              See all plans
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-px mx-auto max-w-3xl">
          <h2 className="font-heading text-2xl font-bold text-slate-950">Questions</h2>
          <dl className="mt-6 space-y-6">
            {s.faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-slate-950">{f.q}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-slate-600">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {guides.length > 0 && (
        <section className="border-t border-border bg-ice py-16">
          <div className="container-px mx-auto max-w-3xl">
            <h2 className="font-heading text-2xl font-bold text-slate-950">Guides for this market</h2>
            <ul className="mt-6 space-y-3">
              {guides.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="font-semibold text-blue hover:underline">{p.title}</Link>
                  <p className="mt-1 text-sm text-slate-600">{p.excerpt}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="border-t border-border bg-white py-16">
        <div className="container-px mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="font-heading text-3xl font-bold text-slate-950">Get a free account audit</h2>
            <p className="mt-3 text-slate-600">
              Share your store link and we&apos;ll send back a written review with the first fixes to make.
            </p>
          </div>
          <LeadForm defaultMarketplaces={s.marketplaces} />
        </div>
      </section>
    </>
  );
}
