export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bottom-0">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-zinc-600 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>© {new Date().getFullYear()} MyShop. Tutti i diritti riservati.</p>
        <nav className="flex gap-4">
          <a href="/privacy" className="hover:underline">Privacy</a>
          <a href="/terms" className="hover:underline">Termini</a>
          <a href="/contact" className="hover:underline">Contatti</a>
        </nav>
      </div>
    </footer>
  );
}