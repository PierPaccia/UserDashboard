import { Button } from "@/components/ui/Button";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4">
        <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-purple-200 to-blue-200 text-black border border-purple-200">
          <div
            aria-hidden
            className="absolute inset-0 bg-[url('/hero.jpg')] bg-cover bg-center opacity-60"
          />
          <div className="relative z-10 p-10 md:p-16">
            <p className="text-sm uppercase tracking-widest text-black/80">
              Nuova stagione
            </p>
            <h1 className="mt-2 text-3xl md:text-5xl font-semibold leading-tight">
              Classici moderni. <br className="hidden md:block" />
              Dettagli che contano.
            </h1>
            <p className="mt-3 max-w-xl text-black/80">
              Una selezione curata di brand e capi iconici. Spedizione veloce e
              resi semplici.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                key="women's clothing"
                href={`/products?category=women's clothing`}
                className="group relative overflow-hidden "
              >
                <Button label="Donna" />
              </Link>
              <Link
                key="men's clothing"
                href={`/products?category=men's clothing`}
                className="group relative overflow-hidden "
              >
                <Button label="Uomo" variant="secondary" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
