import { consultationBookingUrl, GOOGLE_CALENDAR_EMBED_URL, resolveConsultationBooking } from "@/lib/consultation-booking";

export function SchedulePage({ calendarEmbedUrl }: { calendarEmbedUrl?: string } = {}) {
  const resolved = resolveConsultationBooking(calendarEmbedUrl ?? process.env);
  const booking = resolved.mode === "embed" ? resolved : { ...resolved, mode: "embed", embedUrl: GOOGLE_CALENDAR_EMBED_URL };

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-6 py-16">
      <p className="text-sm uppercase tracking-widest text-[#7a6841]">CeremonyVerse · Consultation</p>
      <h1 className="font-serif text-4xl">Book 30 minutes with Mini</h1>
      <p className="max-w-3xl leading-7 text-[#4d403a]">
        Your first call is free — no payment or contract. Bring your dates, destination ideas, and the one question you want to discuss.{" "}
        <span className="font-semibold text-[#1f1f1f]">Replies within 24 hours.</span>
      </p>

      {/* First visible: hours, timezone, response, what happens — plus primary direct link before embed */}
      <section className="rounded-2xl border border-[#e6dfd5] bg-white p-6 sm:p-7">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">Consultation hours & timezone</p>
            <p className="mt-2 text-sm font-semibold text-[#1f1f1f]">Mon–Fri after 5:00 PM ET · Sat–Sun after 12:00 PM ET</p>
            <p className="mt-1 text-sm leading-6 text-[#4d403a]">All times shown in Eastern Time. If you need a different time, email or WhatsApp — we’ll open a time that works for your family.</p>
            <p className="mt-3 text-sm leading-6 text-[#4d403a]">
              <span className="font-semibold">Expected response:</span> within 24 hours at{" "}
              <a href="mailto:bhamini@ceremonyverse.com" className="font-semibold text-[#7a6841] underline">bhamini@ceremonyverse.com</a> and{" "}
              <a href="https://wa.me/12153419990" className="font-semibold text-[#7a6841] underline">WhatsApp +1 (215) 341-9990</a>.
            </p>
          </div>
          <div className="rounded-2xl border border-[#f4eee4] bg-[#faf8f5] p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">What happens after you book</p>
            <ol className="mt-3 space-y-2 text-sm leading-6 text-[#4d403a]">
              <li><span className="font-semibold text-[#1f1f1f]">1. Instant confirmation</span> — Google Calendar sends your invite + video link.</li>
              <li><span className="font-semibold text-[#1f1f1f]">2. We prepare</span> — Mini reviews your destination, dates, guest count, and notes before the call.</li>
              <li><span className="font-semibold text-[#1f1f1f]">3. 30-minute call</span> — you leave with a clear next step (free tools, $300 written plan, or planning package).</li>
            </ol>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={booking.directUrl || booking.embedUrl || consultationBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#7a6841] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#6b5a36]"
          >
            Open full booking page — fastest, works if calendar below is blank
          </a>
          <p className="text-xs leading-5 text-[#6a5b52]">Same Google Calendar — opens in a new tab. No account required.</p>
        </div>
        <p className="mt-3 text-xs leading-5 text-[#6a5b52]">
          If the embedded calendar below is empty, gives an error, or shows few times, use the button above — it’s the same calendar, more reliable on mobile. You can also{" "}
          <a href="mailto:bhamini@ceremonyverse.com" className="font-semibold text-[#7a6841] underline">email bhamini@ceremonyverse.com</a>.
        </p>
      </section>

      {booking.mode === "embed" && booking.embedUrl ? (
        <section className="space-y-3">
          <div className="mx-auto w-full max-w-[950px] overflow-hidden rounded-2xl border border-[#e6dfd5] bg-white p-3">
            <p className="px-2 py-2 text-xs leading-5 text-[#6a5b52]">
              Loading calendar… If it stays blank for more than a few seconds,{" "}
              <a href={booking.directUrl || booking.embedUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#7a6841] underline">open the full booking page</a>{" "}
              instead — you’ll see the same times, faster.
            </p>
            <iframe
              src={booking.embedUrl}
              title="Schedule a free 30-minute consultation with Mini"
              className="min-h-[760px] h-[720px] w-full rounded-xl border border-[#e6dfd5] bg-white md:min-h-[680px] sm:h-[800px]"
              loading="eager"
            />
            <noscript>
              <p className="p-4 text-sm leading-6 text-[#4d403a]">
                JavaScript is disabled —{" "}
                <a href={booking.directUrl || consultationBookingUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#7a6841] underline">open the booking calendar directly</a>.
              </p>
            </noscript>
          </div>
          <p className="text-sm leading-6 text-[#4d403a]">
            Still not seeing times?{" "}
            <a href={booking.directUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#7a6841] underline">
              Open the scheduling calendar directly
            </a>{" "}
            or{" "}
            <a href={consultationBookingUrl} className="font-semibold text-[#7a6841] underline">
              choose a time on Google Calendar
            </a>
            . You can also <a href="mailto:bhamini@ceremonyverse.com" className="font-semibold text-[#7a6841] underline">email us</a> with your preferred times — replies within 24 hours.
          </p>
        </section>
      ) : (
        <section className="space-y-4 rounded-2xl border border-[#e6dfd5] bg-white p-6">
          <p className="leading-7 text-[#4d403a]">Choose your time and confirm your appointment on Google Calendar — instant confirmation, video link included.</p>
          <a href={consultationBookingUrl} className="inline-flex items-center justify-center rounded-full bg-[#7a6841] px-7 py-3.5 font-semibold text-white hover:bg-[#6b5a36]">Choose a time on Google Calendar</a>
          <p className="text-xs leading-5 text-[#6a5b52]">Replies within 24 hours if you prefer to email first.</p>
        </section>
      )}

      <section className="space-y-3 rounded-2xl border border-[#e6dfd5] bg-white p-6">
        <h2 className="font-serif text-2xl">Prefer to ask a question first?</h2>
        <p className="leading-7 text-[#4d403a]">
          Reach Mini anytime at <a href="tel:+12153419990" className="font-semibold text-[#7a6841] underline">+1 (215) 341-9990</a> or{" "}
          <a className="font-semibold text-[#7a6841] underline" href="mailto:bhamini@ceremonyverse.com">bhamini@ceremonyverse.com</a>{" "}
          — <span className="font-semibold">replies within 24 hours</span>.
        </p>
        <div className="flex flex-wrap gap-5 text-sm font-semibold text-[#7a6841] underline underline-offset-4">
          <a href="https://wa.me/12153419990">WhatsApp Mini — replies within 24 hours</a>
          <a href="sms:+12153419990">Send a text</a>
          <a href="tel:+12153419990">Call Mini</a>
          <a href="mailto:bhamini@ceremonyverse.com">Email Mini</a>
        </div>
        <p className="text-xs leading-5 text-[#6a5b52]">
          Independent reviews:{" "}
          <a href="https://www.trustpilot.com/review/ceremonyverse.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#7a6841] underline">Trustpilot</a> · Photos show Mini’s family weddings (not client work) — see <a href="/real-weddings/" className="font-semibold text-[#7a6841] underline">Family Wedding Experience</a>.
        </p>
      </section>
    </main>
  );
}
