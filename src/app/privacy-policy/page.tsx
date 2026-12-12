import type { Metadata } from "next";
import { ADDRESS, CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Pexeta collects and uses personal data on pexeta.com: what we collect, why, the legal basis under UK and EU GDPR, who we share it with, transfers outside the UK and EU, how long we keep it, cookies, and your rights.",
  alternates: { canonical: "https://www.pexeta.com/privacy-policy" },
  robots: { index: true, follow: true },
};

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-heading text-lg font-bold text-slate-950">{children}</h2>
);

export default function PrivacyPolicyPage() {
  return (
    <section className="py-16">
      <div className="container-px mx-auto max-w-3xl">
        <h1 className="font-heading text-3xl font-extrabold text-slate-950">Privacy Policy</h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: December 12, 2026</p>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-700">
          <p>
            This policy explains how Pexeta (&quot;we&quot;, &quot;us&quot;) collects and uses personal data
            when you visit pexeta.com or contact us through it. It is written to meet the UK General Data
            Protection Regulation (UK GDPR), the EU General Data Protection Regulation (EU GDPR) and the UK
            Privacy and Electronic Communications Regulations (PECR), and to explain the choices available to
            visitors from the United States and other countries.
          </p>

          <div>
            <H>1. Who we are</H>
            <p className="mt-2">
              Pexeta is the data controller for the personal data described in this policy. Our address is{" "}
              {ADDRESS}. For any privacy question or request, email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue underline">{CONTACT_EMAIL}</a>.
            </p>
          </div>

          <div>
            <H>2. What we collect</H>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                <strong>Audit and contact forms:</strong> your name, work email, phone or WhatsApp number (optional),
                country, brand or store URL, monthly sales range and the marketplaces you sell on or plan to sell on.
              </li>
              <li>
                <strong>Messages:</strong> anything you send us by email, phone or WhatsApp, and our replies.
              </li>
              <li>
                <strong>Website usage:</strong> only if you accept analytics cookies, pages visited, device and browser
                type, approximate location from your IP address, and how you use pages, through Google Analytics and
                Microsoft Clarity.
              </li>
              <li>
                <strong>Technical logs:</strong> our hosting provider records standard server data, such as IP address
                and request time, to deliver and secure the website.
              </li>
            </ul>
            <p className="mt-2">
              We do not ask for, and ask you not to send through the website, payment card details, account passwords
              or special category data (such as health information).
            </p>
          </div>

          <div>
            <H>3. Why we use it, and our legal basis</H>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-300 text-slate-950">
                    <th className="py-2 pr-4 font-semibold">Purpose</th>
                    <th className="py-2 font-semibold">Legal basis (UK and EU GDPR)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr><td className="py-2 pr-4">Replying to your enquiry and preparing the audit you asked for</td><td className="py-2">Steps you asked us to take before entering a contract (Article 6(1)(b)), or our legitimate interest in answering business enquiries (Article 6(1)(f))</td></tr>
                  <tr><td className="py-2 pr-4">Following up about our services after an enquiry</td><td className="py-2">Legitimate interests (Article 6(1)(f)). You can object at any time and we will stop</td></tr>
                  <tr><td className="py-2 pr-4">Delivering services to clients and invoicing</td><td className="py-2">Performance of a contract (Article 6(1)(b)) and legal obligations such as tax records (Article 6(1)(c))</td></tr>
                  <tr><td className="py-2 pr-4">Analytics cookies (Google Analytics, Microsoft Clarity)</td><td className="py-2">Your consent (Article 6(1)(a) and PECR), which you can withdraw at any time</td></tr>
                  <tr><td className="py-2 pr-4">Keeping the website secure and working</td><td className="py-2">Legitimate interests (Article 6(1)(f))</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3">
              We do not sell personal data, we do not use it for automated decisions that have legal or similarly
              significant effects on you, and we do not show advertising on pexeta.com.
            </p>
          </div>

          <div>
            <H>4. Who we share it with</H>
            <p className="mt-2">
              Only our own team and the service providers that help us run the website and handle enquiries, who
              process the data on our instructions:
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li><strong>Vercel</strong>, website hosting</li>
              <li><strong>Supabase</strong>, database where form submissions are stored</li>
              <li><strong>Resend</strong>, email delivery of enquiry notifications</li>
              <li><strong>Google</strong>, Google Chat for internal enquiry alerts, and Google Analytics if you accept analytics cookies</li>
              <li><strong>Microsoft</strong>, Clarity, if you accept analytics cookies</li>
              <li><strong>Meta</strong>, WhatsApp, if you choose to message us there</li>
            </ul>
            <p className="mt-2">
              We may also disclose data where the law requires it, or to protect our rights in a dispute.
            </p>
          </div>

          <div>
            <H>5. Transfers outside the UK and the EU</H>
            <p className="mt-2">
              Pexeta&apos;s team is based in India, and some of our service providers process data in the United
              States and other countries. When personal data from the UK or the European Economic Area is transferred
              to a country without an adequacy decision, we rely on appropriate safeguards, such as the European
              Commission&apos;s standard contractual clauses and the UK International Data Transfer Addendum, included
              in our providers&apos; data processing terms. You can ask us for more detail on the safeguards used.
            </p>
          </div>

          <div>
            <H>6. How long we keep it</H>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li><strong>Enquiries that don&apos;t become clients:</strong> up to 24 months after our last contact, then deleted.</li>
              <li><strong>Client records:</strong> for the length of the engagement and as long afterwards as tax and accounting law requires.</li>
              <li><strong>Analytics data:</strong> as set in Google Analytics and Microsoft Clarity, no longer than 14 months.</li>
            </ul>
            <p className="mt-2">If you ask us to delete your data sooner, we will, unless the law requires us to keep it.</p>
          </div>

          <div>
            <H>7. Cookies</H>
            <p className="mt-2">
              pexeta.com uses analytics cookies from Google Analytics and Microsoft Clarity only after you accept them
              in the cookie banner. If you decline, these tools do not load. The website itself works without them. You
              can change your choice at any time with the &quot;Cookie settings&quot; link in the footer, and you can also
              block or delete cookies in your browser settings.
            </p>
          </div>

          <div>
            <H>8. Your rights</H>
            <p className="mt-2">If you are in the UK or the EU, you have the right to:</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>ask for a copy of the personal data we hold about you (access)</li>
              <li>have inaccurate data corrected (rectification)</li>
              <li>have your data deleted (erasure)</li>
              <li>ask us to limit how we use it (restriction)</li>
              <li>receive data you gave us in a reusable format (portability)</li>
              <li>object to our use of it based on legitimate interests, including follow-up about our services</li>
              <li>withdraw consent at any time, where we rely on consent</li>
            </ul>
            <p className="mt-2">
              To use any of these rights, email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue underline">{CONTACT_EMAIL}</a>. We will reply
              within one month, and may ask you to confirm your identity first. There is no charge.
            </p>
            <p className="mt-2">
              If you are unhappy with how we have handled your data, please tell us first so we can try to put it
              right. You also have the right to complain to the UK Information Commissioner&apos;s Office (ico.org.uk)
              or to the data protection authority in the EU country where you live or work.
            </p>
            <p className="mt-2">
              <strong>Visitors from the United States and elsewhere:</strong> you can make the same requests to access,
              correct or delete your data, and we will handle them the same way. We do not sell or share personal data
              for cross-context behavioural advertising.
            </p>
          </div>

          <div>
            <H>9. Security</H>
            <p className="mt-2">
              Form data is sent over encrypted connections (HTTPS) and stored in a database that only our team can
              access. No method of transmission or storage is completely secure, but we take reasonable steps to
              protect your data.
            </p>
          </div>

          <div>
            <H>10. Children</H>
            <p className="mt-2">
              pexeta.com is a business service and is not meant for anyone under 18. We do not knowingly collect data
              from children.
            </p>
          </div>

          <div>
            <H>11. Changes to this policy</H>
            <p className="mt-2">
              We will post any changes on this page and update the date at the top.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
