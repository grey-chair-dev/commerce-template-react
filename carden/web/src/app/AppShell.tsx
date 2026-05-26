import { NavLink, Outlet } from "react-router-dom";

const navItems = [
  { to: "/", label: "Map" },
  { to: "/timeline", label: "Timeline" },
  { to: "/stats", label: "Stats" },
  { to: "/sources", label: "Sources" },
  { to: "/future", label: "Future" },
];

export function AppShell() {
  return (
    <div className="min-h-screen px-5 py-6 text-stone-100 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <header className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <p className="text-xs uppercase tracking-[0.35em] text-amber-200/80">
            Our Places
          </p>
          <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Relationship memories, scaffolded for real data.
              </h1>
              <p className="mt-2 text-sm leading-6 text-stone-300">
                This shell is intentionally minimal so your finished static UI can
                be dropped in route-by-route without fighting the data layer.
              </p>
            </div>
            <nav className="flex flex-wrap gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm transition ${
                      isActive
                        ? "bg-amber-200 text-slate-900"
                        : "bg-white/5 text-stone-200 hover:bg-white/10"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </header>

        <Outlet />
      </div>
    </div>
  );
}
