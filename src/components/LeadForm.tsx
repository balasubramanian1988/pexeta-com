"use client";

import { useState } from "react";
import { trackLead } from "@/lib/track";

const revenueBands = ["Not selling yet", "Under $10K", "$10K – $50K", "$50K – $250K", "$250K+"];
const marketplaces = [
  "Amazon.com",
  "Amazon.co.uk",
  "Amazon EU marketplaces",
  "Amazon.ae",
  "noon.com",
  "Amazon.in",
  "Other",
];

type Status = "idle" | "submitting" | "success" | "error";

const inputCls =
  "w-full rounded-md border border-border px-3.5 py-2.5 text-sm text-slate-950 outline-none focus:border-blue";

export default function LeadForm({ defaultMarketplaces = [] }: { defaultMarketplaces?: string[] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [selected, setSelected] = useState<string[]>(defaultMarketplaces.filter((m) => marketplaces.includes(m)));

  function toggle(c: string) {
    setSelected((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const form = e.currentTarget;
    const get = (n: string) => (form.elements.namedItem(n) as HTMLInputElement | HTMLSelectElement).value;
    const data = {
      name: get("name"),
      email: get("email"),
      phone: get("phone"),
      country: get("country"),
      brandUrl: get("brandUrl"),
      revenueBand: get("revenueBand"),
      channels: selected,
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      trackLead({ form: "audit_request", revenue_band: data.revenueBand, channels: data.channels.join(",") });
      setStatus("success");
      form.reset();
      setSelected([]);
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-lg border border-emerald/30 bg-emerald/5 p-6 text-center">
        <p className="font-semibold text-slate-950">Request received.</p>
        <p className="mt-1 text-sm text-slate-600">We&apos;ll email you within one business day to schedule your audit.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-800">Name</label>
          <input id="name" name="name" required type="text" className={inputCls} placeholder="Your full name" />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-800">Work email</label>
          <input id="email" name="email" required type="email" className={inputCls} placeholder="you@brand.com" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-slate-800">
            Phone / WhatsApp <span className="font-normal text-slate-500">(optional)</span>
          </label>
          <input id="phone" name="phone" type="tel" className={inputCls} placeholder="+1 555 000 0000" />
        </div>
        <div>
          <label htmlFor="country" className="mb-1.5 block text-sm font-medium text-slate-800">Country</label>
          <input id="country" name="country" required type="text" className={inputCls} placeholder="e.g. United States" />
        </div>
      </div>

      <div>
        <label htmlFor="brandUrl" className="mb-1.5 block text-sm font-medium text-slate-800">Brand or store URL</label>
        <input id="brandUrl" name="brandUrl" type="text" className={inputCls} placeholder="amazon.com/stores/yourbrand or your website" />
      </div>

      <div>
        <label htmlFor="revenueBand" className="mb-1.5 block text-sm font-medium text-slate-800">Monthly Amazon sales (USD)</label>
        <select id="revenueBand" name="revenueBand" required className={`${inputCls} bg-white`}>
          <option value="">Select a range</option>
          {revenueBands.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      <div>
        <span className="mb-1.5 block text-sm font-medium text-slate-800">Where you sell, or want to</span>
        <div className="flex flex-wrap gap-2">
          {marketplaces.map((c) => (
            <button
              type="button"
              key={c}
              onClick={() => toggle(c)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                selected.includes(c)
                  ? "border-slate-950 bg-slate-950 text-white"
                  : "border-border text-slate-600 hover:border-slate-400"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-md bg-amber px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-dark hover:text-white disabled:opacity-60"
      >
        {status === "submitting" ? "Submitting…" : "Get My Free Account Audit"}
      </button>

      {status === "error" && (
        <p className="text-sm text-red-600">Something went wrong. Please try again, or email bala@pexeta.in.</p>
      )}
    </form>
  );
}
