"use client";
import { useEffect, type RefObject } from "react";

/**
 * Scroll reveal for every section inside `root` except the first (the hero
 * has its own load-in). Headings, text, list items and buttons rise in;
 * photos fade in. Elements already on screen when this runs are left alone
 * (no flash), and nothing is hidden at all without JS or with reduced motion.
 */
const TEXT = 'h2, h3, p, blockquote, dl > div, li, a[class*="rounded-full"], button[class*="rounded-full"], [data-reveal]';

/** Resolves when the image is loaded and decoded (or failed), at most 4s. */
function imageReady(img: HTMLImageElement): Promise<void> {
  const loaded =
    img.complete && img.naturalWidth > 0
      ? Promise.resolve()
      : new Promise<void>((resolve) => {
          img.addEventListener("load", () => resolve(), { once: true });
          img.addEventListener("error", () => resolve(), { once: true });
        });
  const decoded = loaded.then(() => img.decode().catch(() => {}));
  const timeout = new Promise<void>((r) => setTimeout(r, 4000));
  return Promise.race([decoded, timeout]);
}

export function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    // Sections marked data-no-reveal stay still
    const sections = [...el.querySelectorAll<HTMLElement>("section")]
      .slice(1)
      .filter((s) => !s.hasAttribute("data-no-reveal"));
    const found = new Map<HTMLElement, "rise" | "wipe">();
    for (const s of sections) {
      s.querySelectorAll<HTMLElement>(TEXT).forEach((t) => found.set(t, "rise"));
      s.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
        const wrap = img.parentElement;
        if (wrap && wrap !== s) found.set(wrap, "wipe");
      });
    }

    // Reveal outer things as a unit: drop any target inside another target,
    // and anything whose own transform is driven by a utility class.
    const targets = [...found.keys()].filter((t) => {
      if (/(^|\s)(-?translate|animate-)/.test(t.className)) return false;
      for (let p = t.parentElement; p && p !== el; p = p.parentElement) {
        if (found.has(p)) return false;
      }
      return true;
    });

    const vh = window.innerHeight;
    const pending = targets.filter((t) => {
      const r = t.getBoundingClientRect();
      return !(r.top < vh && r.bottom > 0); // skip what is already visible
    });

    pending.forEach((t) => t.setAttribute("data-rv", found.get(t)!));
    let cancelled = false;

    const io = new IntersectionObserver(
      (entries) => {
        const shown = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
        // Stagger whatever arrives together, in reading order
        shown
          .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top ||
            a.getBoundingClientRect().left - b.getBoundingClientRect().left)
          .forEach((t, i) => {
            io.unobserve(t);
            const delay = Math.min(i, 4) * 50;
            const play = (d: number) => {
              if (cancelled) return;
              t.style.setProperty("--rv-delay", `${d}ms`);
              t.setAttribute("data-rv-in", "");
              // Hand the element back to its own styles once it has arrived
              setTimeout(() => {
                t.removeAttribute("data-rv");
                t.removeAttribute("data-rv-in");
                t.style.removeProperty("--rv-delay");
              }, 700 + d);
            };
            const img = t.getAttribute("data-rv") === "wipe" ? t.querySelector("img") : null;
            if (!img) return play(delay);
            // A photo only opens once it has loaded and decoded, so the fade
            // shows the picture rather than an empty frame.
            const start = performance.now();
            imageReady(img).then(() => {
              const waited = performance.now() - start;
              play(Math.max(0, delay - waited));
            });
          });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    pending.forEach((t) => io.observe(t));

    // Start fetching photos well before they reach the screen
    const preload = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          preload.unobserve(e.target);
          const img = e.target.querySelector("img");
          if (img && img.loading === "lazy") img.loading = "eager";
        }),
      { rootMargin: "1200px 0px 1200px 0px" }
    );
    pending.filter((t) => found.get(t) === "wipe").forEach((t) => preload.observe(t));

    return () => {
      cancelled = true;
      io.disconnect();
      preload.disconnect();
      pending.forEach((t) => {
        t.removeAttribute("data-rv");
        t.removeAttribute("data-rv-in");
      });
    };
  }, [root]);
}
