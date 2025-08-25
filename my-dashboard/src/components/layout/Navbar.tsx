"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useStore } from "@/state/useStore";
import SideMenu from "@/components/layout/SideMenu";
import SearchBar from "@/components/ui/SearchBar";
import Snackbar from "@/components/ui/Snackbar";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [snackOpen, setSnackOpen] = useState(false);
  const pathname = usePathname();
  const hideSearch = pathname?.startsWith("/products") || pathname === "/login";
  const user = useStore((s) => s.user);
  const initials = (user?.username ?? "U").slice(0, 1).toUpperCase();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const logout = useStore((s) => s.logout);

  const cartCount = useStore((s) =>
    s.cart.items.reduce((sum, it) => sum + it.qty, 0)
  );

  return (
    <>
      <header className="sticky top-0 z-50 h-14 border-b border-purple-200 backdrop-blur">
        <nav className="relative mx-auto flex h-full max-w-6xl items-center justify-between px-4">
          <div className="relative flex items-center gap-3 shrink-0">
            <button
              aria-label="Apri menu"
              onClick={() => setOpen(true)}
              className="rounded-lg border border-white/15 p-2 hover:text-black/50"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            </button>
            {!hideSearch && (
              <>
                <button
                  aria-label="Apri ricerca"
                  onClick={() => setSearchOpen(!searchOpen)}
                  className="relative rounded-lg border border-zinc-300 p-2 hover:text-black/50"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="size-6"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                    />
                  </svg>
                </button>

                <div
                  className={[
                    "absolute left-full top-1/2 -translate-y-1/2 ml-2",
                    "w-40 lg:w-80 origin-left",
                    "transition-all duration-100",
                    searchOpen
                      ? "opacity-100 scale-100 pointer-events-auto"
                      : "opacity-0 scale-95 pointer-events-none",
                  ].join(" ")}
                >
                  {searchOpen && <SearchBar className="w-full max-w-xs z-10" />}
                </div>
              </>
            )}
          </div>
          <a href="/" className="text-lg font-semibold">
            <span className="text-blue-300">My</span>
            <span className="text-purple-300">Shop</span>
          </a>

          <div className="gap-3 flex text-sm">
            <button
              onClick={(e) => {
                e.preventDefault();
                if (!user) {
                  setSnackOpen(true);
                  return;
                }
                router.push("/favorites");
              }}
              aria-label="Preferiti"
              className="hover:text-purple-500"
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
                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                />
              </svg>
            </button>
            <a className="relative hover:text-blue-500  rounded" href="/cart">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="size-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-purple-500 text-[10px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </a>
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  className="flex items-center gap-2 hover:opacity-90 focus:outline-none"
                >
                  <span
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full
               bg-gradient-to-br from-indigo-500 to-purple-500 text-white text-xs font-semibold"
                  >
                    {initials}
                  </span>
                  <span className="hidden sm:inline">Profilo</span>
                  <svg
                    className="size-4 opacity-70"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" />
                  </svg>
                </button>

                {menuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 top-full z-[999] mt-2 w-44 overflow-hidden rounded-xl border border-zinc-200 bg-white py-1 shadow-lg"
                  >
                    <Link
                      href="/profile"
                      role="menuitem"
                      className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-zinc-50"
                      onClick={() => setMenuOpen(false)}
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
                          d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                        />
                      </svg>
                      Profilo
                    </Link>
                    <a
                      href="/profile#ordini"
                      role="menuitem"
                      className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-zinc-50"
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
                          d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z"
                        />
                      </svg>
                      Ordini
                    </a>
                    <button
                      role="menuitem"
                      onClick={() => {
                        setMenuOpen(false);
                        logout();
                        router.push("/login");
                      }}
                      className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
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
                      Esci
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <a className="hover:text-black/50" href="/login">
                Accedi
              </a>
            )}
          </div>
        </nav>
      </header>
      <SideMenu open={open} onClose={() => setOpen(false)} />
      <Snackbar
        open={snackOpen}
        onClose={() => setSnackOpen(false)}
        message={`Per accedere ai preferiti devi <a href="/login" class="underline">accedere</a>.`}
      />
    </>
  );
}
