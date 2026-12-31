"use client";

import {
  useCallback, useEffect, useRef, useState, type CSSProperties,
  type KeyboardEvent, type PointerEvent,
} from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import styles from "./suggestions.module.css";

type Suggestion = {
  href: string;
  image: string;
  title: string;
  label: string;
  price: string;
  priceOnRequest: boolean;
  condition: string;
  zoom: number;
};

type Gesture = { id: number; x: number; y: number; width: number; dx: number };

export function SuggestedProducts({ items }: { items: Suggestion[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const dragged = useRef(false);
  const [first, setFirst] = useState(0);
  const [perView, setPerView] = useState(0);
  const [inView, setInView] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [hover, setHover] = useState(false);
  const [touching, setTouching] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const n = items.length;
  const active = perView > 0 && n > perView;
  const start = active ? first % n : 0;
  const at = (index: number) => items[(index + n) % n];

  useEffect(() => {
    const element = viewport.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const resize = new ResizeObserver(() => {
      setPerView(Number(getComputedStyle(element).getPropertyValue("--per-view")));
    });
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= 0.32);
    }, { threshold: [0, 0.32] });
    const respectMotion = () => { if (motion.matches) setPlaying(false); };
    respectMotion();
    motion.addEventListener("change", respectMotion);
    resize.observe(element);
    observer.observe(element);
    return () => {
      motion.removeEventListener("change", respectMotion);
      resize.disconnect();
      observer.disconnect();
    };
  }, []);

  // Each move rotates the keyed cards. Keep one card before the active
  // window so the previous product is visible during a rightward drag.
  const move = useCallback((delta: number, manual = true, dx = 0) => {
    const row = track.current;
    if (!row || !active) return;
    const next = (start + delta + n) % n;
    const step = (row.clientWidth + parseFloat(getComputedStyle(row).columnGap)) / perView;
    row.style.transform = "";
    row.getAnimations().forEach(animation => animation.cancel());
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const from = (Math.sign(delta) - 1) * step + dx;
      row.animate([
        { transform: "translateX(" + from + "px)" },
        { transform: "translateX(" + (-step) + "px)" },
      ], { duration: 410, easing: "cubic-bezier(.2,.74,.21,1)" });
    }
    setFirst(next);
    if (manual) {
      setAnnouncement(Array.from({ length: perView }, (_, i) => items[(next + i) % n].title).join(", "));
    }
  }, [active, start, items, n, perView]);

  useEffect(() => {
    if (!playing || hover || touching || !inView || !active) return;
    const timer = window.setInterval(() => {
      if (!document.hidden && !viewport.current?.contains(document.activeElement)) move(1, false);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [active, hover, inView, move, playing, touching]);

  useEffect(() => {
    const box = viewport.current!;
    if (!active) return;
    let last = 0;
    function wheel(e: WheelEvent) {
      if (e.ctrlKey || Math.abs(e.deltaX) < 3 || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (!last || e.timeStamp - last > 170) move(Math.sign(e.deltaX));
      last = e.timeStamp;
    }
    box.addEventListener("wheel", wheel, { passive: false });
    return () => box.removeEventListener("wheel", wheel);
  }, [active, move]);

  function begin(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    dragged.current = false;
    if (!active) return;
    const row = track.current!;
    const width = (row.clientWidth + parseFloat(getComputedStyle(row).columnGap)) / perView;
    gesture.current = { id: e.pointerId, x: e.clientX, y: e.clientY, width, dx: 0 };
    setTouching(true);
  }
  function drag(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || e.pointerId !== g.id) return;
    const dx = e.clientX - g.x;
    if (!dragged.current) {
      if (Math.abs(dx) < 7 || Math.abs(dx) <= Math.abs(e.clientY - g.y)) return;
      dragged.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      track.current!.getAnimations().forEach(a => a.cancel());
    }
    g.dx = Math.max(-g.width, Math.min(g.width, dx));
    track.current!.style.transform = "translateX(" + (g.dx - g.width) + "px)";
  }
  function end(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    gesture.current = null;
    setTouching(false);
    if (!dragged.current) return;
    const commit = e.type !== "pointercancel" && Math.abs(g.dx) >= Math.min(g.width * 0.18, 44);
    move(commit ? -Math.sign(g.dx) : 0, true, g.dx);
  }
  function keyboard(e: KeyboardEvent<HTMLElement>) {
    if (!active || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const delta = { ArrowLeft: -1, ArrowRight: 1, Home: -start, End: n - start - 1 }[e.key];
    if (delta === undefined) return;
    e.preventDefault();
    setPlaying(false);
    if (viewport.current?.contains(e.target as Node)) {
      e.currentTarget.querySelector<HTMLButtonElement>('[aria-label="Next product"]')?.focus({ preventScroll: true });
    }
    move(delta);
  }

  const action = playing ? "Pause slideshow" : "Play slideshow";
  const length = active ? Math.max(n, perView + 2) : n;
  return (
    <section id="suggested-products" aria-labelledby="gx-suggestion-title"
      className={[styles.suggestions, active ? styles.ready : ""].join(" ")}
      aria-roledescription={active ? "carousel" : undefined} onKeyDown={keyboard}>
      <div className={styles.heading}>
        <h2 id="gx-suggestion-title">Suggested <span>Products</span></h2>
        {active && <div className={styles.controls}>
          <button type="button" className={styles.play} aria-label={action} title={action}
            aria-controls="gx-row" onClick={() => setPlaying(!playing)}>
            {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
          </button>
          <button type="button" aria-controls="gx-row" aria-label="Previous product" onClick={() => move(-1)}>
            <ChevronLeft size={21} strokeWidth={2.25} />
          </button>
          <button type="button" className={styles.next} aria-controls="gx-row" aria-label="Next product" onClick={() => move(1)}>
            <ChevronRight size={21} strokeWidth={2.25} />
          </button>
        </div>}
      </div>
      <div ref={viewport} className={styles.window}
        onPointerDown={begin} onPointerMove={drag} onPointerUp={end} onPointerCancel={end}
        onLostPointerCapture={end}
        onPointerLeave={e => {
          setHover(false);
          if (!dragged.current && e.pointerType === "mouse") end(e);
        }}
        onPointerEnter={e => { if (e.pointerType === "mouse") setHover(true); }}
        onClickCapture={e => { if (dragged.current && e.detail) e.preventDefault(); }}
        onFocus={e => { if (e.target.matches(":focus-visible")) setPlaying(false); }}>
        <div ref={track} id="gx-row" className={styles.track}>
          {Array.from({ length }, (_, i) => {
            const index = start + i - (active ? 1 : 0);
            const item = at(index);
            const offscreen = active && (i === 0 || i > perView);
            return (
              <article key={i < n ? item.href : "buffer"} className={styles.item}
                inert={offscreen} aria-roledescription={active ? "slide" : undefined}
                aria-label={((index + n) % n + 1) + " of " + n}>
                <a className={styles.card} href={item.href} target="_blank" rel="noopener noreferrer"
                  draggable={false} aria-label={["View " + item.title, item.condition, item.price].filter(Boolean).join(", ")}>
                  <div className={styles.photo} style={{ "--magnification": item.zoom } as CSSProperties}>
                    {/* The catalogue supplies public URLs with their own CDN sizing. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img loading="lazy" decoding="async" src={item.image} alt={item.title} draggable={false} />
                    {item.condition && <span className={styles.condition}>{item.condition}</span>}
                  </div>
                  <div className={styles.info}>
                    <span className={styles.category}>{item.label}</span>
                    <h3>{item.title}</h3>
                    <div className={styles.cost}>
                      <span className={item.priceOnRequest ? styles.request : undefined}>{item.price}</span>
                      <span className={styles.go}><ArrowUpRight size={17} strokeWidth={2.15} /></span>
                    </div>
                  </div>
                </a>
              </article>
            );
          })}
        </div>
      </div>
      {active && <div className={styles.position} role="group" aria-label="Choose first suggested product">
        {items.map((item, index) => (
          <button type="button" key={item.href} aria-label={"Show " + item.title + " first"}
            aria-controls="gx-row" aria-current={index === start} onClick={() => move(index - start)} />
        ))}
      </div>}
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">{announcement}</span>
    </section>
  );
}
