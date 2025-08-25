import Link from "next/link";

const CATEGORIES = [
  { label: "Donna",      api: "women's clothing",  img: "/illustrations/Woman.svg" },
  { label: "Uomo",       api: "men's clothing",    img: "/illustrations/Man.svg" },
  { label: "Gioielli",   api: "jewelery",          img: "/illustrations/Gioielli.svg" },
  { label: "Elettronica",api: "electronics",       img: "/illustrations/Elettronica.svg" },
];

export default function CategoryGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {CATEGORIES.map((c) => (
        <Link
          key={c.api}
          href={`/products?category=${encodeURIComponent(c.api)}`}
          className="group relative overflow-hidden rounded-xl border border-zinc-200 bg-white"
        >
          <div
            className="aspect-[2/2] bg-zinc-100"
            style={{
              backgroundImage: `url(${c.img})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
             
            }}
          />
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="absolute bottom-3 left-3 rounded-lg bg-white/90 px-3 py-1 text-sm font-medium">
            {c.label}
          </span>
        </Link>
      ))}
      <a
                href="https://storyset.com/people"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-xs text-zinc-400 underline hover:text-zinc-600"
              >Health illustrations by Storyset</a>
    </div>
  );
}
