"use client"; // 1) client component perché usa stato e click

import { useState } from "react";
import SideMenu from "@/components/layout/SideMenu";
import SearchInput from "@/components/ui/SearchInput";

export default function Navbar() {
  // 2) stato booleano per aprire/chiudere il menu laterale
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 h-14 border-b border-zinc-200 backdrop-blur">
        {/* 3) barra orizzontale */}
        <nav className="relative mx-auto flex h-full max-w-6xl items-center justify-between px-4">
          <div className="relative flex items-center gap-3 shrink-0">
            <button
              aria-label="Apri menu"
              onClick={() => setOpen(true)}
              className="rounded-lg border border-white/15 p-2 hover:text-black/50"
            >
              {/* icona hamburger */}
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
              {searchOpen && (
                <SearchInput
                  autoFocus
                  className=""
                />
              )}
            </div>
          </div>
          {/* 4) logo/testo cliccabile */}
          <a href="/" className="text-lg font-semibold">
            <span className="text-white">My</span>
            <span className="text-emerald-300">Shop</span>
          </a>

          {/* 5) link desktop */}
          <div className="gap-3 flex text-sm">
            <a className="hover:text-white" href="/products">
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
            </a>
            <a className="hover:text-stone-100" href="/cart">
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
            </a>
            <a className="hover:text-white" href="/profile">
              Accedi
            </a>
          </div>

          {/* 6) icone per mobile */}
          {/* <div className="flex items-center gap-4">Hamburger menu</div> */}
        </nav>
      </header>
      <SideMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
