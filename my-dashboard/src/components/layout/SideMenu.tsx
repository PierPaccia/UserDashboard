"use client";

import { useEffect, useRef, useState } from "react";
import { useStore } from "@/state/useStore";
import Link from "next/link";
import ThemeToggle from "@/components/layout/ThemeToggle";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function SideMenu({ open, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [openProducts, setOpenProducts] = useState(false);
  const user = useStore((s) => s.user);
  const initials = (user?.username ?? "U").slice(0, 1).toUpperCase();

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
      <div
        onClick={onClose}
        className={`absolute inset-0 z-0 transition-opacity duration-300
  ${open ? "opacity-100" : "opacity-0"}
  bg-zinc-200/60`}
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu laterale"
        className={`absolute left-0 top-0 z-10 h-full w-80 max-w-[85%]
  bg-white text-zinc-900 
  shadow-xl ring-1 ring-zinc-200
  transition-transform duration-300 ease-out
  ${open ? "translate-x-0" : "-translate-x-full"} flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-zinc-200 bg-zinc-50">
          <span className="font-semibold text-zinc-900">Menu</span>{" "}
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
        {user && (
          <Link
            href="/profile"
            onClick={onClose}
            className="flex items-center gap-3 p-4 border-b border-zinc-200 hover:bg-zinc-50 focus:bg-zinc-50 outline-none"
          >
            <span
              className="inline-flex h-9 w-9 items-center justify-center rounded-full
                     bg-gradient-to-br from-indigo-500 to-purple-500 text-white text-sm font-semibold"
            >
              {initials}
            </span>
            <div className="leading-tight">
              <p className="text-sm text-zinc-900 font-medium">
                Bentornata {user.username}!
              </p>
              <p className="text-xs text-zinc-500">{user.email}</p>
            </div>
          </Link>
        )}
        <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-zinc-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
              className="size-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
              />
            </svg>
            <span>Home</span>
          </Link>

          <div className={`rounded-md ${openProducts ? "bg-purple-50" : ""}`}>
            <button
              type="button"
              aria-expanded={openProducts}
              aria-controls="submenu-products"
              onClick={() => setOpenProducts((v) => !v)}
              className={`group flex w-full items-center justify-between rounded-md px-3 py-2 transition-colors focus:outline-none focus:ring-1 focus:ring-purple-100 ${
                openProducts
                  ? "bg-purple-100 text-blue-700 border-l-4 border-blue-400"
                  : "hover:bg-zinc-100"
              }`}
            >
              <div className="flex items-center gap-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z"
                  />
                </svg>

                <span className="leading-none">Prodotti</span>
              </div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className={`size-5 transition-transform ${
                  openProducts ? "rotate-180 text-blue-600" : "text-zinc-600"
                }`}
              >
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
                  clipRule="evenodd"
                />
              </svg>
            </button>

            <div
              id="submenu-products"
              className={`mt-1 pl-2 grid transition-all duration-200 ease-out ${
                openProducts
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <ul className="overflow-hidden rounded-md border border-purple-50 bg-purple-50/50 space-y-1">
                <li>
                  <Link
                    href="/products"
                    onClick={onClose}
                    className="block rounded-md px-3 py-2 text-sm hover:bg-blue-100"
                  >
                    Tutti
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products?category=women's clothing"
                    onClick={onClose}
                    className="block rounded-md px-3 py-2 text-sm hover:bg-blue-100"
                  >
                    Donna
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products?category=men's clothing"
                    onClick={onClose}
                    className="block rounded-md px-3 py-2 text-sm hover:bg-blue-100"
                  >
                    Uomo
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products?category=jewelery"
                    onClick={onClose}
                    className="block rounded-md px-3 py-2 text-sm hover:bg-blue-100"
                  >
                    Gioielli
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products?category=electronics"
                    onClick={onClose}
                    className="block rounded-md px-3 py-2 text-sm hover:bg-blue-100"
                  >
                    Elettronica
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <Link
            href="/cart"
            onClick={onClose}
            className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-zinc-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
              />
            </svg>

            <span className="leading-none">Carrello</span>
          </Link>
          {user ? (
            <Link
              href="/login"
              onClick={onClose}
              className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-zinc-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="red"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15"
                />
              </svg>

              <span className="leading-none text-red-500">Esci</span>
            </Link>
          ) : (
            <Link
              href="/login"
              onClick={onClose}
              className="flex items-center gap-2 rounded-md px-3 py-2 hover:bg-zinc-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75"
                />
              </svg>

              <span>Accedi</span>
            </Link>
          )}
        </nav>
        <div className="mt-auto p-4 border-t border-zinc-200">
          <ThemeToggle />
        </div>
      </aside>
    </div>
  );
}
