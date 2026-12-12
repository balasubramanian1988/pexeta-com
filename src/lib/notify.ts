// lib/notify.ts: alerts for new website submissions. Email via Resend's REST API, team alert via a
// Google Chat space webhook. Both are optional: if an env var is missing, that channel is skipped.
// Vercel env: RESEND_API_KEY, NOTIFY_EMAIL (comma-separated, default bala@pexeta.in),
// EMAIL_FROM (default "Pexeta Website <ops@pexeta.in>"), GOOGLE_CHAT_WEBHOOK_URL.

export async function sendEmail(subject: string, html: string, replyTo?: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return console.warn(`[notify] RESEND_API_KEY not set; skipped email "${subject}"`);
  const to = (process.env.NOTIFY_EMAIL || "bala@pexeta.in").split(",").map((s) => s.trim()).filter(Boolean);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || "Pexeta Website <ops@pexeta.in>",
        to,
        subject,
        html,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
    });
    if (!res.ok) console.error("[notify] Resend failed:", res.status, await res.text());
  } catch (err) {
    console.error("[notify] Resend failed:", err);
  }
}

// Email to a website visitor (e.g. an enquiry confirmation). Replies go to CONTACT_EMAIL.
export async function sendToCustomer(to: string, subject: string, html: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return console.warn(`[notify] RESEND_API_KEY not set; skipped customer email "${subject}"`);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM || "Pexeta Website <ops@pexeta.in>",
        to: [to],
        subject,
        html,
        text,
        reply_to: "bala@pexeta.in",
      }),
    });
    if (!res.ok) console.error("[notify] Customer email failed:", res.status, await res.text());
  } catch (err) {
    console.error("[notify] Customer email failed:", err);
  }
}

export async function sendChat(text: string) {
  const url = process.env.GOOGLE_CHAT_WEBHOOK_URL;
  if (!url) return console.warn("[notify] GOOGLE_CHAT_WEBHOOK_URL not set; skipped chat alert");
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: JSON.stringify({ text }),
    });
    if (!res.ok) console.error("[notify] Google Chat failed:", res.status, await res.text());
  } catch (err) {
    console.error("[notify] Google Chat failed:", err);
  }
}

export const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
