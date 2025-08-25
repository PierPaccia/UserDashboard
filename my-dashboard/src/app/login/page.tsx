"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/state/useStore";
import { Button } from "@/components/ui/Button";
import Snackbar from "@/components/ui/Snackbar";

type ApiProduct = {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  category: string;
};

export default function LoginPage() {
  const router = useRouter();
  const setUser = useStore((s: any) => s.setUser);
  const logout = useStore((s: any) => s.logout);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [snackOpen, setSnackOpen] = useState(false);
  const [snackMsg, setSnackMsg] = useState("");

  useEffect(() => {
    logout();
    setSnackOpen(false);
  }, [logout]);

  const isFederica =
    email.trim().toLowerCase() === "federica.diganci@giglio.com" &&
    password === "091PA";

  const canSubmit = useMemo(
    () => email.length > 3 && password.length >= 1,
    [email, password]
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (isFederica) {
      try {
        setSubmitting(true);

        const res = await fetch(
          "https://fakestoreapi.com/products/category/jewelery"
        );
        const jewels: ApiProduct[] = await res.json();
        const list = (Array.isArray(jewels) ? jewels : [])
          .filter(Boolean)
          .slice(0, 4);
        if (list.length === 0)
          throw new Error("Nessun prodotto dalla Fake Store API");
        const favorites = jewels.map((p) => String(p.id));

        const cartItem = jewels[0];
        const currentCart = {
          items: [
            {
              productId: String(cartItem.id),
              title: cartItem.title,
              price: cartItem.price,
              quantity: 1,
              image: cartItem.image,
            },
          ],
        };
        const makeItem = (p: ApiProduct | undefined, quantity = 1) =>
          p
            ? {
                productId: String(p.id),
                title: p.title,
                price: p.price,
                quantity,
                image: p.image,
              }
            : null;

        const total = (arr: { price: number; quantity: number }[]) =>
          Number(
            arr.reduce((acc, i) => acc + i.price * i.quantity, 0).toFixed(2)
          );
        const order1Items = [makeItem(list[1], 2), makeItem(list[2], 1)].filter(
          Boolean
        ) as any[];
        const order2Items = [makeItem(list[3], 1)].filter(Boolean) as any[];
        const toOrderItems = (arr: ApiProduct[]) =>
          arr.map((p) => ({
            productId: String(p.id),
            title: p.title,
            price: p.price,
            quantity: 1,
            image: p.image,
          }));

        const orders = [
          {
            id: "ORD-2024-0001",
            createdAt: new Date(
              Date.now() - 1000 * 60 * 60 * 24 * 30
            ).toISOString(),
            items: order1Items,
            total: total(order1Items),
            status: "delivered",
          },
          {
            id: "ORD-2024-0002",
            createdAt: new Date(
              Date.now() - 1000 * 60 * 60 * 24 * 7
            ).toISOString(),
            items: order2Items,
            total: total(order2Items),
            status: "shipped",
          },
        ];

        const mockUser = {
          id: "u-federica",
          username: "Federica",
          email: "federica.diganci@giglio.com",
          phone: "0000000000",
          password: "091PA",
          orders,
          currentCart,
          favorites,
        } as any;

        setUser(mockUser);
        setSnackOpen(false);
        router.push("/");
        return;
      } catch (e) {
        setSnackMsg("Errore di rete con la Fake Store API. Riprova tra poco.");
        setSnackOpen(true);
      } finally {
        setSubmitting(false);
      }
    }

    setSnackMsg(
      `Credenziali non valide (demo). Usa:<br/><br/><strong>Email</strong>: federica.diganci@giglio.com<br/>
   <strong>Password</strong>: 091PA`
    );
    setSnackOpen(true);
  }

  return (
    <main className="flex min-h-[calc(100vh-56px-64px)] items-center justify-center bg-white px-4 py-8">
      <Snackbar
        open={snackOpen}
        onClose={() => setSnackOpen(false)}
        message={snackMsg}
        autoHideMs={4000}
      />
      <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
        <h1 className="mb-2 text-center text-2xl font-bold text-indigo-600">
          Accedi
        </h1>
        <p className="mb-6 text-center text-sm text-zinc-600">
          Usa l’utente demo <strong>Federica</strong>.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700">
              Email
            </label>
            <input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="es. federica.diganci@giglio.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700">
              Password
            </label>
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-1 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="es. 091PA"
            />
          </div>

          {error && (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          <Button
            type="submit"
            label={submitting ? "Accesso in corso…" : "Accedi"}
            variant="gradient"
            disabled={!canSubmit || submitting}
            className="w-full"
          />
        </form>

        <p className="mt-6 text-center text-sm text-zinc-600">
          Non hai un account?
          <a
            href="#"
            className="ml-1 font-medium text-indigo-600 hover:text-purple-600"
          >
            Registrati
          </a>
          (demo)
        </p>
      </div>
    </main>
  );
}
