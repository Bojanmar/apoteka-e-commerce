"use client";

import { useActionState } from "react";
import { loginAdmin } from "@/app/admin/actions";

export function AdminLoginForm() {
  const [state, formAction, pending] = useActionState(loginAdmin, undefined);

  return (
    <form action={formAction} className="mt-8 grid gap-4">
      <label className="grid gap-2 text-sm text-[#1F2A44]">
        Admin lozinka
        <input
          name="password"
          type="password"
          className="h-12 border border-[#ECE6DD] bg-[#FDFCF8] px-4 outline-none transition focus:border-[#1F2A44] focus:ring-2 focus:ring-[#6F8F72]/20"
          placeholder="Unesite lozinku"
          required
        />
      </label>
      {state?.error ? <p className="text-sm text-red-700">{state.error}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="h-12 bg-[#1F2A44] px-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-white transition hover:bg-[#24324A] disabled:opacity-50"
      >
        {pending ? "Ulazim..." : "Uđi u admin"}
      </button>
    </form>
  );
}
