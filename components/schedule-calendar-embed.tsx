"use client";

import { useState } from "react";

type ScheduleCalendarEmbedProps = {
  embedUrl: string;
  directUrl: string;
  fallbackUrl: string;
};

export function ScheduleCalendarEmbed({
  embedUrl,
  directUrl,
  fallbackUrl,
}: ScheduleCalendarEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="mx-auto w-full max-w-[950px] overflow-hidden rounded-2xl border border-[#e6dfd5] bg-white p-3">
      {!loaded && (
        <p className="px-2 py-2 text-xs leading-5 text-[#6a5b52]">
          Loading calendar… If it stays blank for more than a few seconds,{" "}
          <a
            href={directUrl || embedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#7a6841] underline"
          >
            open the full booking page
          </a>{" "}
          instead — you’ll see the same times, faster.
        </p>
      )}
      <iframe
        src={embedUrl}
        title="Schedule a free 30-minute consultation with Mini"
        className="min-h-[760px] h-[720px] w-full rounded-xl border border-[#e6dfd5] bg-white md:min-h-[680px] sm:h-[800px]"
        loading="eager"
        onLoad={() => setLoaded(true)}
      />
      <noscript>
        <p className="p-4 text-sm leading-6 text-[#4d403a]">
          JavaScript is disabled —{" "}
          <a
            href={directUrl || fallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#7a6841] underline"
          >
            open the booking calendar directly
          </a>
          .
        </p>
      </noscript>
    </div>
  );
}
