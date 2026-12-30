import { SidebarContent } from "@/components/organisms/SidebarContent";

export function Sidebar() {
  return (
    <aside className="hidden h-full w-64 shrink-0 flex-col border-r border-slate-200 bg-white lg:flex">
      <SidebarContent />
    </aside>
  );
}
