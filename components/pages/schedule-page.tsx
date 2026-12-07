import { consultationBookingUrl, GOOGLE_CALENDAR_EMBED_URL, resolveConsultationBooking } from "@/lib/consultation-booking";

export function SchedulePage({ calendarEmbedUrl }: { calendarEmbedUrl?: string } = {}) {
  const resolved = resolveConsultationBooking(calendarEmbedUrl ?? process.env);
  const booking = resolved.mode === "embed" ? resolved : { ...resolved, mode: "embed", embedUrl: GOOGLE_CALENDAR_EMBED_URL };

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-6 py-16">
      <p className="text-sm uppercase tracking-widest text-[#7a6841]">CeremonyVerse · Consultation</p>
      <h1 className="font-serif text-4xl">Book 30 minutes with Mini</h1>
      <p>Your first call is free. Bring your dates, destination ideas, and the question you want to discuss. Mini prefers meetings after 5 p.m. Eastern.</p>
      {booking.mode === "embed" && booking.embedUrl ? (
        <section className="space-y-4">
         <div className="rounded-2xl border border-[#e6dfd5] bg-white p-5 space-y-3"><p className="text-sm font-semibold text-[#2c251d]">Consultation Hours: Monday–Friday after 5:00 PM EST and Saturday–Sunday after 12:00 PM EST.</p><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p className="text-sm text-[#4a4137]">If the calendar below shows limited dates or you need a different time, email <a className="underline font-medium" href="mailto:bhamini@ceremonyverse.com">bhamini@ceremonyverse.com</a> or open the full booking page in a new tab—we&apos;ll open a time that works for your family.</p><a href={booking.directUrl || booking.embedUrl} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#7a6841] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90">Open Full Booking Page in New Tab</a></div></div>
          <iframe
            src={booking.embedUrl}
            title="Schedule a free 30-minute consultation with Mini"
            className="min-h-[760px] md:min-h-[680px] h-[720px] sm:h-[800px] w-full rounded-2xl border border-[#e6dfd5] bg-white"
            loading="eager"
          />
          <p className="text-sm">
            Prefer a direct link?{" "}
            <a href={booking.directUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#7a6841] underline">
              Open the scheduling calendar directly
            </a>{" "}
            or{" "}
            <a href={consultationBookingUrl} className="font-semibold text-[#7a6841] underline">
              Choose a time on Google Calendar
            </a>
            .
          </p>
        </section>
      ) : (
        <section className="space-y-4">
          <p>Choose your time and confirm your appointment on Google Calendar.</p>
          <a href={consultationBookingUrl} className="inline-block rounded-full bg-[#7a6841] px-7 py-3 font-semibold text-white">Choose a time on Google Calendar</a>
        </section>
      )}
      <section className="space-y-3 rounded-2xl border bg-white p-6">
        <h2 className="font-serif text-2xl">Prefer to ask a question first?</h2>
        <p>Reach Mini anytime at +1 (215) 341-9990 or <a className="underline" href="mailto:bhamini@ceremonyverse.com">bhamini@ceremonyverse.com</a>.</p>
        <div className="flex flex-wrap gap-5 underline"><a href="https://wa.me/12153419990">WhatsApp Mini</a><a href="sms:+12153419990">Send a text</a><a href="tel:+12153419990">Call Mini</a></div>
      </section>
    </main>
  );
}
