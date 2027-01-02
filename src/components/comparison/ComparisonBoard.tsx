"use client";

import { useEffect, useRef } from "react";
import type { ComparisonKind, Listing } from "./category";
import { load } from "./load";
import s from "./Comparison.module.css";

export function ComparisonBoard({ kind, listings }: { kind: ComparisonKind; listings: Listing[] }) {
  const board = useRef<HTMLDivElement>(null);
  const status = useRef<HTMLParagraphElement>(null);
  const label = kind.toUpperCase();

  useEffect(() => {
    const host = board.current;
    if (!host) return;

    // Keep the board's CSS, SVG IDs and form controls separate from the
    // storefront's navigation, search and product widgets.
    const root = host.shadowRoot ?? host.attachShadow({ mode: "open" });
    const slot = document.createElement("slot");
    root.replaceChildren(slot);
    let disposed = false;
    const syncDialog = () => {
      host.toggleAttribute("data-modal", !!root.querySelector("dialog[open]"));
    };
    const observer = new MutationObserver(syncDialog);
    load(kind)
      .then(({ mount }) => {
        if (disposed) return;
        mount(root, listings);
        observer.observe(root, { subtree: true, attributes: true, attributeFilter: ["open"] });
        syncDialog();
      })
      .catch(() => {
        if (disposed) return;
        root.replaceChildren(slot);
        if (status.current)
          status.current.textContent = "Comparison unavailable. Refresh the page to try again.";
      });
    return () => {
      disposed = true;
      observer.disconnect();
      host.removeAttribute("data-modal");
      root.replaceChildren();
    };
  }, [kind, listings]);

  return (
    <div id="page-top" ref={board} className={s.board}>
      <div className={s.loading}>
        <h1>Compare {label}s</h1>
        <p role="status" ref={status}>
          Loading {label} comparison…
        </p>
        <noscript>Please enable JavaScript to compare models.</noscript>
        <a href={listings[0].url}>← Back to product</a>
      </div>
    </div>
  );
}
