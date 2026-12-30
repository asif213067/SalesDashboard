import { Card } from "@/components/atoms/Card";
import { Icon } from "@/components/atoms/Icon";
import { formatPercent } from "@/lib/format";

export interface StatCardProps {
  label: string;
  value: string;
  change?: number | null;
  hint?: string;
}

export function StatCard({ label, value, change, hint }: StatCardProps) {
  return (
    <Card className="flex h-full flex-col">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
        {value}
      </p>
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
        {typeof change === "number" ? (
          <span
            className={[
              "inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-semibold",
              change >= 0
                ? "bg-emerald-50 text-emerald-700"
                : "bg-rose-50 text-rose-700",
            ].join(" ")}
          >
            <Icon
              name={change >= 0 ? "trending-up" : "trending-down"}
              className="h-3.5 w-3.5"
            />
            {formatPercent(change)}
          </span>
        ) : change === null ? (
          <span className="inline-flex h-6 min-w-8 items-center justify-center rounded-full bg-slate-100 px-2 text-xs font-semibold text-slate-500">
            <span aria-hidden="true">—</span>
            <span className="sr-only">No comparison data</span>
          </span>
        ) : null}
        {hint ? <span className="text-xs text-slate-500">{hint}</span> : null}
      </div>
    </Card>
  );
}
