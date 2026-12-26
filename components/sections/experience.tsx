"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Building2, CalendarDays, MapPin } from "lucide-react";
import { experience, type Experience as ExperienceItem } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { Rich } from "@/components/ui/rich";
import { Section, SectionHeading } from "@/components/ui/section";
import { TechChip } from "@/components/ui/tech-chip";
import { Glow } from "@/components/ui/glow";

function Meta({ job, className }: { job: ExperienceItem; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {job.period ? (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-xs text-ink/80">
          <CalendarDays className="h-3.5 w-3.5 text-cyan" aria-hidden />
          {job.period}
        </span>
      ) : null}
      {job.type ? (
        <span className="inline-flex rounded-full border border-violet/30 bg-violet/10 px-3 py-1 text-xs font-medium text-violet">
          {job.type}
        </span>
      ) : null}
      {job.location ? (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-ink/80">
          <MapPin className="h-3.5 w-3.5 text-pink" aria-hidden />
          {job.location}
        </span>
      ) : null}
    </div>
  );
}

function TimelineItem({ job, index }: { job: ExperienceItem; index: number }) {
  return (
    <li className="relative pl-12 md:grid md:grid-cols-[13rem_1fr] md:gap-14 md:pl-0">
      {/* dot on the line */}
      <span
        aria-hidden
        className="absolute left-[3px] top-7 grid h-[22px] w-[22px] place-items-center rounded-full border border-white/15 bg-bg md:left-[calc(13rem+1.75rem-11px)]"
      >
        {job.current ? (
          <>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
          </>
        ) : (
          <span className="h-2 w-2 rounded-full bg-gradient-to-br from-cyan to-violet" />
        )}
      </span>

      <Reveal delay={0.05} x={-16} y={0} className="hidden pt-6 text-right md:block">
        <p className="font-display text-lg font-semibold text-ink">{job.company}</p>
        <Meta job={job} className="mt-3 justify-end" />
      </Reveal>

      <Reveal delay={0.1 + index * 0.02} y={24}>
        <article className="group rounded-3xl border border-line bg-surface/70 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_24px_60px_-30px_rgba(129,140,248,0.45)] sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{job.role}</h3>
              <p className="mt-1 inline-flex items-center gap-2 text-muted">
                <Building2 className="h-4 w-4 text-indigo" aria-hidden />
                {job.company}
              </p>
            </div>
            {job.current ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1 text-xs font-semibold text-emerald">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                Current role
              </span>
            ) : null}
          </div>
          <Meta job={job} className="mt-4 md:hidden" />

          <ul className="mt-5 space-y-3">
            {job.bullets.map((bullet) => (
              <li key={bullet} className="relative pl-6 leading-relaxed text-muted">
                <span
                  aria-hidden
                  className="absolute left-0 top-[0.6rem] h-1.5 w-3 rounded-full bg-gradient-to-r from-cyan to-violet opacity-70 transition-opacity group-hover:opacity-100"
                />
                <Rich text={bullet} strongClassName="font-semibold text-ink" />
              </li>
            ))}
          </ul>

          {job.stack?.length ? (
            <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
              {job.stack.map((id) => (
                <TechChip key={id} id={id} />
              ))}
            </div>
          ) : null}
        </article>
      </Reveal>
    </li>
  );
}

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 70%", "end 55%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });

  return (
    <Section id="experience">
      <Glow className="right-0 top-1/4 h-[32rem] w-[32rem] bg-[radial-gradient(circle,rgba(244,114,182,0.08),transparent_65%)]" />
      <SectionHeading
        index="04"
        eyebrow="Experience"
        title={
          <>
            Where I&apos;ve been <span className="text-gradient">building</span>.
          </>
        }
        description="A remote startup role and three internships covering the full stack, from interfaces to back-end services."
      />

      <div className="relative">
        {/* track + fill that grows as you scroll */}
        <span aria-hidden className="absolute bottom-2 left-[13px] top-2 w-px bg-line md:left-[calc(13rem+1.75rem)]" />
        <motion.span
          aria-hidden
          style={{ scaleY: progress }}
          className="absolute bottom-2 left-[13px] top-2 w-px origin-top bg-gradient-to-b from-cyan via-indigo to-pink md:left-[calc(13rem+1.75rem)]"
        />
        <ol ref={listRef} className="relative space-y-10 md:space-y-12">
          {experience.map((job, i) => (
            <TimelineItem key={`${job.company}-${job.role}`} job={job} index={i} />
          ))}
        </ol>
      </div>
    </Section>
  );
}
