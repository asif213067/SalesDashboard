"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "@/components/atoms/Icon";
import { SidebarNavItem } from "@/components/molecules/SidebarNavItem";

interface NavigationItem {
  label: string;
  href: string;
  icon: IconName;
  disabled?: boolean;
}

export interface SidebarContentProps {
  onNavigate?: () => void;
}

const workspaceNavigation: NavigationItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: "dashboard" },
  { label: "Analytics", href: "/analytics", icon: "chart", disabled: true },
  { label: "Reports", href: "/reports", icon: "report", disabled: true },
];

const settingsNavigation: NavigationItem[] = [
  { label: "Settings", href: "/settings", icon: "settings", disabled: true },
];

const isActivePath = (pathname: string, href: string): boolean =>
  pathname === href || pathname.startsWith(`${href}/`);

export function SidebarContent({ onNavigate }: SidebarContentProps) {
  const pathname = usePathname();

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col">
      <div className="flex h-20 shrink-0 items-center px-3">
        <Link
          href="/"
          aria-label="Superstore Sales home"
          onClick={onNavigate}
          className="flex min-w-0 items-center gap-3 rounded-xl px-3 py-2 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <Icon name="chart" className="h-5 w-5 text-white" />
          </span>
          <span className="text-base font-semibold tracking-tight text-slate-900">
            Superstore Sales
          </span>
        </Link>
      </div>

      <nav
        aria-label="Primary"
        className="flex flex-1 flex-col justify-between gap-6 overflow-y-auto px-4 py-4"
      >
        <div>
          <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Workspace
          </p>
          <ul className="flex flex-col gap-1">
            {workspaceNavigation.map((item) => (
              <li key={item.href}>
                <SidebarNavItem
                  label={item.label}
                  href={item.href}
                  icon={item.icon}
                  disabled={item.disabled}
                  active={
                    !item.disabled && isActivePath(pathname, item.href)
                  }
                  onClick={item.disabled ? undefined : onNavigate}
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-slate-100 pt-4">
          <ul className="flex flex-col gap-1">
            {settingsNavigation.map((item) => (
              <li key={item.href}>
                <SidebarNavItem
                  label={item.label}
                  href={item.href}
                  icon={item.icon}
                  disabled={item.disabled}
                  active={
                    !item.disabled && isActivePath(pathname, item.href)
                  }
                  onClick={item.disabled ? undefined : onNavigate}
                />
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </div>
  );
}
