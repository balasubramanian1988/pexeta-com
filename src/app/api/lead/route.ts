import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";
import { esc, sendChat, sendEmail } from "@/lib/notify";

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

  // Same leads table as pexeta.in; the whatsapp column holds phone or, if none, email.
  const { error } = await supabase.from("leads").insert({
    name,
    whatsapp: phone || email,
    brand_url: [brandUrl, `email: ${email}`, `country: ${country}`].filter(Boolean).join(" | "),
    revenue_band: revenueBand,
    channels: channels ?? [],
    source: "pexeta_com_audit_form",
  });

  if (error) {
    console.error("[lead] Supabase insert failed:", error.message);
    return NextResponse.json({ error: "Failed to save lead" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, stored: true });
}
