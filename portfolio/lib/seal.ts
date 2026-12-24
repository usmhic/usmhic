/**
 * Keeps a value out of the page as text until someone presses and holds. The same scheme as
 * scripts/seal.mjs. This stops scrapers, not a determined reader: never seal anything that must
 * stay secret.
 */
const key = "press-and-hold";

const mix = (bytes: Uint8Array) =>
  bytes.map((b, i) => b ^ key.charCodeAt(i % key.length) ^ (i & 255));

export function seal(value: unknown): string {
  const bytes = mix(new TextEncoder().encode(JSON.stringify(value)));
  return btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join(""));
}

export function unseal<T>(sealed: string): T {
  const bytes = mix(Uint8Array.from(atob(sealed), (c) => c.charCodeAt(0)));
  return JSON.parse(new TextDecoder().decode(bytes));
}
