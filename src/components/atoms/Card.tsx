import type { ReactNode } from "react";

export interface CardProps {
  children: ReactNode;
  className?: string;
}

const baseClasses =
  "rounded-xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm sm:p-6";

export function Card({ children, className = "" }: CardProps) {
  const classes = [baseClasses, className].filter(Boolean).join(" ");

  return <div className={classes}>{children}</div>;
}
