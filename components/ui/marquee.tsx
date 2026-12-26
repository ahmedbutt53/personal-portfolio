import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Infinite horizontal scroller. Pauses on hover; the duplicate copy is hidden from screen readers. */
export function Marquee({
  children,
  reverse = false,
  duration = "50s",
  className,
}: {
  children: ReactNode;
  reverse?: boolean;
  duration?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
        className,
      )}
    >
      {[0, 1].map((copy) => (
        <div
          key={copy}
          aria-hidden={copy === 1 ? true : undefined}
          className={cn(
            "flex shrink-0 animate-marquee items-center gap-4 pr-4 group-hover:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]",
          )}
          style={{ animationDuration: duration }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
