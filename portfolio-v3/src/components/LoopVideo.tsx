import { useEffect, useRef, useState } from "react";

/* A silent clip that loops while it is on screen. With reduced motion it rests
   on its poster (the finished frame); `controls` then lets it play on a click. */
export default function LoopVideo({ src, poster, label, className = "", controls = true }: { src: string; poster: string; label: string; className?: string; controls?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [still] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const v = ref.current;
    if (!v || still) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, [still]);
  return <video ref={ref} src={src} poster={poster} aria-label={label} muted loop playsInline preload="metadata" controls={still && controls} className={className} />;
}
