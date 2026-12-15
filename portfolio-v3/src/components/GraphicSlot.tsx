import type { CSSProperties } from "react";
export default function GraphicSlot({ src, alt, label, className = "", style }: { src?: string; alt: string; label: string; className?: string; style?: CSSProperties }) {
  if (src) return <img src={src} alt={alt} className={className} style={style} />;
  return (
    <div role="img" aria-label={alt} style={style} className={`ph bg-ph text-mute label flex items-center justify-center text-center p-4 ${className}`}>
      {label}
    </div>
  );
}
