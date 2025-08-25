"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useStore } from "@/state/useStore";
import { Button } from "@/components/ui/Button";
import Snackbar from "@/components/ui/Snackbar";
import PaymentOverlay from "@/components/checkout/PaymentOverlay";

function sanitizeItems(raw: any[]) {
  const list = Array.isArray(raw) ? raw : [];
  return list
    .filter((it) => it && it.product && typeof it.product.id === "string")
    .map((it) => {
      const price = Number(it.product.price);
      const qty = Number(it.qty);
      return {
        product: {
          ...it.product,
          price: Number.isFinite(price) ? price : 0,
          name: it.product.name ?? "Senza nome",
          image: (it.product.image ?? "").trim(),
        },
        qty: Number.isFinite(qty) && qty > 0 ? qty : 1,
      };
    });
}

export default function Cart() {
  const user = useStore((s) => s.user);
  const rawItems = useStore((s) => s.cart?.items ?? []);
  const setQty = useStore((s) => s.setQty);
  const removeFromCart = useStore((s) => s.removeFromCart);
  const clearCart = useStore((s) => s.clearCart);
  const checkoutMock = useStore((s) => s.checkoutMock);

  const items = useMemo(() => sanitizeItems(rawItems), [rawItems]);

  const [payOpen, setPayOpen] = useState(false);
  const [payStep, setPayStep] = useState("Inizializzazione…");
  const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

  const [snack, setSnack] = useState<{
    open: boolean;
    msg: string;
    actions?: {
      label: string;
      href?: string;
      onClick?: () => void;
      variant?: "primary" | "ghost";
    }[];
  }>({ open: false, msg: "", actions: [] });

  const startGuestCheckout = async () => {
    if (items.length === 0) return;
    setPayOpen(true);
    setPayStep("Verifica disponibilità articoli…");
    await wait(700);
    setPayStep("Contatto circuito di pagamento…");
    await wait(900);
    setPayStep("Autorizzazione in corso…");
    await wait(1100);

    clearCart();

    setPayStep("Conferma ordine…");
    await wait(600);
    setPayOpen(false);
    setSnack({
      open: true,
      msg: `Ordine completato come ospite!`,
      actions: [
        { label: "Vai ai prodotti", href: "/products", variant: "ghost" },
        { label: "Crea un account", href: "/login", variant: "primary" },
      ],
    });
  };

  const onCheckout = async () => {
    if (!user) {
      setSnack({
        open: true,
        msg: `Vuoi salvare l’ordine nel tuo profilo o preferisci procedere come ospite?`,
        actions: [
          { label: "Accedi", href: "/login", variant: "primary" },
          {
            label: "Paga come ospite",
            onClick: startGuestCheckout,
            variant: "ghost",
          },
        ],
      });
      return;
    }

    if (items.length === 0) return;

    setPayOpen(true);
    setPayStep("Verifica disponibilità articoli…");
    await wait(700);
    setPayStep("Contatto circuito di pagamento…");
    await wait(900);
    setPayStep("Autorizzazione in corso…");
    await wait(1100);

    checkoutMock();

    setPayStep("Conferma ordine…");
    await wait(600);
    setPayOpen(false);
    setSnack({
      open: true,
      msg: `Ordine creato! 🎉 Trovi il riepilogo nel tuo <a href="/profile" class="underline">profilo</a>.`,
      actions: [
        { label: "Vedi i tuoi ordini", href: "/profile", variant: "primary" },
      ],
    });
  };

  const totals = useMemo(() => {
    const subtotal = items.reduce(
      (sum, it) => sum + it.product.price * it.qty,
      0
    );
    const vat = Math.round(subtotal * 0.22 * 100) / 100;
    const total = Math.round((subtotal + vat) * 100) / 100;
    return { subtotal, vat, total };
  }, [items]);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-2xl font-semibold">Carrello</h1>
        <div className="mt-8 flex flex-col items-center text-center">
          <Image
            src="/illustrations/NoResult.svg"
            alt="Carrello vuoto"
            width={360}
            height={240}
            className="opacity-90"
          />
          <p className="mt-4 text-zinc-600">Il tuo carrello è vuoto.</p>
          <a href="/products">
            {" "}
            <Button label="Continua lo shopping" className="mt-6"></Button>
          </a>
        </div>

        <Snackbar
          open={snack.open}
          onClose={() => setSnack((s) => ({ ...s, open: false }))}
          message={snack.msg}
          autoHideMs={3500}
        />
      </div>
    );
  }

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-2xl font-semibold">Carrello</h1>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <section className="lg:col-span-2 rounded-xl border border-zinc-200 bg-white">
            <ul role="list" className="divide-y divide-zinc-200">
              {items.map(({ product, qty }) => (
                <li key={product.id} className="flex gap-4 p-4">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-zinc-100">
                    <Image
                      src={product.image || "/placeholder.png"}
                      alt={product.name}
                      fill
                      className="object-contain p-2"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-medium text-zinc-900">
                          {product.name}
                        </h3>
                        <p className="mt-1 text-xs text-zinc-500">
                          € {product.price.toFixed(2)} cad.
                        </p>
                      </div>
                      <p className="text-sm font-semibold">
                        € {(product.price * qty).toFixed(2)}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-zinc-300">
                        <button
                          className="px-3 py-1 hover:bg-zinc-50"
                          aria-label="Diminuisci quantità"
                          onClick={() =>
                            qty <= 1
                              ? removeFromCart(product.id)
                              : setQty(product.id, qty - 1)
                          }
                        >
                          −
                        </button>
                        <input
                          inputMode="numeric"
                          pattern="[0-9]*"
                          className="w-12 border-x border-zinc-300 py-1 text-center text-sm"
                          value={qty}
                          onChange={(e) => {
                            const n = parseInt(
                              e.target.value.replace(/\D/g, "") || "0",
                              10
                            );
                            setQty(product.id, Math.max(1, n));
                          }}
                          aria-label="Quantità"
                        />
                        <button
                          className="px-3 py-1 hover:bg-zinc-50"
                          aria-label="Aumenta quantità"
                          onClick={() => setQty(product.id, qty + 1)}
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(product.id)}
                        className="text-sm text-zinc-600 hover:text-red-600"
                      >
                        Rimuovi
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between gap-3 border-t border-zinc-200 p-4">
              <button
                onClick={clearCart}
                className="text-sm text-zinc-600 hover:text-red-600"
              >
                Svuota carrello
              </button>
              <a
                href="/products"
                className="text-sm text-emerald-700 hover:underline"
              >
                Continua lo shopping
              </a>
            </div>
          </section>

          <aside className="h-fit rounded-xl border border-zinc-200 bg-white p-4">
            <h2 className="text-lg font-semibold">Riepilogo</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-zinc-600">Subtotale</dt>
                <dd className="font-medium">€ {totals.subtotal.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-zinc-600">IVA (22%)</dt>
                <dd className="font-medium">€ {totals.vat.toFixed(2)}</dd>
              </div>
              <div className="flex justify-between border-t border-dashed border-zinc-200 pt-2 text-base">
                <dt className="">Totale</dt>
                <dd className="font-semibold">€ {totals.total.toFixed(2)}</dd>
              </div>
            </dl>

            <Button
              label={payOpen ? "Elaborazione…" : "Procedi al checkout"}
              onClick={onCheckout}
              className="mt-4 w-full"
              aria-label="Procedi al checkout"
              disabled={payOpen}
            />
            <PaymentOverlay open={payOpen} step={payStep} />

            {!user && (
              <p className="mt-2 text-xs text-zinc-500">
                Devi essere autenticato per completare l’ordine.
              </p>
            )}
          </aside>
        </div>
      </div>

      <Snackbar
        open={snack.open}
        onClose={() => setSnack((s) => ({ ...s, open: false }))}
        message={snack.msg}
        autoHideMs={3500}   
        actions={snack.actions}
      />
    </>
  );
}
