"use client";
// components/CookieConsent.tsx: analytics cookies load only after the visitor accepts (UK/EU GDPR and PECR).
import { useEffect, useState } from "react";
import Link from "next/link";

export const CONSENT_KEY = "pexeta_cookie_consent"; // "granted" | "denied"
export const CONSENT_EVENT = "pexeta-consent-change";

export function readConsent(): string | null {
  try {
    return window.localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

function writeConsent(v: "granted" | "denied" | null) {
  try {
    if (v) window.localStorage.setItem(CONSENT_KEY, v);
    else window.localStorage.removeItem(CONSENT_KEY);
  } catch {
    /* storage blocked: choice lasts for this page view only */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: v }));
}

export default function CookieConsent() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!readConsent()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener("pexeta-open-cookie-settings", reopen);
    return () => window.removeEventListener("pexeta-open-cookie-settings", reopen);
  }, []);

  if (!open) return null;

  const choose = (v: "granted" | "denied") => {
    writeConsent(v);
    setOpen(false);
  };

  return (
    <div role="dialog" aria-label="Cookie choices" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-xl border border-border bg-white p-5 shadow-2xl shadow-slate-950/20 md:inset-x-6">
      <p className="text-sm leading-relaxed text-slate-700">
        We&apos;d like to use analytics cookies (Google Analytics and Microsoft Clarity) to see how visitors use
        pexeta.com. They load only if you accept. See our{" "}
        <Link href="/privacy-policy" className="font-semibold text-blue underline">privacy policy</Link>.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button onClick={() => choose("granted")} className="rounded-md bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-900">
          Accept analytics
        </button>
        <button onClick={() => choose("denied")} className="rounded-md border border-slate-950 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-ice">
          Decline
        </button>
      </div>
    </div>
  );
}

export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event("pexeta-open-cookie-settings"))}
    >
      Cookie settings
    </button>
  );
}
