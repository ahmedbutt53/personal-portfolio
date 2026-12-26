import { cn } from "@/lib/utils";

/** "AA" monogram on an animated gradient tile. */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-xl bg-[linear-gradient(135deg,#22d3ee,#818cf8,#c084fc,#f472b6)] bg-[length:200%_200%] font-display text-[0.8rem] font-bold tracking-tight text-[#060812] shadow-lg shadow-indigo/30 transition-[background-position,transform] duration-700 group-hover:rotate-[8deg] group-hover:bg-[position:100%_100%]",
        className,
      )}
    >
      AA
    </span>
  );
}
