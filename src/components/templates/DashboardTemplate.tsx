import type { ReactNode } from "react";
import { DashboardShell } from "@/components/organisms/DashboardShell";

export interface DashboardTemplateProps {
  children: ReactNode;
}

export function DashboardTemplate({ children }: DashboardTemplateProps) {
  return <DashboardShell>{children}</DashboardShell>;
}
