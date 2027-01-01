"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ChevronRight, Copy, FileText, Share2, SlidersHorizontal, Truck, X } from "lucide-react";
import { DELIVERY_DAYS } from "@/lib/gamex-commerce";
import s from "./Product.module.css";

export function ShareProduct({ title, url }: { title: string; url: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [note, setNote] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setNote("Product link copied.");
    } catch {
      input.current?.select();
      setNote("Copy the selected link to share this product.");
    }
  }

  return (
    <>
      <button className={s.share} type="button" aria-label="Share product" aria-haspopup="dialog"
        onClick={() => { setNote(""); dialog.current?.showModal(); }}>
        <Share2 aria-hidden="true" /> Share
      </button>
      <dialog ref={dialog} aria-labelledby="share-title" className={s.sharePanel} data-lenis-prevent="">
        <div className={s.dialogTitle}>
          <h2 id="share-title">Share product</h2>
          <button type="button" className={s.iconButton} onClick={() => dialog.current?.close()} aria-label="Close share options">
            <X aria-hidden="true" />
          </button>
        </div>
        <p>{title}</p>
        <label htmlFor="product-url">Product link</label>
        <div className={s.copyBox}>
          <input id="product-url" ref={input} value={url} readOnly onFocus={e => e.currentTarget.select()} />
          <button type="button" onClick={copy} className={s.copy}><Copy aria-hidden="true" />Copy</button>
        </div>
        <div role="status" className={s.copyMsg}>{note}</div>
      </dialog>
    </>
  );
}

const tabs = [
  { id: "overview", label: "Overview", Icon: FileText },
  { id: "specifications", label: "Specifications", Icon: SlidersHorizontal },
  { id: "delivery", label: "Delivery & returns", Icon: Truck },
] as const;

// Accept server-rendered slots so crawlers and the initial page have all
// details and the gallery keeps its selection when a shopper changes tabs.
export function ProductInfo({ gallery, summary, warranty, deliveryFee, overview, specifications, delivery }: {
  gallery: ReactNode;
  summary: ReactNode;
  warranty: ReactNode;
  deliveryFee: string;
  overview: ReactNode;
  specifications: ReactNode;
  delivery: ReactNode;
}) {
  const [active, setActive] = useState(0);
  const details = useRef<HTMLElement>(null);
  const controls = useRef<(HTMLButtonElement | null)[]>([]);
  const panels = { overview, specifications, delivery };

  // Reserve the corner occupied by the global chat shortcut. Hide it only
  // while it would cover a product control, text on a phone, or a footer link.
  useEffect(() => {
    const page = details.current?.closest("main");
    const root = page?.parentElement;
    if (!page || !root || !window.IntersectionObserver) return;
    const targets = root.querySelectorAll(
      "main section[aria-label$=' photos'], main section[aria-labelledby='product-title'], " +
      "main [role='tab'], main article, main a, footer a, footer address"
    );
    let observer: IntersectionObserver;
    function watch() {
      observer?.disconnect();
      const mobile = window.innerWidth < 640;
      const space = mobile ? 70 : 98;
      const top = Math.max(0, document.documentElement.clientHeight - space);
      const left = Math.max(0, document.documentElement.clientWidth - space);
      const covered = new Set<Element>();
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) covered.add(entry.target);
          else covered.delete(entry.target);
        }
        page?.toggleAttribute("data-chat-overlap", covered.size > 0);
      }, { rootMargin: `-${top}px 0px 0px -${left}px` });
      targets.forEach(el => observer.observe(el));
      if (mobile) page?.querySelectorAll("[role='tabpanel'], h2, p").forEach(el => observer.observe(el));
    }
    watch();
    window.addEventListener("resize", watch);
    return () => {
      observer.disconnect();
      page.removeAttribute("data-chat-overlap");
      window.removeEventListener("resize", watch);
    };
  }, []);

  function focusTab(index: number) {
    setActive(index);
    controls.current[index]?.focus({ preventScroll: true });
  }
  function keyboard(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = tabs.length - 1;
    switch (e.key) {
      case "Home": focusTab(0); break;
      case "End": focusTab(last); break;
      case "ArrowLeft": focusTab(index === 0 ? last : index - 1); break;
      case "ArrowRight": focusTab(index === last ? 0 : index + 1); break;
      default: return;
    }
    e.preventDefault();
  }
  return (
    <>
      <div className={s.showcase}>
        {gallery}
        <section className={s.summary} aria-labelledby="product-title">
          {summary}
          <div className={s.services}>
            {warranty}
            <button type="button" className={s.service} aria-controls="product-delivery"
              onClick={() => {
                focusTab(2);
                details.current?.scrollIntoView({ block: "start", behavior: "instant" });
              }}>
              <Truck aria-hidden="true" />
              <span><strong>Delivery across Pakistan</strong>
                <span className={s.sublabel}>{DELIVERY_DAYS} <i>·</i> {deliveryFee}</span>
              </span>
              <ChevronRight aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
      <section ref={details} className={s.details} aria-label="Product information">
        <div role="tablist" aria-label="Product details" className={s.tabs}>
          {tabs.map(({ id, label, Icon }, index) => (
            <button type="button" key={id} id={"tab-" + id} role="tab" aria-controls={"product-" + id}
              ref={node => { controls.current[index] = node; }} aria-selected={index === active}
              tabIndex={index === active ? 0 : -1} onClick={() => setActive(index)} onKeyDown={e => keyboard(e, index)}>
              <Icon size={20} aria-hidden="true" />{label}
            </button>
          ))}
        </div>
        {tabs.map(({ id }, index) => (
          <div key={id} className={s.panel} role="tabpanel" id={"product-" + id} tabIndex={0}
            aria-labelledby={"tab-" + id} hidden={index !== active}>{panels[id]}</div>
        ))}
      </section>
    </>
  );
}
