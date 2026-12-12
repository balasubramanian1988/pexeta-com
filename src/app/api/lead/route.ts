import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";
import { esc, sendChat, sendEmail, sendToCustomer } from "@/lib/notify";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, phone, country, brandUrl, revenueBand, channels } = body ?? {};

  if (!name || !email || !revenueBand || !country) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // Alerts (each skipped if its env var is not set).
  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone || "-"}`,
    `Country: ${country}`,
    `Store: ${brandUrl || "-"}`,
    `Monthly sales: ${revenueBand}`,
    `Marketplaces: ${(channels ?? []).join(", ") || "-"}`,
  ];
  await Promise.all([
    sendEmail(
      `New pexeta.com audit request: ${name} (${country})`,
      `<p>${lines.map(esc).join("<br>")}</p>`,
      email,
    ),
    sendChat(`New pexeta.com audit request\n${lines.join("\n")}`),
  ]);

  const supabase = getSupabaseServerClient();
  if (!supabase) {
    console.warn("[lead] Supabase not configured. Lead payload:", body);
    return NextResponse.json({ ok: true, stored: false });
  }

  // pexeta.com's own table (see supabase/pexeta-com-leads.sql).
  const { error } = await supabase.from("pexeta_com_leads").insert({
    name,
    email,
    phone: phone || null,
    country,
    brand_url: brandUrl || null,
    revenue_band: revenueBand,
    channels: channels ?? [],
    source: "pexeta_com_audit_form",
  });

  if (error) {
    console.error("[lead] Supabase insert failed:", error.message);
    return NextResponse.json({ error: "Failed to save lead" }, { status: 500 });
  }

  await sendConfirmation({ name, email, country, brandUrl, revenueBand, channels });
  return NextResponse.json({ ok: true, stored: true });
}

// Confirmation to the visitor, sent only after the enquiry is saved.
async function sendConfirmation(l: {
  name: string;
  email: string;
  country: string;
  brandUrl?: string;
  revenueBand: string;
  channels?: string[];
}) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(l.email))) return;
  const first = String(l.name).trim().split(/\s+/)[0] || "there";
  const book = "https://www.pexeta.com/book";
  const rows: [string, string][] = [
    ["Name", l.name],
    ["Country", l.country],
    ["Store", l.brandUrl || "-"],
    ["Monthly Amazon sales", l.revenueBand],
    ["Marketplaces", (l.channels ?? []).join(", ") || "-"],
  ];
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#0f172a;max-width:560px">
<p>Hi ${esc(first)},</p>
<p>Thank you for requesting a free Amazon account audit from Pexeta. We have received your details, and we will email you within one business day to set up a call in your time zone.</p>
<p>If you would rather pick a time now, you can book a 30-minute strategy call here:</p>
<p><a href="${book}" style="display:inline-block;background:#f59e0b;color:#0f172a;text-decoration:none;font-weight:bold;padding:10px 18px;border-radius:6px">Book a free strategy call</a></p>
<p style="margin-top:24px;font-weight:bold">What you sent us</p>
<table style="border-collapse:collapse;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#64748b">${esc(k)}</td><td style="padding:4px 0">${esc(v)}</td></tr>`)
    .join("")}</table>
<p style="margin-top:24px">If anything above needs changing, just reply to this email.</p>
<p>Regards,<br>Bala<br>Founder, Pexeta<br><a href="https://www.pexeta.com" style="color:#0f172a">www.pexeta.com</a></p>
</div>`;
  const text = [
    `Hi ${first},`,
    "",
    "Thank you for requesting a free Amazon account audit from Pexeta. We have received your details, and we will email you within one business day to set up a call in your time zone.",
    "",
    `If you would rather pick a time now, book a 30-minute strategy call: ${book}`,
    "",
    "What you sent us:",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "If anything above needs changing, just reply to this email.",
    "",
    "Regards,",
    "Bala",
    "Founder, Pexeta",
    "www.pexeta.com",
  ].join("\n");
  await sendToCustomer(l.email, "We've received your Pexeta audit request", html, text);
}
