"use client";

import { useSyncExternalStore } from "react";
import type { Text } from "@/content/site";

/** What stays out of the page until someone asks for it. */
export type PrivateDetails = { email: string; city: Text; school: Text };

// Made by scripts/seal.mjs. Keep the details themselves out of the repository.
const key = "press-and-hold";
const sealed =
  "C1ECHRZBC0tWBg8BIAYNHAZMAlIaDhYYXFQVFhgWWVYoLiYjYjJsHCUjPTAsLHEiHDAkcT85NXFkaTk6bSp9BUUCTUlaDRZ4TEhWBQ8PCAdLHAQVcOSSSkwRSRkYPVdCfnB3cm5lN2YrZnxkPiDavNmFz6zf8c+VPIy1zZTAi9VfKkB2TcmfhsKVhYeTkIfe2cfRmJ6axNq6nJ6AloCM3uGcpeajpabjt73vma/wo6ix+PqPu7ijq76vuraytfrGycDJztHFgZiZgtmHksJlKd/azsSRyMSO0NjQl9jXkt/14Kfj9KHi5++h8aTh+e7x/PP0HTz+4fr087bL7eH86QEOT08FW0xSRigJGhwbEUNRMRddFRUUEgRLGw1PcxYUKm8jLTthFyUhMzpnKSI5Ijw7fgOH5j0jLmZ5eXpxJHIWB+qW+LLs7/GI9tf8kfqCAPuQ+aOhv+GLrbTtuuGHDdyWyMrdstvO2Y7fijzHrMWHhLnFp4C2wZ7EiNCT1qRyOUc+GTVsMk8gUs2Fgg==";

function open(): PrivateDetails {
  const bytes = Uint8Array.from(
    atob(sealed),
    (c, i) => c.charCodeAt(0) ^ key.charCodeAt(i % key.length) ^ (i & 255),
  );
  return JSON.parse(new TextDecoder().decode(bytes));
}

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
