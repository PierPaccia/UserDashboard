"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import SearchInput from "./SearchInput";

export default function SearchBar({ className = "" }: { className?: string }) {
  const router = useRouter();
  const sp = useSearchParams();
  const [q, setQ] = useState("");

  useEffect(() => {
    setQ(sp.get("q") ?? "");
  }, [sp]);

  const submit = useCallback(() => {
    const params = new URLSearchParams(sp.toString());
    const next = q.trim();
    if (next) params.set("q", next);
    else params.delete("q");
    router.push(`/products?${params.toString()}`);
  }, [q, sp, router]);

  return (
    <form
      role="search"
      aria-label="Cerca prodotti"
      onSubmit={(e) => { e.preventDefault(); submit(); }}
      className={className}
    >
      <SearchInput
        value={q}           
        onChange={(e) => setQ(e.target.value)}
        aria-label="Cerca prodotti"
      />
    </form>
  );
}
