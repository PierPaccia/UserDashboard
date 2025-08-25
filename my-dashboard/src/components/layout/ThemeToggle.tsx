"use client";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => setMounted(true), []);

const purgeRogueDark = () => {
  document.querySelectorAll(".dark").forEach((el) => {
    if (el !== document.documentElement) el.classList.remove("dark");
  });
};

const toggle = () => {
  const next = theme === "dark" ? "light" : "dark";
  purgeRogueDark();
  document.documentElement.classList.toggle("dark", next === "dark");
  localStorage.setItem("theme", next);
  setTheme(next);
};

useEffect(() => {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  // optional safety: elimina .dark “rogue”
  document.querySelectorAll(".dark").forEach(el => {
    if (el !== root) el.classList.remove("dark");
  });
  localStorage.setItem("theme", theme);
}, [theme]);

  if (!mounted) return null;
  return (
    <button
      onClick={toggle}
      className="w-full rounded px-3 py-1 text-sm border dark:border-zinc-700"
    >
      Tema: <span className="font-medium">{theme === "dark" ? "Dark" : "Light"}</span>
    </button>
  );
}
