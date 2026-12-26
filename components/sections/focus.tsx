import { focusAreas } from "@/lib/data";
import { icons } from "@/lib/icons";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { TechChip } from "@/components/ui/tech-chip";
import { cn } from "@/lib/utils";

export function Focus() {
  return (
    <Section id="focus" className="pt-8 sm:pt-12">
      <SectionHeading
        index="02"
        eyebrow="What I do"
        title={
          <>
            From interfaces to <span className="text-gradient">intelligent automation</span>.
          </>
        }
        description="The four areas where I bring the most value to a team."
      />

      <div className="grid gap-5 sm:grid-cols-2">
        {focusAreas.map((area, i) => {
          const Icon = icons[area.icon];
          return (
            <Reveal key={area.title} delay={0.08 * i} className="h-full">
              <SpotlightCard glow={area.glow} className="group h-full p-7 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={cn(
                      "grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110",
                      area.accent,
                    )}
                  >
                    <Icon className="h-7 w-7" aria-hidden />
                  </span>
                  <span className="font-mono text-sm text-subtle transition-colors group-hover:text-muted">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">{area.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{area.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {area.stack.map((id) => (
                    <TechChip key={id} id={id} />
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
