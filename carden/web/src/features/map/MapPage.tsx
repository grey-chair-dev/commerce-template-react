import { useState } from "react";

import { usePlaceDetail } from "./usePlaceDetail";
import { usePlaces } from "./usePlaces";

export function MapPage() {
  const { data, isLoading } = usePlaces();
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);
  const detailQuery = usePlaceDetail(selectedPlaceId);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <section className="rounded-3xl border border-white/10 bg-slate-950/60 p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
              Map shell
            </p>
            <h2 className="mt-2 text-2xl font-semibold">Pins ready for your UI</h2>
          </div>
          <div className="rounded-full bg-white/5 px-4 py-2 text-sm text-stone-300">
            {data?.stats.totalPlaces ?? 0} places
          </div>
        </div>

        <div className="mt-6 rounded-[2rem] border border-dashed border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/40 p-6">
          <div className="flex min-h-80 items-center justify-center rounded-[1.5rem] border border-white/10 bg-black/20 text-center text-sm leading-6 text-stone-300">
            Replace this panel with your static map markup first, then bind each pin to
            `GET /api/places`. The route wrapper and detail loader are already wired.
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {(data?.places ?? []).map((place) => (
            <button
              key={place.id}
              type="button"
              onClick={() => setSelectedPlaceId(place.id)}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left transition hover:border-amber-200/30 hover:bg-white/10"
            >
              <p className="text-sm font-medium">{place.title}</p>
              <p className="mt-1 text-xs text-stone-400">{place.locationName}</p>
              <p className="mt-3 text-xs text-stone-300">
                {place.photoCount} photos across {place.visitCount} visits
              </p>
            </button>
          ))}

          {isLoading && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-stone-300">
              Loading map pins...
            </div>
          )}
        </div>
      </section>

      <aside className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <p className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
          Detail sheet
        </p>
        <h2 className="mt-2 text-2xl font-semibold">Memory modal handoff</h2>
        {detailQuery.data ? (
          <div className="mt-5 space-y-4">
            <img
              src={detailQuery.data.highlightImageUrl}
              alt={detailQuery.data.title}
              className="h-52 w-full rounded-2xl object-cover"
            />
            <div>
              <h3 className="text-xl font-medium">{detailQuery.data.title}</h3>
              <p className="mt-2 text-sm leading-6 text-stone-300">
                {detailQuery.data.summary}
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {detailQuery.data.visits.map((visit) => (
                <div
                  key={visit.id}
                  className="rounded-2xl border border-white/10 bg-slate-950/60 p-4"
                >
                  <p className="text-sm font-medium">{visit.title}</p>
                  <p className="mt-2 text-xs text-stone-400">{visit.summary}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="mt-4 text-sm leading-6 text-stone-300">
            Pick any place card to preview the data shape your existing memory modal
            will receive from `GET /api/places/:placeId`.
          </p>
        )}
      </aside>
    </div>
  );
}
