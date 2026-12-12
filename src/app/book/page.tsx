import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, Clock, Globe, Video } from "lucide-react";

export const metadata: Metadata = {
  title: "Book a Free Strategy Call",
  description:
    "Pick a 30-minute slot with Pexeta's founder to talk through your Amazon US, UK, UAE or Noon account. Times are shown in your own time zone.",
  alternates: { canonical: "https://www.pexeta.com/book" },
};

const BOOKING_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2g1hQubyyq6SC4ar_QgF84Z97V1oalJ6y6vxyhPrVSTuaBDrwecgouJclP2Qx-HODJJusKkReQ?gv=true";

const points = [
  { icon: Clock, text: "30 minutes with Bala, Pexeta's founder" },
  { icon: Globe, text: "Open slots are shown in your own time zone" },
  { icon: Video, text: "Held on Google Meet; the link comes with your confirmation email" },
  { icon: CalendarCheck, text: "Only free slots are shown, so your time is confirmed once you book" },
];

export default function BookPage() {
  return (
    <section className="py-12 md:py-16">
      <div className="container-px mx-auto max-w-5xl">
        <h1 className="font-heading text-3xl font-extrabold text-slate-950 md:text-4xl">
          Book a free strategy call
        </h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          Choose a time that suits you. Bring your store link and the marketplaces you sell on, and
          we&apos;ll talk through where your account stands and what we would work on first.
        </p>

        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {points.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-3 text-sm text-slate-700">
              <Icon size={18} className="mt-0.5 shrink-0 text-amber-dark" />
              <span>{text}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 overflow-hidden rounded-xl border border-border bg-white">
          <iframe
            src={BOOKING_URL}
            title="Book a free strategy call with Pexeta"
            className="block h-[720px] w-full border-0 md:h-[640px]"
            loading="lazy"
          />
        </div>

        <p className="mt-4 text-sm text-slate-500">
          Calendar not loading?{" "}
          <a href={BOOKING_URL.replace("?gv=true", "")} target="_blank" rel="noopener noreferrer" className="font-medium text-slate-950 underline">
            Open the booking page in a new tab
          </a>
          , or{" "}
          <Link href="/contact" className="font-medium text-slate-950 underline">
            send us a message
          </Link>{" "}
          instead.
        </p>
      </div>
    </section>
  );
}
