// app/llms.txt/route.ts: plain-text summary of the site for AI assistants (llmstxt.org format).
import { SERVICES } from "@/lib/services";
import { ADDRESS, CONTACT_EMAIL, PHONE_DISPLAY, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const lines: string[] = [
    "# Pexeta (pexeta.com)",
    "",
    "> Pexeta is an Amazon growth agency based in Chennai, India, founded in December 2012. pexeta.com serves sellers on Amazon US, UK, EU and UAE and on Noon, and Indian brands selling abroad through Amazon Global Selling. It retains 40+ brands, with about US$500K (₹5 crore+) of monthly revenue and US$110K (₹1.1 crore+) of monthly ad spend under management. Prices are in US dollars.",
    "",
    `Founder: Balasubramanian VA (MBA, IIT Madras). Office: ${ADDRESS}. Phone and WhatsApp: ${PHONE_DISPLAY}. Email: ${CONTACT_EMAIL}.`,
    "",
    "## Markets",
    ...SERVICES.map((s) => `- [${s.name}](${SITE_URL}/services/${s.slug}): ${s.short}`),
    "",
    "## Pricing",
    `- [Pricing](${SITE_URL}/pricing): ads management 10% of ad spend (minimum $600/month); Growth $1,500/month for one marketplace; Multi-marketplace $2,500/month; revenue share 3% of managed revenue (minimum $2,000/month); outcome-based pricing with a $750/month base fee plus fees tied to agreed results. One-time: audit $299, reinstatement from $499, new marketplace launch $999.`,
    "",
    "## Company",
    `- [Case studies](${SITE_URL}/case-studies): results from Amazon India (Amazon.in) accounts`,
    `- [About](${SITE_URL}/about)`,
    `- [Contact](${SITE_URL}/contact)`,
    "",
    "For brands selling in India (Amazon.in, Flipkart, Myntra, quick commerce), see https://www.pexeta.in.",
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
