import { useEffect } from "react";

/* Page motion, all driven by data attributes so the markup stays plain:
   - class "reveal" (+ optional style --d: n for a stagger step): fades and lifts in
     the first time it scrolls into view; class "in" is added then.
   - data-parallax="k": the element drifts against the scroll by k × its distance
     from the middle of the screen.
   Elements added later (filters, language, routes) are picked up too.
   With reduced motion the CSS shows everything at once and parallax is skipped. */
export function useMotion() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll(".reveal:not(.in)").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (reduced) el.classList.add("in");
        else io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    let raf = 0;
    const drift = () => {
      raf = 0;
      const mid = innerHeight / 2;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const k = Number(el.dataset.parallax) || 0;
        const cur = Number(el.dataset.py) || 0;
        const r = el.getBoundingClientRect();
        const top = r.top - cur;
        if (top > innerHeight * 1.5 || top + r.height < -innerHeight * 0.5) return;
        const y = -(top + r.height / 2 - mid) * k;
        el.style.translate = `0 ${y.toFixed(1)}px`;
        el.dataset.py = String(y);
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(drift); };
    if (!reduced) {
      addEventListener("scroll", onScroll, { passive: true });
      addEventListener("resize", onScroll);
      onScroll();
    }

    return () => {
      io.disconnect();
      mo.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
}
