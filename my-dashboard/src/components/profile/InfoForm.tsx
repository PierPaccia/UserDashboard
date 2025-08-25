"use client";
import { useState } from "react";
import type { User } from "@/types/user";
import { useStore } from "@/state/useStore";

export default function InfoForm({ user }: { user: User | null }) {
  const setUser = useStore((s: any) => s.setUser);

  if (!user) {
    return (
      <p className="text-sm text-zinc-600">
        Per visualizzare o modificare i dati devi{" "}
        <a href="/login" className="font-medium text-blue-600 hover:underline">
          accedere
        </a>
        .
      </p>
    );
  }

  const [form, setForm] = useState({
    username: user.username ?? "",
    email: user.email ?? "",
    phone: user.phone ?? "",
    password: user.password ?? "",
  });
  const [editing, setEditing] = useState(false);
  const [pwVisible, setPwVisible] = useState(false);

  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<number | null>(null);

  const onChange =
    (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    await new Promise((r) => setTimeout(r, 250));
    setUser({
      ...user,
      username: form.username,
      email: form.email,
      phone: form.phone,
      password: form.password,
    });
    setSaving(false);
    setSavedAt(Date.now());
    setEditing(false);
  };

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-2xl space-y-5">
      <Field
        label="Username"
        value={form.username}
        onChange={onChange("username")}
        disabled={!editing || saving}
      />

      <Field
        label="Email"
        type="email"
        value={form.email}
        onChange={onChange("email")}
        disabled={!editing || saving}
      />

      <Field
        label="Telefono"
        value={form.phone}
        onChange={onChange("phone")}
        disabled={!editing || saving}
      />

      <PasswordField
        label="Password"
        value={form.password}
        onChange={onChange("password")}
        disabled={!editing || saving}
        visible={pwVisible}
        onToggleVisible={() => setPwVisible((v) => !v)}
      />

      <div className="flex items-center gap-3">
        {!editing ? (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="inline-flex items-center justify-center rounded-full px-6 py-2 text-sm font-medium
                 bg-black text-white hover:bg-black/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/50"
          >
            Modifica
          </button>
        ) : (
          <>
            <button
              type="submit"
              disabled={saving}
              className={`inline-flex items-center justify-center rounded-full px-6 py-2 text-sm font-medium
                   bg-black text-white hover:bg-black/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/50 ${
                     saving ? "opacity-60" : ""
                   }`}
            >
              {saving ? "Salvataggio..." : "Salva modifiche"}
            </button>

            <button
              type="button"
              disabled={saving}
              onClick={() => {
                setForm({
                  username: user.username ?? "",
                  email: user.email ?? "",
                  phone: user.phone ?? "",
                  password: user.password ?? "",
                });
                setEditing(false);
              }}
              className="inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium
                   border border-zinc-300 text-zinc-700 hover:bg-zinc-50"
            >
              Annulla
            </button>
          </>
        )}

        {savedAt && (
          <span className="text-xs text-zinc-500">
            Salvato alle{" "}
            {new Date(savedAt).toLocaleTimeString("it-IT", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        )}
      </div>
    </form>
  );
}

function Field({
  label,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const isDisabled = !!props.disabled;

  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-zinc-700">
        {label}
        {isDisabled && (
          <span className="ml-1 text-xs text-zinc-400">(solo lettura)</span>
        )}
      </span>
      <input
        {...props}
        aria-disabled={isDisabled}
        className={[
          "w-full rounded-lg border px-3 py-2 text-sm",
          isDisabled
            ? "bg-zinc-100 text-zinc-500 border-zinc-200 cursor-not-allowed"
            : "bg-white text-zinc-900 border-zinc-300 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-300",
        ].join(" ")}
      />
    </label>
  );
}

function PasswordField({
  label,
  visible,
  onToggleVisible,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  visible: boolean;
  onToggleVisible: () => void;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-medium text-zinc-700">
        {label}
      </span>
      <div className="relative">
        <input
          {...props}
          type={visible ? "text" : "password"}
          className={[
            "w-full rounded-lg border px-3 py-2 pr-10 text-sm",
            props.disabled
              ? "bg-zinc-100 text-zinc-500 border-zinc-200 cursor-not-allowed"
              : "bg-white text-zinc-900 border-zinc-300 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-300",
          ].join(" ")}
        />

        {!props.disabled && (
          <button
            type="button"
            onClick={onToggleVisible}
            tabIndex={-1}
            className="absolute inset-y-0 right-0 mr-1 my-1 rounded-md px-2 text-xs text-zinc-600 hover:bg-zinc-100"
          >
            {visible ? "Nascondi" : "Mostra"}
          </button>
        )}
      </div>
    </label>
  );
}
