import { useId, type CSSProperties } from "react";

/* Decorative wine-coloured flowers drawn in SVG; purely ornamental (aria-hidden). */

const PETAL = "M0,0 C-30,-18 -46,-62 -26,-92 C-18,-103 -9,-99 -4,-106 C0,-110 4,-106 8,-103 C14,-99 22,-103 28,-92 C46,-62 30,-18 0,0Z";

function Ring({ n, scale, offset, fill }: { n: number; scale: number; offset: number; fill: string }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`rotate(${offset + (360 / n) * i}) scale(${scale})`}>
          <path d={PETAL} fill={fill} stroke="rgba(10,2,3,.55)" strokeWidth={1.2} />
          <path d="M0,-6 C-2,-40 -3,-70 0,-96" fill="none" stroke="rgba(255,200,190,.07)" strokeWidth={1.4} />
          <path d="M-14,-20 C-20,-50 -18,-72 -10,-90 M14,-20 C20,-50 18,-72 10,-90" fill="none" stroke="rgba(0,0,0,.18)" strokeWidth={1} />
        </g>
      ))}
    </>
  );
}

function Bloom({ id }: { id: string }) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}o`} cx="0" cy="0" r="110" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0a0102" />
          <stop offset=".45" stopColor="#2e080c" />
          <stop offset=".8" stopColor="#521219" />
          <stop offset="1" stopColor="#6e2a30" />
        </radialGradient>
        <radialGradient id={`${id}i`} cx="0" cy="0" r="80" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#070102" />
          <stop offset=".6" stopColor="#3a0b10" />
          <stop offset="1" stopColor="#74323a" />
        </radialGradient>
      </defs>
      <Ring n={7} scale={1} offset={0} fill={`url(#${id}o)`} />
      <Ring n={6} scale={0.74} offset={26} fill={`url(#${id}o)`} />
      <Ring n={5} scale={0.5} offset={10} fill={`url(#${id}i)`} />
      <circle r="14" fill="#0b0203" />
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * 9} cy={Math.sin(a) * 9} r="2" fill="#c46a6a" opacity=".35" />;
      })}
    </>
  );
}

type Props = { size: number; rotate?: number; className?: string; style?: CSSProperties };

/** A full open bloom seen from above. */
export function Flower({ size, rotate = 0, className = "", style }: Props) {
  const id = useId().replace(/:/g, "");
  return (
    <svg aria-hidden viewBox="-115 -115 230 230" width={size} height={size} className={`flower pointer-events-none ${className}`} style={{ transform: `rotate(${rotate}deg)`, ...style }}>
      <Bloom id={id} />
    </svg>
  );
}

/** A single flower on a curved stem, tilted towards the viewer. */
export function FlowerStem({ size, className = "", style }: Props) {
  const id = useId().replace(/:/g, "");
  return (
    <svg aria-hidden viewBox="0 0 240 300" width={size} height={size * 1.25} className={`flower pointer-events-none ${className}`} style={style}>
      <path d="M150,108 C170,170 168,230 196,296" fill="none" stroke="#3a1215" strokeWidth={3} strokeLinecap="round" />
      <path d="M170,210 C196,196 214,206 222,222 C200,226 182,224 170,210Z" fill="#2e0e11" stroke="rgba(0,0,0,.4)" />
      <g transform="translate(118,92) rotate(-28) scale(.62,.4)"><Bloom id={id} /></g>
    </svg>
  );
}
