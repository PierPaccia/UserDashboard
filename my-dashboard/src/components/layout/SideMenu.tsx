"use client";

import { useEffect, useRef } from "react";
import SearchInput from "../ui/SearchInput";
import Link from "next/link";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function SideMenu({ open, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (open && panelRef.current) {
      const firstFocusable = panelRef.current.querySelector<HTMLElement>(
        'a, button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    }
  }, [open]);

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-[60] ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {/* overlay */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* pannello */}
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu laterale"
        className={`absolute left-0 top-0 h-full w-80 max-w-[85%] bg-white shadow-xl ring-1 ring-black/5
        transition-transform duration-300 ease-out
        ${open ? "translate-x-0" : "-translate-x-full"}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-zinc-200">
          <span className="font-semibold text-zinc-900">Menu</span>
          <button
            onClick={onClose}
            aria-label="Chiudi menu"
            className="rounded-lg p-2 hover:bg-zinc-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18 18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <nav className="p-3 space-y-1">
          <Link
            href="/"
            className="block rounded-md px-3 py-2 hover:bg-zinc-100"
          >
            Home
          </Link>
          <Link
            href="/products"
            className="block rounded-md px-3 py-2 hover:bg-zinc-100"
          >
            Prodotti
          </Link>
          <Link
            href="/cart"
            className="block rounded-md px-3 py-2 hover:bg-zinc-100"
          >
            Carrello
          </Link>
          <Link
            href="/profile"
            className="block rounded-md px-3 py-2 hover:bg-zinc-100"
          >
            Profilo
          </Link>

          <div className="mt-4 border-t border-zinc-200 pt-4 space-y-2">
            <label className="block text-xs font-medium text-zinc-500 px-3">
              Cerca
            </label>
            <SearchInput className="" />
          </div>
        </nav>
      </aside>
    </div>
  );
}
