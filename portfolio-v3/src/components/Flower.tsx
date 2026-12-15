import type { CSSProperties } from "react";

/* Decorative dahlia (public/flower.webp, cut out of its black background).
   Each use shows it from a different angle: rotation, mirror and a 3D tilt. */

type Props = {
  size: number;
  rotate?: number; // degrees, in the picture plane
  flip?: boolean; // mirror horizontally
  tiltX?: number; // degrees, leaning back/forward
  tiltY?: number; // degrees, turning left/right
  className?: string;
  style?: CSSProperties;
  spin?: "spin" | "spin-rev" | false; // slow turn (index.css)
  parallax?: number; // drift against the scroll (motion.ts)
};

export function Flower({ size, rotate = 0, flip = false, tiltX = 0, tiltY = 0, className = "", style, spin = "spin", parallax }: Props) {
  const transform = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) rotate(${rotate}deg) scaleX(${flip ? -1 : 1})`;
  return (
    <img
      src={`${import.meta.env.BASE_URL}flower.webp`}
      alt=""
      aria-hidden
      loading="lazy"
      decoding="async"
      width={size}
      height={size}
      data-parallax={parallax}
      className={`flower pointer-events-none select-none ${spin || ""} ${className}`}
      style={{ width: size, height: size, transform, ...style }}
    />
  );
}
