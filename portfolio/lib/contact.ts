"use client";

import { useSyncExternalStore } from "react";
import type { Text } from "@/content/site";
import { unseal } from "@/lib/seal";

/** What stays out of the page until someone asks for it. */
export type PrivateDetails = { email: string; city: Text };

// Made by scripts/seal.mjs. Keep the details themselves out of the repository.
const sealed =
  "C1ECHRZBC0tWBg8BIAYNHAZMAlIaDhYYXFQVFhgWWVYoLiYjYjJsHCUjPTAsLHEiHDAkcT85NXFkaTk6bSp9BUUCTUlaDRZ4TEhWBQ8PCAdLHAQVcOSSSkwRSRkYPVdCfnB3cm5lN2YrZnxkPiDavNmFz6zf8c+VPIy1zZTAi9VfKkB2Tcmf1w==";

const open = () => unseal<PrivateDetails>(sealed);

// One lock for the whole site: opened once, open everywhere until it is closed or the page reloads.
let details: PrivateDetails | null = null;
const listeners = new Set<() => void>();
function set(next: PrivateDetails | null) {
  details = next;
  for (const listener of listeners) listener();
}

export function useContact() {
  const value = useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => details,
    () => null,
  );
  return { details: value, unlock: () => set(open()), lock: () => set(null) };
}
