import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Shopify Store Setup, Migration & Management",
  description:
    "Shopify store builds, migrations and monthly management from a Shopify Partner. Store launch from $1,500, migration from $2,500, management $750/month. Run alongside your Amazon account.",
  alternates: { canonical: "https://www.pexeta.com/shopify" },
};

const packages = [
  {
    name: "Store Launch",
    price: "$1,500",
    note: "One-time · live in about 3 weeks",
    for: "Brands opening their first Shopify store",
    items: [
      "Theme set up and styled to your brand",
      "Up to 50 products loaded with images and descriptions",
      "Payments, shipping rates and taxes configured",
      "Basic SEO: page titles, descriptions and redirects",
      "Google Analytics and Meta pixel installed",
    ],
  },
  {
    name: "Growth Build",
    price: "$3,500",
    note: "One-time · live in about 5 weeks",
    for: "Brands with a larger catalogue or more custom needs",
    featured: true,
    items: [
      "Everything in Store Launch",
      "Custom page sections and landing pages",
      "Up to 300 products",
      "Reviews, email capture and WhatsApp chat",
      "Catalogue kept in step with your Amazon listings",
    ],
  },
  {
    name: "Migration",
    price: "from $2,500",
    note: "One-time · quoted on catalogue size",
    for: "Brands moving from WooCommerce, Wix, Magento or a custom site",
    items: [
      "Products, customers and order history moved",
      "URL redirects to keep your search rankings",
      "Theme rebuilt on Shopify",
      "Test orders checked before switch-over",
    ],
  },
  {
    name: "Monthly Management",
    price: "$750/month",
    note: "3-month minimum",
    for: "Brands that want the store run for them",
    items: [
      "Product, offer and collection updates",
      "Conversion tests on product and checkout pages",
      "App reviews and theme upkeep",
      "Monthly report and review call",
      "Ads management available at a % of ad spend",
    ],
  },
];

const whyBoth = [
  {
    title: "One team for Amazon and your own store",
    text: "Pricing, stock and promotions planned together, so the two channels support each other instead of competing.",
  },
  {
    title: "Your own customer data",
    text: "On Amazon the customer belongs to Amazon. On Shopify you keep the email, the order history and the relationship.",
  },
  {
    title: "Content made once, used twice",
    text: "The images, copy and A+ content we build for Amazon are reused on your store, so the store launches faster.",
  },
];

const faqs = [
  {
    q: "Are you a Shopify Partner?",
    a: "Yes. Pexeta is a registered Shopify Partner. We build your store in our partner account and transfer full ownership to you, so the store, its data and its billing are yours.",
  },
  {
    q: "Is the Shopify subscription included in your price?",
    a: "No. You pay Shopify directly for your plan and any paid apps or themes. Our fee covers the build and management work.",
  },
  {
    q: "Can I see stores you have built?",
    a: "Yes. Ask us for our portfolio of client stores and concept stores when you book a call.",
  },
  {
    q: "Do you work with brands outside India?",
    a: "Yes. We work with brands in the US, UK and UAE, and with Indian brands selling abroad. Calls are scheduled in your time zone.",
  },
  {
    q: "What happens after the store goes live?",
    a: "You can run it yourself, with a handover session, or move to Monthly Management and have us run it for you.",
  },
];

export default function ShopifyPage() {
  return (
    <>
      <section className="border-b border-border bg-ice py-16">
        <div className="container-px mx-auto max-w-5xl">
          <div className="text-sm font-semibold uppercase tracking-wide text-amber-dark">Shopify Partner</div>
          <h1 className="mt-2 font-heading text-4xl font-extrabold text-slate-950 md:text-5xl">
            Your own Shopify store, run alongside Amazon.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            We build, migrate and manage Shopify stores for brands that already sell on Amazon, or
            want to. Fixed prices in US dollars, and one team for both channels.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/book" className="rounded-md bg-amber px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-amber-dark hover:text-white">
              Book a Free Strategy Call
            </Link>
            <Link href="/contact" className="rounded-md border border-slate-950 px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-white">
              Ask for a quote
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-px mx-auto max-w-6xl">
          <h2 className="font-heading text-2xl font-bold text-slate-950">Packages</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {packages.map((p) => (
              <div
                key={p.name}
                className={`flex flex-col rounded-xl border p-6 ${p.featured ? "border-amber shadow-lg shadow-amber/10" : "border-border"}`}
              >
                <div className="font-heading text-lg font-bold text-slate-950">{p.name}</div>
                <div className="mt-3 font-heading text-3xl font-extrabold text-slate-950">{p.price}</div>
                <div className="mt-1 text-xs text-slate-500">{p.note}</div>
                <p className="mt-4 text-sm text-slate-600">{p.for}</p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  {p.items.map((i) => (
                    <li key={i} className="flex gap-2">
                      <Check size={16} className="mt-0.5 shrink-0 text-amber-dark" />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-500">
            Prices exclude your Shopify plan, paid apps and paid themes, which you pay to Shopify or
            the app maker directly.
          </p>
        </div>
      </section>

      <section className="border-t border-border bg-ice py-16">
        <div className="container-px mx-auto max-w-6xl">
          <h2 className="font-heading text-2xl font-bold text-slate-950">Why run Amazon and Shopify together</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {whyBoth.map((w) => (
              <div key={w.title} className="rounded-xl border border-border bg-white p-6">
                <div className="font-semibold text-slate-950">{w.title}</div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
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
        </div>
      </section>

      <section className="border-t border-border bg-slate-950 py-16 text-center text-white">
        <div className="container-px mx-auto max-w-2xl">
          <h2 className="font-heading text-2xl font-bold">Planning a Shopify store?</h2>
          <p className="mt-3 text-slate-300">Tell us about your brand and we&apos;ll suggest the right package.</p>
          <Link href="/book" className="mt-6 inline-block rounded-md bg-amber px-6 py-3.5 text-sm font-semibold text-slate-950 hover:bg-amber-dark hover:text-white">
            Book a Free Strategy Call
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />
    </>
  );
}
