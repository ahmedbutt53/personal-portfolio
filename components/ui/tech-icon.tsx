import type { CSSProperties } from "react";
import { tech, type TechKey } from "@/lib/tech";

/** A technology logo from the sprite rendered by TechSprite, in its brand colour. */
export function TechIcon({ id, className, style }: { id: TechKey; className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={{ color: tech[id].color, ...style }} aria-hidden focusable="false">
      <use href={`#tech-${id}`} />
    </svg>
  );
}
