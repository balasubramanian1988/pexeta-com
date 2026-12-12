import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import LeadForm from "@/components/LeadForm";
import PhoneLink from "@/components/PhoneLink";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Pexeta for a free Amazon account audit and a growth plan, for sellers on Amazon US, UK, UAE and Noon.",
  alternates: { canonical: "https://www.pexeta.com/contact" },
};

export default function ContactPage() {
  return (
    <section className="py-16">
      <div className="container-px mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
        <div>
          <h1 className="font-heading text-4xl font-extrabold text-slate-950">Get in touch</h1>
          <p className="mt-4 text-slate-600">
            Tell us about your brand and current channels — we&apos;ll email you
            within one business day to set up a call in your time zone.
          </p>
          <p className="mt-3 text-slate-600">
            Prefer to pick a time yourself?{" "}
            <Link href="/book" className="font-semibold text-slate-950 underline">
              Book a free strategy call
            </Link>
            .
          </p>

          <div className="mt-8 space-y-4 text-sm">
            <div className="flex items-center gap-3 text-slate-700">
              <Phone size={18} className="text-slate-400" />
              <PhoneLink source="contact_page" className="hover:text-slate-950 hover:underline" />
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              <Mail size={18} className="text-slate-400" />
              <a href="mailto:bala@pexeta.in" className="hover:text-slate-950 hover:underline">bala@pexeta.in</a>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              <MapPin size={18} className="text-slate-400" />
              <span>No. 1, Kaspapuram Main Road, Kaspapuram, Chennai 600126, India</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-border p-7">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
