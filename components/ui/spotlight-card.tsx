"use client";

import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A card with a soft glow and a glowing border that follow the cursor. */
export function SpotlightCard({
  children,
  className,
  glow,
}: {
  children: ReactNode;
  className?: string;
  /** Colour of the glow, e.g. "rgba(34, 211, 238, 0.16)". */
  glow?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    node.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      style={glow ? ({ "--glow": glow } as CSSProperties) : undefined}
      className={cn(
        "spotlight rounded-3xl border border-line bg-surface/70 transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_24px_60px_-30px_rgba(129,140,248,0.45)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
