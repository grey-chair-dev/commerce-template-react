export function LoginPage() {
  return (
    <section className="rounded-3xl border border-white/10 bg-slate-950/60 p-8">
      <p className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
        Private access
      </p>
      <h2 className="mt-3 text-2xl font-semibold">Google login scaffold</h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-300">
        The backend already exposes allowlist-aware auth routes. Keep this page as a
        handoff target for your finished static login screen, then replace the
        copy with your existing markup.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href="http://localhost:3001/api/auth/google/start"
          className="rounded-full bg-amber-200 px-5 py-3 text-sm font-medium text-slate-900"
        >
          Start Google auth
        </a>
        <a
          href="http://localhost:3001/api/auth/google/callback?email=brendan@example.com"
          className="rounded-full border border-white/10 px-5 py-3 text-sm text-stone-100"
        >
          Dev allowlisted login
        </a>
      </div>
    </section>
  );
}
