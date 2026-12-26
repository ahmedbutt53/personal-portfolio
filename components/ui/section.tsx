import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

export function Section({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("relative isolate py-24 sm:py-32", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
}: {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("mb-14 max-w-2xl sm:mb-16", align === "center" && "mx-auto text-center")}>
      <Reveal>
        <p
          className={cn(
            "inline-flex items-center gap-3 font-mono text-sm tracking-wide text-cyan",
            align === "center" && "justify-center",
          )}
        >
          <span className="text-subtle">{index}</span>
          <span className="h-px w-8 bg-gradient-to-r from-cyan to-transparent" aria-hidden />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="mt-4 font-display text-4xl font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl">
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.12}>
          <p className="mt-5 text-lg leading-relaxed text-muted text-pretty">{description}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
