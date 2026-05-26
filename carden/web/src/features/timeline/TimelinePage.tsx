import { useQuery } from "@tanstack/react-query";

import type { TimelineResponse } from "@shared/contracts/timeline";

import { api } from "../../lib/api";

export function TimelinePage() {
  const timeline = useQuery({
    queryKey: ["timeline"],
    queryFn: () => api.get<TimelineResponse>("/api/timeline"),
  });

  return (
    <section className="rounded-3xl border border-white/10 bg-slate-950/60 p-6">
      <p className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
        Story layer
      </p>
      <h2 className="mt-2 text-2xl font-semibold">Timeline route wrapper</h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-300">
        This page is intentionally route-level only. Drop your finished static timeline
        markup here, then feed it from the stable timeline payload.
      </p>

      <div className="mt-6 space-y-3">
        {timeline.data?.events.map((event) => (
          <article
            key={event.id}
            className="rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-stone-400">
              {event.type}
            </p>
            <h3 className="mt-2 text-lg font-medium">{event.title}</h3>
            <p className="mt-2 text-sm text-stone-300">{event.subtitle}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
