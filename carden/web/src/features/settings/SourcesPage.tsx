import { useQuery } from "@tanstack/react-query";

import type { SourceRecord, SyncResult } from "@shared/contracts/sources";

import { api } from "../../lib/api";

type SourcesResponse = {
  sources: SourceRecord[];
};

export function SourcesPage() {
  const sources = useQuery({
    queryKey: ["sources"],
    queryFn: () => api.get<SourcesResponse>("/api/sources"),
  });

  const connectSource = async (
    endpoint: string,
    payload: {
      name: string;
      notes: string;
    },
  ) => {
    await api.post(endpoint, payload);
    await sources.refetch();
  };

  const runSync = async (sourceId: string) => {
    const result = await api.post<SyncResult>(`/api/sources/${sourceId}/sync`);
    window.alert(result.message);
    await sources.refetch();
  };

  return (
    <section className="rounded-3xl border border-white/10 bg-slate-950/60 p-6">
      <p className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
        Source plumbing
      </p>
      <h2 className="mt-2 text-2xl font-semibold">Drive, upload, and picker hooks</h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-300">
        This page exists to anchor your future source-connect UI. The routes are wired
        so you can replace each card with the final static components later.
      </p>

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        <button
          type="button"
          onClick={() =>
            connectSource("/api/sources/drive/connect", {
              name: "New Drive source",
              notes: "Scaffolded EXIF-preserving source.",
            })
          }
          className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left hover:bg-white/10"
        >
          <p className="font-medium">Add Google Drive source</p>
          <p className="mt-2 text-sm text-stone-300">
            Primary source for original files with intact GPS metadata.
          </p>
        </button>
        <button
          type="button"
          onClick={() =>
            connectSource("/api/uploads", {
              name: "Manual upload source",
              notes: "Scaffolded direct-upload source.",
            })
          }
          className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left hover:bg-white/10"
        >
          <p className="font-medium">Add direct upload source</p>
          <p className="mt-2 text-sm text-stone-300">
            Fallback path when you want to preserve originals outside Google Photos.
          </p>
        </button>
        <button
          type="button"
          onClick={() =>
            connectSource("/api/sources/photos-picker/session", {
              name: "New Photos Picker session",
              notes: "Scaffolded enrichment-only source.",
            })
          }
          className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left hover:bg-white/10"
        >
          <p className="font-medium">Add Photos Picker source</p>
          <p className="mt-2 text-sm text-stone-300">
            Link captions and Google Photos deep links without making it the GPS source.
          </p>
        </button>
      </div>

      <div className="mt-6 grid gap-4">
        {sources.data?.sources.map((source) => (
          <article
            key={source.id}
            className="rounded-2xl border border-white/10 bg-white/5 p-5"
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-lg font-medium">{source.name}</h3>
                <p className="mt-2 text-sm text-stone-300">{source.description}</p>
                <p className="mt-2 text-xs uppercase tracking-[0.25em] text-stone-400">
                  {source.type} · {source.status}
                </p>
              </div>
              <button
                type="button"
                onClick={() => runSync(source.id)}
                className="rounded-full bg-amber-200 px-4 py-2 text-sm font-medium text-slate-900"
              >
                Run scaffold sync
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
