import { ButtonLink } from "@/components/atoms/ButtonLink";
import { Card } from "@/components/atoms/Card";

const previewBarHeights = [42, 30, 62, 48, 44, 58, 54, 50, 78, 60, 88, 96];

export function Hero() {
  return (
    <section className="grid min-w-0 grid-cols-1 items-center gap-10 py-10 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-24">
      <div className="min-w-0">
        <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-100">
          Demo with sample data
        </span>
        <h1 className="mt-5 text-balance text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
          Superstore Sales Dashboard
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
          Explore monthly sales from 2022 to 2024 with interactive charts, KPI
          summaries, and flexible filters.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <ButtonLink href="/dashboard" className="w-full sm:w-auto">
            Open dashboard
          </ButtonLink>
          <p className="text-center text-sm text-slate-500 sm:text-left">
            No sign-in needed
          </p>
        </div>
      </div>

      <div aria-hidden="true" className="min-w-0">
        <Card className="w-full min-w-0 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Annual overview
              </p>
              <p className="mt-1 text-lg font-semibold tracking-tight text-slate-900">
                Monthly sales
              </p>
            </div>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              2024
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-xs font-medium text-slate-500">Total sales</p>
              <p className="mt-1 truncate text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
                $742,300
              </p>
            </div>
            <div className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <p className="text-xs font-medium text-slate-500">Best month</p>
              <p className="mt-1 truncate text-base font-semibold tracking-tight text-slate-900 sm:text-lg">
                Dec · $79,800
              </p>
            </div>
          </div>

          <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-3 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-500">
                Sales by month
              </p>
              <p className="text-xs font-medium text-slate-400">
                2022–2024 sample
              </p>
            </div>
            <div className="mt-4 flex h-36 items-end gap-1 sm:gap-2">
              {previewBarHeights.map((height, index) => (
                <div
                  key={index}
                  className="min-w-0 flex-1 rounded-t bg-indigo-500"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-slate-200 pt-2 text-[11px] font-medium text-slate-400">
              <span>Jan</span>
              <span>Dec</span>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
