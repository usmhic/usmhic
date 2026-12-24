"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, EyeOff, Fingerprint } from "lucide-react";
import { useContact } from "@/lib/contact";
import { useLanguage } from "@/lib/language";
import { HoldButton } from "./Hold";

export function CopyButton({ text }: { text: string }) {
  const { content } = useLanguage();
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2400);
  }
  return (
    <>
      <button type="button" className="round" onClick={copy} aria-label={content.contact.copy}>
        {state === "copied" ? <Check size={20} /> : <Copy size={20} />}
      </button>
      <span className="copy-status" role="status">
        {state === "copied" && content.contact.copied}
        {state === "failed" && content.contact.copyFailed}
      </span>
    </>
  );
}

/** The email, behind a press and hold. Until then it is nowhere in the page. */
export function LockedEmail() {
  const { content } = useLanguage();
  const { details, unlock, lock } = useContact();
  const address = useRef<HTMLAnchorElement>(null);
  const opened = useRef(false);
  // The button that had the focus is gone: hand the focus to the address.
  useEffect(() => {
    if (details && opened.current) address.current?.focus({ preventScroll: true });
    opened.current = false;
  }, [details]);

  if (!details)
    return (
      <HoldButton
        className="hold-pill"
        onHold={() => {
          opened.current = true;
          unlock();
        }}
      >
        <Fingerprint size={24} aria-hidden="true" />
        {content.contact.hold}
      </HoldButton>
    );
  return (
    <div className="email" dir="ltr">
      <a ref={address} href={`mailto:${details.email}`}>
        {details.email}
      </a>
      <CopyButton text={details.email} />
      <button type="button" className="round" onClick={lock} aria-label={content.contact.hide}>
        <EyeOff size={20} />
      </button>
    </div>
  );
}
