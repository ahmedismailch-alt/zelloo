"use client";

import useSWR from "swr";
import { supabase } from "@/lib/supabase";

export type WaiterCall = {
  id: string;
  table: string;
  createdAt: string;
  kind?: "service" | "bill";
  detail?: string | null;
};

const POLL_MS = 8000;

async function authHeader() {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  return session?.access_token
    ? { Authorization: `Bearer ${session.access_token}` }
    : null;
}

async function fetchCalls(): Promise<WaiterCall[]> {
  const headers = await authHeader();
  if (!headers) return [];

  const response = await fetch("/api/waiter-call", { headers, cache: "no-store" });
  if (!response.ok) throw new Error("Waiter calls unavailable");

  const result = (await response.json()) as { calls?: WaiterCall[] };
  return result.calls ?? [];
}

export function useWaiterCalls(restaurantId: number | string | undefined) {
  const { data, mutate } = useSWR(
    restaurantId === undefined ? null : ["waiter-calls", restaurantId],
    fetchCalls,
    { refreshInterval: POLL_MS, revalidateOnFocus: true }
  );

  async function resolve(callId: string) {
    const headers = await authHeader();
    if (!headers) return;

    await mutate(
      async (current) => {
        const response = await fetch("/api/waiter-call", {
          method: "PATCH",
          headers: { ...headers, "Content-Type": "application/json" },
          body: JSON.stringify({ callId }),
        });
        if (!response.ok) throw new Error("Resolve failed");
        return (current ?? []).filter((call) => call.id !== callId);
      },
      {
        optimisticData: (current) =>
          (current ?? []).filter((call) => call.id !== callId),
        rollbackOnError: true,
        revalidate: false,
      }
    ).catch((error) => console.error(error));
  }

  return { calls: data ?? [], resolve };
}
