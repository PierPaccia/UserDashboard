"use client";

type Props = {
  open: boolean;
  step: string;         
  onClose?: () => void; 
};

export default function PaymentOverlay({ open, step, onClose }: Props) {
  return (
    <div
      aria-hidden={!open}
      className={[
        "fixed inset-0 z-[70] transition",
        open ? "pointer-events-auto" : "pointer-events-none",
      ].join(" ")}
    >
      <div
        className={[
          "absolute inset-0 bg-black/40 transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0",
        ].join(" ")}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-busy={open}
        className={[
          "absolute left-1/2 top-1/2 w-[92%] max-w-sm -translate-x-1/2 -translate-y-1/2",
          "rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl",
          "transition-transform duration-300",
          open ? "scale-100 opacity-100" : "scale-95 opacity-0",
        ].join(" ")}
      >
        <div className="flex items-center gap-3">
          <svg className="size-6 animate-spin text-emerald-600" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4z"/>
          </svg>
          <h2 className="text-sm font-medium text-zinc-900">Elaborazione pagamento…</h2>
        </div>

        <p className="mt-3 text-sm text-zinc-600">{step}</p>

        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-zinc-200">
          <div className="h-full w-1/3 animate-[grow_1.6s_ease-in-out_infinite] rounded-full bg-emerald-500" />
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="mt-5 w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm hover:bg-zinc-50"
          >
            Annulla (demo)
          </button>
        )}
      </div>

      <style jsx>{`
        @keyframes grow {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(50%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
}
