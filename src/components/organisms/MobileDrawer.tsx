"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/atoms/Icon";
import { SidebarContent } from "@/components/organisms/SidebarContent";

export interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const pathname = usePathname();
  const onCloseRef = useRef(onClose);
  const previousPathnameRef = useRef(pathname);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (previousPathnameRef.current !== pathname) {
      previousPathnameRef.current = pathname;
      onCloseRef.current();
    }
  }, [pathname]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCloseRef.current();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      closeButtonRef.current?.focus();
    }
  }, [open]);

  const containerClasses = [
    "fixed inset-0 z-50 overflow-hidden lg:hidden",
    open ? "pointer-events-auto" : "pointer-events-none",
  ].join(" ");
  const overlayClasses = [
    "absolute inset-0 bg-slate-900/50 transition-opacity duration-300",
    open ? "opacity-100" : "opacity-0",
  ].join(" ");
  const panelClasses = [
    "absolute inset-y-0 left-0 z-10 flex w-72 max-w-[85vw] flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out",
    open ? "translate-x-0" : "-translate-x-full",
  ].join(" ");

  return (
    <div className={containerClasses} inert={!open}>
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close navigation menu"
        onClick={onClose}
        className={overlayClasses}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={panelClasses}
      >
        <SidebarContent onNavigate={onClose} />
        <button
          ref={closeButtonRef}
          type="button"
          aria-label="Close navigation menu"
          onClick={onClose}
          className="absolute right-3 top-5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          <Icon name="close" className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
