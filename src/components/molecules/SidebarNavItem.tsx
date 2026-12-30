import Link from "next/link";
import { Icon, type IconName } from "@/components/atoms/Icon";

export interface SidebarNavItemProps {
  label: string;
  href: string;
  icon: IconName;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

const baseClasses =
  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors";
const activeClasses = "bg-indigo-50 text-indigo-700";
const enabledClasses = "text-slate-600 hover:bg-slate-100 hover:text-slate-900";
const disabledClasses = "cursor-not-allowed select-none text-slate-400";

export function SidebarNavItem({
  label,
  href,
  icon,
  active = false,
  disabled = false,
  onClick,
}: SidebarNavItemProps) {
  const content = (
    <>
      <Icon name={icon} />
      <span>{label}</span>
    </>
  );

  if (disabled) {
    return (
      <span
        className={[baseClasses, disabledClasses].join(" ")}
        aria-disabled="true"
      >
        {content}
      </span>
    );
  }

  const classes = [baseClasses, active ? activeClasses : enabledClasses].join(
    " ",
  );

  return (
    <Link
      href={href}
      className={classes}
      aria-current={active ? "page" : undefined}
      onClick={onClick}
    >
      {content}
    </Link>
  );
}
