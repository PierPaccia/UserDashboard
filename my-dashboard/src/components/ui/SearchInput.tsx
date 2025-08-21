import React from "react";

type Props = React.InputHTMLAttributes<HTMLInputElement>;

export default function SearchInput({ className = "", ...props }: Props) {
  return (
    <input
      type="text"
      placeholder="Cerca prodotti…"
      className={[
        "w-full rounded-lg border border-zinc-300 bg-white",
        "px-3 py-2 text-sm text-zinc-900 placeholder-zinc-400",
        "focus:outline-none focus:ring-2 focus:ring-emerald-500",
        className,
      ].join(" ")}
      {...props}
    />
  );
}
