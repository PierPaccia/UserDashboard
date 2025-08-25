"use client";
import { useMemo, useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useStore } from "@/state/useStore";
import OrdersTable from "./OrdersTable";
import InfoForm from "./InfoForm";

export default function ProfileShell() {
  
 const user = useStore((s: any) => s.user);
  const [tab, setTab] = useState<"orders" | "info">("info");
  const router = useRouter();
  const pathname = usePathname();

  const displayName = useMemo(() => {
    if (!user) return "Utente";
    if (user.username?.trim()) return user.username;
    if (user.email) {
      const base = String(user.email).split("@")[0] || "Utente";
      return base.charAt(0).toUpperCase() + base.slice(1);
    }
    return "Utente";
  }, [user]);

   useEffect(() => {
    const applyFromHash = () => {
      const h = (window.location.hash || "").replace("#", "").toLowerCase();
      setTab(h === "ordini" || h === "orders" ? "orders" : "info");
    };
    applyFromHash();
    window.addEventListener("hashchange", applyFromHash);
    return () => window.removeEventListener("hashchange", applyFromHash);
  }, []);


   const goInfo = () => {
    setTab("info");
    router.replace(`${pathname}#info`);
  };
  const goOrders = () => {
    setTab("orders");
    router.replace(`${pathname}#ordini`);
  };


  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          Ciao, {displayName}
        </h1>
        <p className="text-sm text-zinc-500">
          Gestisci i tuoi dati e consulta lo storico ordini.
        </p>
      </header>

      <div className="rounded-2xl border border-zinc-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200 p-2">
          <Tab active={tab === "info"} onClick={() => setTab("info")}>
            Dati personali
          </Tab>
          <Tab active={tab === "orders"} onClick={() => setTab("orders")}>
            Ordini
          </Tab>
        </div>

        <div className="p-4 sm:p-6">
          {tab === "orders" ? (
            <OrdersTable orders={user.orders ?? []} />
          ) : (
            <InfoForm user={user} />
          )}
        </div>
      </div>
    </section>
  );
}

function Tab({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={[
        "rounded-full px-4 py-2 text-sm transition",
        active
          ? "bg-black text-white shadow-sm"
          : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200",
      ].join(" ")}
    >
      {children}
    </button>
  );
}
