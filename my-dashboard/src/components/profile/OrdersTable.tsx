"use client";

import { Fragment, useMemo, useState } from "react";
import Image from "next/image";
import type { Order } from "@/types/order";

export default function OrdersTable({ orders }: { orders: Order[] }) {
  if (!orders?.length) {
    return (
      <EmptyState
        title="Nessun ordine"
        subtitle="Quando effettuerai un acquisto, lo vedrai qui."
      />
    );
  }

  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200">
      <table className="min-w-full divide-y divide-zinc-200">
        <thead className="bg-zinc-50">
          <tr className="text-left text-xs font-medium uppercase tracking-wider text-zinc-500">
            <th className="px-4 py-3">ID ordine</th>
            <th className="px-4 py-3">Data</th>
            <th className="px-4 py-3">Articoli</th>
            <th className="px-4 py-3">Totale</th>
            <th className="px-4 py-3"></th>
          </tr>
        </thead>

        <tbody className="divide-y divide-zinc-200 bg-white text-sm">
          {orders.map((o) => {
            const date = new Date(o.createdAt);
            const items = Array.isArray(o.items) ? o.items : [];
            const itemsCount = items.reduce((acc: number, it: any) => {
              const n =
                typeof it?.qty === "number"
                  ? it.qty
                  : Number(it?.quantity) || 0;
              return acc + Math.max(0, n);
            }, 0);
            const hasDetails = items.length > 0;
            const expanded = openId === o.id;
            const panelId = `order-panel-${o.id}`;

            return (
              <Fragment key={o.id}>
                <tr className="hover:bg-zinc-50/60">
                  <td className="px-4 py-3 font-mono text-zinc-900">{o.id}</td>
                  <td className="px-4 py-3 text-zinc-700">
                    {date.toLocaleDateString("it-IT", {
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-3 text-zinc-700">{itemsCount}</td>
                  <td className="px-4 py-3 font-semibold">
                    € {Number(o.total).toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {hasDetails ? (
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={panelId}
                        onClick={() => setOpenId(expanded ? null : o.id)}
                        className="text-emerald-700 underline-offset-2 hover:underline"
                      >
                        {expanded ? "Nascondi" : "Dettagli"}
                      </button>
                    ) : null}
                  </td>
                </tr>

                {hasDetails && expanded && (
                  <tr className="bg-zinc-50/40">
                    <td colSpan={5} id={panelId} className="px-4 py-4">
                      <OrderDetails items={items} />
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

import Link from "next/link";
import type { Product } from "@/types/product";

function OrderDetails({ items }: { items: any[] }) {
  const rows = items.map((it, idx) => {
    const qty = typeof it?.qty === "number" ? it.qty : Math.max(1, Number(it?.quantity) || 1);

    const product: Product =
      it?.product && it.product.id
        ? it.product
        : {
            id: String(it?.productId ?? idx),
            name: String(it?.title ?? "Articolo"),
            price: Number(it?.price) || 0,
            image: it?.image,
            description: it?.description,
            category: it?.category,
          };

    const subtotal = product.price * qty;
    return { product, qty, subtotal };
  });

  const totalQty = rows.reduce((a, r) => a + r.qty, 0);
  const total = rows.reduce((a, r) => a + r.subtotal, 0);

  return (
    <div className="space-y-3">
      <div className="space-y-2">
        {rows.map(({ product, qty, subtotal }) => (
          <div
            key={product.id}
            className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white p-3"
          >
            <div className="flex flex-col">
              <Link
                href={`/product/${product.id}`}
                className="text-sm font-medium text-zinc-900 hover:underline"
              >
                {product.name} {qty > 1 && <span className="text-xs text-zinc-500">×{qty}</span>}
              </Link>
              <span className="text-xs text-zinc-600">Qtà: {qty}</span>
            </div>

            <div className="text-right">
              <div className="text-sm">€ {product.price.toFixed(2)}</div>
              <div className="text-xs text-zinc-500">Subtot. € {subtotal.toFixed(2)}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-end gap-6 border-t border-dashed border-zinc-300 pt-3 text-sm">
        <span className="text-zinc-600">Totale pezzi: {totalQty}</span>
        <span className="font-semibold">Totale articoli: € {total.toFixed(2)}</span>
      </div>
    </div>
  );
}


function OrderItemRow({
  row,
}: {
  row: {
    id: string;
    name: string;
    price: number;
    qty: number;
    img: string;
    subtotal: number;
  };
}) {
  const [broken, setBroken] = useState(false);

  return (
    <div className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-white p-3">
      <div className="relative size-12 shrink-0 overflow-hidden rounded-md border border-zinc-200 bg-zinc-100">
        {!broken ? (
          <Image
            src={row.img || "/placeholder.png"}
            alt={row.name}
            fill
            sizes="48px"
            className="object-contain p-1.5"
            onError={() => setBroken(true)}
          />
        ) : (
          <img
            src="/placeholder.png"
            alt="Immagine non disponibile"
            className="absolute inset-0 h-full w-full object-contain p-3"
          />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-medium text-zinc-900">
          {row.name}
        </div>
        <div className="text-xs text-zinc-600">Qtà: {row.qty}</div>
      </div>

      <div className="text-right">
        <div className="text-sm">€ {row.price.toFixed(2)}</div>
        <div className="text-xs text-zinc-500">
          Subtot. € {row.subtotal.toFixed(2)}
        </div>
      </div>
    </div>
  );
}

function EmptyState({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 p-10 text-center">
      <div className="mb-2 text-base font-semibold">{title}</div>
      {subtitle && <p className="text-sm text-zinc-600">{subtitle}</p>}
    </div>
  );
}
