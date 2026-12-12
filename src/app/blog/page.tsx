// app/blog/page.tsx: pexeta.com blog index.
import type { Metadata } from "next";
import Link from "next/link";
import { POSTS } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog: Selling on Amazon US, UK and UAE",
  description:
    "Practical, sourced guides for brands selling on Amazon US, Amazon UK, Amazon UAE and Noon: tax and compliance basics, ads, listings and account health. By Pexeta.",
  alternates: { canonical: "https://www.pexeta.com/blog" },
  openGraph: {
    title: "Pexeta Blog | Selling on Amazon US, UK and UAE",
    description: "Practical, sourced guides for brands selling on Amazon's global marketplaces.",
    url: "https://www.pexeta.com/blog",
    type: "website",
  },
};

const fmt = (d: string) =>
  new Date(d).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });

export default function BlogIndexPage() {
  return (
    <>
      <section className="border-b border-border bg-ice py-16">
        <div className="container-px mx-auto max-w-6xl">
          <div className="text-xs font-semibold uppercase tracking-widest text-amber-dark">Pexeta insights</div>
          <h1 className="mt-3 font-heading text-4xl font-extrabold text-slate-950">The global Amazon seller blog</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Practical guides for brands selling on Amazon US, UK and UAE and on Noon, with every rule and figure
            linked to its source.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-px mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {POSTS.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="flex flex-col rounded-xl border border-border bg-white p-6 transition-shadow hover:shadow-lg hover:shadow-slate-950/5"
            >
              <div className="text-xs font-semibold uppercase tracking-wider text-blue">{p.category}</div>
              <h2 className="mt-3 font-heading text-lg font-bold leading-snug text-slate-950">{p.title}</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{p.excerpt}</p>
              <div className="mt-5 flex items-center justify-between text-xs text-slate-400">
                <span>{fmt(p.datePublished)} · {p.readMinutes} min read</span>
                <span className="font-semibold text-amber-dark">Read →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
