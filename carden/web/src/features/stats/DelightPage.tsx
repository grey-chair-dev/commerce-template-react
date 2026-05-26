import { useQuery } from "@tanstack/react-query";

import type { DelightResponse } from "@shared/contracts/delight";

import { api } from "../../lib/api";

export function DelightPage() {
  const delight = useQuery({
    queryKey: ["delight"],
    queryFn: () => api.get<DelightResponse>("/api/delight"),
  });

  return (
    <section className="rounded-3xl border border-white/10 bg-slate-950/60 p-6">
      <p className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
        Delight backlog
      </p>
      <h2 className="mt-2 text-2xl font-semibold">Future-facing feature shells</h2>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h3 className="text-lg font-medium">Notifications</h3>
          <ul className="mt-4 space-y-3 text-sm text-stone-300">
            {delight.data?.notifications.map((notification) => (
              <li key={notification.id}>
                <p className="font-medium text-stone-100">{notification.title}</p>
                <p>{notification.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h3 className="text-lg font-medium">Journals and exports</h3>
          <ul className="mt-4 space-y-3 text-sm text-stone-300">
            {delight.data?.exportOptions.map((item) => (
              <li key={item.id}>
                <p className="font-medium text-stone-100">{item.title}</p>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
