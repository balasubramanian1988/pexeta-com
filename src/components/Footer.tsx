import Link from "next/link";
import { CookieSettingsLink } from "@/components/CookieConsent";
import { SERVICES } from "@/lib/services";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-slate-950 text-slate-400">
      <div className="container-px mx-auto max-w-6xl py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="font-heading text-lg font-bold text-white">Pexeta</div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed">
              Amazon growth agency for brands selling in the US, UK and UAE, and for Indian
              exporters going global.
            </p>
            <p className="mt-3 text-sm">
              In India? Visit{" "}
              <a href="https://www.pexeta.in" className="text-white underline underline-offset-2">
                pexeta.in
              </a>
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">Markets</div>
            <ul className="mt-3 space-y-2 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-white">{s.name}</Link>
                </li>
              ))}
              <li><Link href="/shopify" className="hover:text-white">Shopify stores</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">Company</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
              <li><Link href="/case-studies" className="hover:text-white">Case Studies</Link></li>
              <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-semibold text-white">Legal</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
              <li><Link href="/refund-policy" className="hover:text-white">Refund Policy</Link></li>
              <li><CookieSettingsLink className="hover:text-white" /></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-slate-800 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Pexeta. All rights reserved.</span>
          <span>Chennai, India · Serving sellers worldwide</span>
        </div>
      </div>
    </footer>
  );
}
