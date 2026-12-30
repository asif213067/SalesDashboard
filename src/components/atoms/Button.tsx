import type { ButtonHTMLAttributes } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

const baseClasses =
  "inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";
const activeClasses = "bg-indigo-600 text-white shadow-sm hover:bg-indigo-700";
const inactiveClasses = "bg-slate-100 text-slate-700 hover:bg-slate-200";

export function Button({
  active = false,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  const classes = [
    baseClasses,
    active ? activeClasses : inactiveClasses,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <button type={type} className={classes} {...props} />;
}
