"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { SERVICES } from "@/lib/services";

const serviceLinks = SERVICES.map((s) => ({ href: `/services/${s.slug}`, label: s.name, sub: s.short }));

const navLinks = [
  { href: "/shopify", label: "Shopify" },
  { href: "/pricing", label: "Pricing" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About Us" },
];

export default function Header() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/90 backdrop-blur">
      <div className="container-px mx-auto flex h-16 max-w-6xl items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image src="/pexeta-logo.png" alt="Pexeta" width={130} height={46} priority className="h-9 w-auto md:h-10" />
        </Link>

        <nav className="hidden items-center gap-8 whitespace-nowrap lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button className="flex items-center gap-1 text-[15px] font-medium text-slate-800 hover:text-slate-950">
              Markets <ChevronDown size={16} />
            </button>
            {servicesOpen && (
              <div className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3">
                <div className="rounded-lg border border-border bg-white p-2 shadow-lg shadow-slate-950/5">
                  {serviceLinks.map((s) => (
                    <Link key={s.href} href={s.href} className="block rounded-md px-3 py-2.5 hover:bg-ice">
                      <div className="text-sm font-semibold text-slate-950">{s.label}</div>
                      <div className="text-xs text-slate-600">{s.sub}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-[15px] font-medium text-slate-800 hover:text-slate-950">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="rounded-md bg-amber px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-dark hover:text-white"
          >
            Get a Free Audit
          </Link>
        </div>

        <button className="lg:hidden" aria-label="Toggle menu" onClick={() => setMobileOpen((v) => !v)}>
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border bg-white lg:hidden">
          <div className="container-px mx-auto flex flex-col gap-1 py-3">
            {serviceLinks.map((s) => (
              <Link key={s.href} href={s.href} className="py-2 text-slate-800" onClick={() => setMobileOpen(false)}>
                {s.label}
              </Link>
            ))}
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="py-2 text-slate-800" onClick={() => setMobileOpen(false)}>
                {l.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="mt-2 rounded-md bg-amber px-4 py-2.5 text-center text-sm font-semibold text-slate-950"
              onClick={() => setMobileOpen(false)}
            >
              Get a Free Audit
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
