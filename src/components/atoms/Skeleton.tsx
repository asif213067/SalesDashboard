export interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  const classes = ["animate-pulse rounded-lg bg-slate-200", className]
    .filter(Boolean)
    .join(" ");

  return <div aria-hidden="true" className={classes} />;
}
