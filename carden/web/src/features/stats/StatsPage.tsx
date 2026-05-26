import { useQuery } from "@tanstack/react-query";

import type { StatsResponse } from "@shared/contracts/stats";

import { api } from "../../lib/api";

export function StatsPage() {
  const stats = useQuery({
    queryKey: ["stats"],
    queryFn: () => api.get<StatsResponse>("/api/stats"),
  });

  return (
    <section className="rounded-3xl border border-white/10 bg-slate-950/60 p-6">
      <p className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
        Relationship stats
      </p>
      <h2 className="mt-2 text-2xl font-semibold">Metrics scaffold</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {stats.data?.highlights.map((highlight) => (
          <article
            key={highlight.label}
            className="rounded-2xl border border-white/10 bg-white/5 p-5"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-stone-400">
              {highlight.label}
            </p>
            <h3 className="mt-2 text-xl font-medium">{highlight.value}</h3>
            <p className="mt-2 text-sm text-stone-300">{highlight.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
