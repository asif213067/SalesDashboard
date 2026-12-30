import type { ReactNode } from "react";
import { ButtonLink } from "@/components/atoms/ButtonLink";
import { Icon } from "@/components/atoms/Icon";

export interface LandingTemplateProps {
  children: ReactNode;
}

export function LandingTemplate({ children }: LandingTemplateProps) {
  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-hidden bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <Icon name="chart" className="h-5 w-5 text-white" />
            </span>
            <span className="min-w-0 text-base font-semibold tracking-tight text-slate-900">
              Superstore Sales
            </span>
          </div>
          <ButtonLink
            href="/dashboard"
            variant="secondary"
            className="shrink-0"
          >
            Open dashboard
          </ButtonLink>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-8">
        {children}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-6 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
          The data shown on this site is sample data for demonstration purposes.
        </div>
      </footer>
    </div>
  );
}
