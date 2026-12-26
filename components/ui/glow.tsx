import { cn } from "@/lib/utils";

/**
 * Soft decorative light behind a section. It is clipped to the section,
 * so it can never widen the page (which makes mobile browsers zoom out).
 */
export function Glow({ className }: { className: string }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className={cn("absolute rounded-full", className)} />
    </div>
  );
}
