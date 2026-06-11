"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

export function AdminSyncButton({ disabled }: { disabled: boolean }) {
  const router = useRouter();
  const [isSyncing, setIsSyncing] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  useEffect(() => {
    if (!isSyncing) return;

    const interval = window.setInterval(() => {
      startTransition(() => router.refresh());
    }, 2500);

    return () => window.clearInterval(interval);
  }, [isSyncing, router, startTransition]);

  async function startSync() {
    setIsSyncing(true);
    setMessage("Sync je pokrenut. Tabela se osvežava dok čekamo rezultat.");
    startTransition(() => router.refresh());

    try {
      const response = await fetch("/api/admin/phabis-sync", {
        method: "POST",
        cache: "no-store",
      });
      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(formatSyncMessage(result?.message || result?.error || "Sync nije uspeo."));
      }

      setMessage("Sync je završen. Osvežavam poslednje logove.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Sync nije uspeo.");
    } finally {
      setIsSyncing(false);
      startTransition(() => router.refresh());
    }
  }

  return (
    <div className="flex flex-col items-start gap-3 md:items-end">
      <button
        type="button"
        disabled={disabled || isSyncing}
        onClick={startSync}
        className="inline-flex h-11 items-center justify-center gap-2 border border-[#D7C9B7] px-5 text-[11px] uppercase tracking-[0.18em] text-[#1F2A44] transition hover:bg-[#EEF1E8] disabled:text-[#6D665B] disabled:opacity-60"
      >
        {isSyncing ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {isSyncing ? "Sinhronizujem" : "Sync now"}
      </button>
      {message ? <p className="max-w-xs text-xs leading-5 text-[#6D665B]">{message}</p> : null}
    </div>
  );
}

function formatSyncMessage(value: unknown) {
  if (typeof value === "string") return value;
  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    const parts = [record.message, record.details, record.hint, record.code]
      .map((part) => (typeof part === "string" ? part : null))
      .filter(Boolean);

    if (parts.length) return parts.join(" | ");

    try {
      return JSON.stringify(record);
    } catch {
      return "Sync nije uspeo.";
    }
  }

  return String(value);
}
