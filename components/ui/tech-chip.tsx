import { tech, type TechKey } from "@/lib/tech";
import { cn } from "@/lib/utils";
import { TechIcon } from "./tech-icon";

export function TechChip({ id, size = "sm", className }: { id: TechKey; size?: "sm" | "md"; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.03] font-medium text-ink/85 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-ink",
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-sm",
        className,
      )}
    >
      <TechIcon id={id} className={size === "sm" ? "h-3.5 w-3.5 shrink-0" : "h-4 w-4 shrink-0"} />
      {tech[id].label}
    </span>
  );
}
