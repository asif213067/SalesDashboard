export function Topbar() {
  return (
    <header className="sticky top-0 z-20 flex min-h-20 items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:gap-4 sm:px-6 lg:px-8">
      <div className="min-w-0">
        <h1 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-2xl">
          Sales Overview
        </h1>
        <p className="mt-0.5 truncate text-sm text-slate-500">
          Monthly sales performance at a glance.
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-3 sm:gap-4">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100 ring-inset">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-indigo-500"
          />
          Mock data
        </span>
        <div
          role="img"
          aria-label="Signed in as Alex Morgan"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700 ring-1 ring-indigo-200"
        >
          AM
        </div>
      </div>
    </header>
  );
}
