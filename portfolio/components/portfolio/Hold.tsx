"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { useLanguage } from "@/lib/language";

/** How long to press. The fill in portfolio.css reads the same value. */
const holdMs = 850;

/**
 * A button that works after a press and hold, and fills while it is held.
 *
 * Keyboards and screen readers activate it at once: holding a key is hard for some people, and
 * the browser reports those clicks without a pointer. Clicks made by scripts are ignored.
 */
export function HoldButton({
  onHold,
  label,
  children,
  className = "",
  flood = false,
}: {
  onHold: () => void;
  /** The accessible name, when the visible text isn't enough. */
  label?: string;
  children: ReactNode;
  className?: string;
  /** Let the fill spread over the whole screen. */
  flood?: boolean;
}) {
  const { content } = useLanguage();
  const [state, setState] = useState<"idle" | "holding" | "short" | "done">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  function finish() {
    clearTimeout(timer.current);
    setState("done");
    onHold();
  }
  function start() {
    clearTimeout(timer.current);
    setState("holding");
    timer.current = setTimeout(finish, holdMs);
  }
  function stop() {
    if (state !== "holding") return;
    clearTimeout(timer.current);
    setState("short");
    timer.current = setTimeout(() => setState("idle"), 1800);
  }
  function click(event: MouseEvent) {
    if (event.detail === 0 && event.nativeEvent.isTrusted) finish();
  }

  return (
    <button
      type="button"
      className={`hold ${className}`}
      data-state={state}
      style={{ "--hold": `${holdMs}ms` } as React.CSSProperties}
      aria-label={label}
      onPointerDown={(e) => e.button === 0 && start()}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onContextMenu={(e) => e.preventDefault()}
      onClick={click}
    >
      <span className={flood ? "hold-flood" : "hold-fill"} aria-hidden="true">
        {!flood && <span className="hold-text">{children}</span>}
      </span>
      <span className="hold-text">{children}</span>
      {(state === "holding" || state === "short") && (
        <span className="hold-hint" aria-hidden="true">
          {content.hold.more}
        </span>
      )}
    </button>
  );
}
