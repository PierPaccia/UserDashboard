"use client";
import { useEffect } from "react";

type Action = {
  label: string;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "ghost";
};

type Props = {
  open: boolean;
  onClose: () => void;
  message: string;
  autoHideMs?: number;
  actions?: Action[];
};

export default function Snackbar({
  open,
  onClose,
  message,
  autoHideMs = 3500,
  actions = [],
}: Props) {
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(onClose, autoHideMs);
    return () => clearTimeout(t);
  }, [open, autoHideMs, onClose]);
  if (!open) return null;
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed top-4 right-4 z-[70] flex justify-end"
    >
      <div
        role="status"
        className={[
          "pointer-events-auto w-full max-w-2xl rounded-xl border shadow-lg",
          "bg-white border-indigo-200 ring-1 ring-black/5",
          "transition-all duration-200",
          open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3",
        ].join(" ")}
      >
        <div className="flex items-start gap-3 p-4">
          <span
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-white"
            aria-hidden="true"
          >
            !
          </span>

          <div className="flex-1 text-sm text-zinc-800">
            <p dangerouslySetInnerHTML={{ __html: message }} />
            {actions.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {actions.map((a, i) =>
                  a.href ? (
                    <a
                      key={i}
                      href={a.href}
                      className={[
                        "inline-flex items-center rounded-md px-3 py-1.5 text-sm",
                        a.variant === "primary"
                          ? "bg-black text-white hover:bg-black/80"
                          : "border border-zinc-300 text-zinc-800 hover:bg-zinc-50",
                      ].join(" ")}
                    >
                      {a.label}
                    </a>
                  ) : (
                    <button
                      key={i}
                      onClick={a.onClick}
                      className={[
                        "inline-flex items-center rounded-md px-3 py-1.5 text-sm",
                        a.variant === "primary"
                          ? "bg-black text-white hover:bg-black/80"
                          : "border border-zinc-300 text-zinc-800 hover:bg-zinc-50",
                      ].join(" ")}
                    >
                      {a.label}
                    </button>
                  )
                )}
              </div>
            )}
          </div>

          <button
            onClick={onClose}
            aria-label="Chiudi notifica"
            className="rounded-md p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  );
}
